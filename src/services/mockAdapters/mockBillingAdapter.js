import {
  getStoredInvoices,
  setStoredInvoices
} from "./storage";

export const mockBillingAdapter = {
  getInvoices: async ({
    page = 1,
    limit = 10,
    search = "",
    status = "",
    patientId = "",
    startDate = "",
    endDate = ""
  } = {}) => {
    const invoices = getStoredInvoices();

    // Calculate Summary Metrics across ALL invoices
    const today = new Date().toISOString().split("T")[0];
    let totalBilled = 0;
    let totalCollected = 0;
    let outstandingBalance = 0;
    let overdueAmount = 0;

    invoices.forEach((inv) => {
      const total = Number(inv.totalAmount) || 0;
      const paid = Number(inv.paidAmount) || 0;
      const bal = Number(inv.balance) || 0;

      if (inv.status !== "Cancelled") {
        totalBilled += total;
        totalCollected += paid;
        outstandingBalance += bal;

        if (inv.status === "Overdue" || (bal > 0 && inv.dueDate < today)) {
          overdueAmount += bal;
        }
      }
    });

    let filtered = [...invoices];

    if (search) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(
        (inv) =>
          inv.id.toLowerCase().includes(q) ||
          inv.patientName.toLowerCase().includes(q) ||
          inv.patientId.toLowerCase().includes(q)
      );
    }

    if (status && status !== "All") {
      filtered = filtered.filter((inv) => inv.status === status);
    }

    if (patientId && patientId !== "All") {
      filtered = filtered.filter((inv) => inv.patientId === patientId);
    }

    if (startDate) {
      filtered = filtered.filter((inv) => inv.invoiceDate >= startDate);
    }

    if (endDate) {
      filtered = filtered.filter((inv) => inv.invoiceDate <= endDate);
    }

    // Sort descending by invoice date
    filtered.sort((a, b) => new Date(b.invoiceDate) - new Date(a.invoiceDate));

    const totalRecords = filtered.length;
    const totalPages = Math.ceil(totalRecords / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      data: {
        invoices: paginated,
        summary: {
          totalBilled: Number(totalBilled.toFixed(2)),
          totalCollected: Number(totalCollected.toFixed(2)),
          outstandingBalance: Number(outstandingBalance.toFixed(2)),
          overdueAmount: Number(overdueAmount.toFixed(2))
        },
        totalRecords,
        totalPages,
        currentPage: Number(page)
      }
    };
  },

  getInvoiceById: async (id) => {
    const invoices = getStoredInvoices();
    const inv = invoices.find((i) => i.id === id);
    if (!inv) {
      const error = new Error("Invoice not found");
      error.response = { status: 404, data: { success: false, message: "Invoice not found" } };
      throw error;
    }
    return {
      success: true,
      data: inv
    };
  },

  createInvoice: async (invoiceData) => {
    const invoices = getStoredInvoices();

    // Calculate totals from line items
    const items = invoiceData.items || [];
    let subtotal = 0;
    let taxTotal = 0;

    items.forEach((item) => {
      const itemSubtotal = (Number(item.quantity) || 1) * (Number(item.unitPrice) || 0);
      const itemTax = Number(item.tax) || 0;
      item.total = Number((itemSubtotal + itemTax).toFixed(2));
      subtotal += itemSubtotal;
      taxTotal += itemTax;
    });

    const totalAmount = Number((subtotal + taxTotal).toFixed(2));
    const paidAmount = Number(invoiceData.paidAmount) || 0;
    const balance = Number((totalAmount - paidAmount).toFixed(2));

    let initialStatus = invoiceData.status || "Pending";
    if (balance <= 0 && totalAmount > 0) {
      initialStatus = "Paid";
    } else if (paidAmount > 0 && balance > 0) {
      initialStatus = "Partially Paid";
    }

    const newId = `INV-2026-${String(invoices.length + 1).padStart(3, "0")}`;
    const newInvoice = {
      ...invoiceData,
      id: newId,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      taxTotal: Number(taxTotal.toFixed(2)),
      totalAmount,
      paidAmount,
      balance,
      status: initialStatus,
      payments: invoiceData.payments || [],
      createdAt: new Date().toISOString()
    };

    invoices.unshift(newInvoice);
    setStoredInvoices(invoices);

    return {
      success: true,
      message: "Invoice created successfully",
      data: newInvoice
    };
  },

  updateInvoice: async (id, updatedData) => {
    const invoices = getStoredInvoices();
    const index = invoices.findIndex((i) => i.id === id);

    if (index === -1) {
      const error = new Error("Invoice not found");
      error.response = { status: 404, data: { success: false, message: "Invoice not found" } };
      throw error;
    }

    const current = invoices[index];
    const items = updatedData.items || current.items || [];
    let subtotal = 0;
    let taxTotal = 0;

    items.forEach((item) => {
      const itemSubtotal = (Number(item.quantity) || 1) * (Number(item.unitPrice) || 0);
      const itemTax = Number(item.tax) || 0;
      item.total = Number((itemSubtotal + itemTax).toFixed(2));
      subtotal += itemSubtotal;
      taxTotal += itemTax;
    });

    const totalAmount = Number((subtotal + taxTotal).toFixed(2));
    const paidAmount = current.paidAmount || 0;
    const balance = Math.max(0, Number((totalAmount - paidAmount).toFixed(2)));

    let status = updatedData.status || current.status;
    if (status !== "Cancelled") {
      if (balance <= 0 && totalAmount > 0) status = "Paid";
      else if (paidAmount > 0 && balance > 0) status = "Partially Paid";
      else if (status !== "Draft" && status !== "Overdue") status = "Pending";
    }

    invoices[index] = {
      ...current,
      ...updatedData,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      taxTotal: Number(taxTotal.toFixed(2)),
      totalAmount,
      balance,
      status,
      updatedAt: new Date().toISOString()
    };

    setStoredInvoices(invoices);

    return {
      success: true,
      message: "Invoice updated successfully",
      data: invoices[index]
    };
  },

  patchInvoiceStatus: async (id, status) => {
    const invoices = getStoredInvoices();
    const index = invoices.findIndex((i) => i.id === id);

    if (index === -1) {
      const error = new Error("Invoice not found");
      error.response = { status: 404, data: { success: false, message: "Invoice not found" } };
      throw error;
    }

    invoices[index].status = status;
    invoices[index].updatedAt = new Date().toISOString();
    setStoredInvoices(invoices);

    return {
      success: true,
      message: `Invoice status updated to ${status}`,
      data: invoices[index]
    };
  },

  deleteInvoice: async (id) => {
    let invoices = getStoredInvoices();
    const exists = invoices.some((i) => i.id === id);
    if (!exists) {
      const error = new Error("Invoice not found");
      error.response = { status: 404, data: { success: false, message: "Invoice not found" } };
      throw error;
    }

    invoices = invoices.filter((i) => i.id !== id);
    setStoredInvoices(invoices);

    return {
      success: true,
      message: "Invoice deleted successfully"
    };
  },

  addPayment: async (invoiceId, paymentData) => {
    const invoices = getStoredInvoices();
    const index = invoices.findIndex((i) => i.id === invoiceId);

    if (index === -1) {
      const error = new Error("Invoice not found");
      error.response = { status: 404, data: { success: false, message: "Invoice not found" } };
      throw error;
    }

    const invoice = invoices[index];
    const amount = Number(paymentData.amount) || 0;

    if (amount <= 0) {
      const error = new Error("Payment amount must be greater than zero");
      error.response = { status: 400, data: { success: false, message: "Payment amount must be greater than zero" } };
      throw error;
    }

    if (amount > invoice.balance) {
      const error = new Error(`Payment cannot exceed outstanding balance of $${invoice.balance.toFixed(2)}`);
      error.response = {
        status: 400,
        data: { success: false, message: `Payment cannot exceed balance of $${invoice.balance.toFixed(2)}` }
      };
      throw error;
    }

    const paymentId = `PAY-${Math.floor(500 + Math.random() * 9000)}`;
    const newPayment = {
      id: paymentId,
      invoiceId,
      date: paymentData.paymentDate || new Date().toISOString().split("T")[0],
      amount: Number(amount.toFixed(2)),
      method: paymentData.paymentMethod || "Credit Card",
      reference: paymentData.transactionReference || `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      notes: paymentData.notes || ""
    };

    const newPaidAmount = Number(((invoice.paidAmount || 0) + amount).toFixed(2));
    const newBalance = Number(Math.max(0, invoice.totalAmount - newPaidAmount).toFixed(2));
    const newStatus = newBalance === 0 ? "Paid" : "Partially Paid";

    invoice.paidAmount = newPaidAmount;
    invoice.balance = newBalance;
    invoice.status = newStatus;
    if (!invoice.payments) invoice.payments = [];
    invoice.payments.push(newPayment);
    invoice.updatedAt = new Date().toISOString();

    invoices[index] = invoice;
    setStoredInvoices(invoices);

    return {
      success: true,
      message: "Payment recorded successfully",
      data: {
        paymentId,
        invoiceId,
        amountPaid: amount,
        newPaidAmount,
        newBalance,
        newStatus,
        payment: newPayment
      }
    };
  },

  getAllPayments: async () => {
    const invoices = getStoredInvoices();
    const allPayments = [];

    invoices.forEach((inv) => {
      if (inv.payments && inv.payments.length > 0) {
        inv.payments.forEach((p) => {
          allPayments.push({
            ...p,
            patientName: inv.patientName,
            patientId: inv.patientId,
            invoiceTotal: inv.totalAmount
          });
        });
      }
    });

    allPayments.sort((a, b) => new Date(b.date) - new Date(a.date));

    return {
      success: true,
      data: allPayments
    };
  }
};
