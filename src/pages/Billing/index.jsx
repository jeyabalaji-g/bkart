import { useState, useEffect, useCallback } from "react";
import {
  FaFileInvoiceDollar,
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaDollarSign,
  FaBan,
  FaReceipt,
  FaExclamationCircle,
  FaCheckCircle
} from "react-icons/fa";
import { toast } from "react-toastify";
import billingService from "../../services/billingService";
import { PatientData } from "../../components/data/patientData";
import CreateInvoiceModal from "./CreateInvoiceModal";
import ViewInvoiceModal from "./ViewInvoiceModal";
import AddPaymentModal from "./AddPaymentModal";
import "./Billing.css";

const STATUSES = [
  "All",
  "Draft",
  "Pending",
  "Partially Paid",
  "Paid",
  "Overdue",
  "Cancelled"
];

const Billing = () => {
  const [activeTab, setActiveTab] = useState("invoices"); // 'invoices' | 'payments'
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({
    totalBilled: 0,
    totalCollected: 0,
    outstandingBalance: 0,
    overdueAmount: 0
  });
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPatient, setSelectedPatient] = useState("All");

  // Modals
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [editingInvoice, setEditingInvoice] = useState(null);

  // Fetch invoices & metrics
  const loadBillingData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await billingService.getInvoices({
        search,
        status: selectedStatus,
        patientId: selectedPatient !== "All" ? selectedPatient : undefined
      });
      setInvoices(res.data?.invoices || []);
      if (res.data?.summary) {
        setSummary(res.data.summary);
      }

      const pmtRes = await billingService.getAllPayments();
      setPayments(pmtRes.data || []);
    } catch (err) {
      console.error("Failed to load billing:", err);
      toast.error("Failed to load billing records");
    } finally {
      setLoading(false);
    }
  }, [search, selectedStatus, selectedPatient]);

  useEffect(() => {
    loadBillingData();
  }, [loadBillingData]);

  // Invoice Handlers
  const handleCreateOpen = () => {
    setEditingInvoice(null);
    setCreateModalOpen(true);
  };

  const handleEditDraft = (invoice) => {
    setEditingInvoice(invoice);
    setCreateModalOpen(true);
  };

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setViewModalOpen(true);
  };

  const handleOpenAddPayment = (invoice) => {
    setSelectedInvoice(invoice);
    setPaymentModalOpen(true);
  };

  const handleSaveInvoice = async (formData, id) => {
    try {
      if (id) {
        const res = await billingService.updateInvoice(id, formData);
        toast.success(res.message || "Invoice updated successfully");
      } else {
        const res = await billingService.createInvoice(formData);
        toast.success(res.message || "Invoice created successfully");
      }
      loadBillingData();
    } catch (err) {
      toast.error("Failed to save invoice");
    }
  };

  const handleSavePayment = async (invoiceId, paymentData) => {
    try {
      const res = await billingService.addPayment(invoiceId, paymentData);
      toast.success(res.message || "Payment posted successfully");
      loadBillingData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to record payment");
    }
  };

  const handleCancelInvoice = async (id) => {
    if (window.confirm("Are you sure you want to cancel / void this invoice?")) {
      try {
        await billingService.patchInvoiceStatus(id, "Cancelled");
        toast.success("Invoice cancelled");
        loadBillingData();
      } catch (err) {
        toast.error("Failed to cancel invoice");
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return <span className="ehr-badge ehr-badge-paid"><span className="ehr-badge-dot" />Paid</span>;
      case "partially paid":
        return <span className="ehr-badge ehr-badge-partially-paid"><span className="ehr-badge-dot" />Partially Paid</span>;
      case "pending":
        return <span className="ehr-badge ehr-badge-pending"><span className="ehr-badge-dot" />Pending</span>;
      case "overdue":
        return <span className="ehr-badge ehr-badge-overdue"><span className="ehr-badge-dot" />Overdue</span>;
      case "draft":
        return <span className="ehr-badge ehr-badge-draft"><span className="ehr-badge-dot" />Draft</span>;
      case "cancelled":
        return <span className="ehr-badge ehr-badge-cancelled"><span className="ehr-badge-dot" />Cancelled</span>;
      default:
        return <span className="ehr-badge">{status}</span>;
    }
  };

  return (
    <div className="ehr-container billing-page">
      {/* Page Header */}
      <div className="ehr-page-header">
        <div>
          <h1 className="ehr-page-title">
            <FaFileInvoiceDollar style={{ color: "#0061F2" }} /> Billing & Payments
          </h1>
          <p className="ehr-page-subtitle">
            Manage patient invoices, financial records, claims, and payment settlements
          </p>
        </div>

        <button
          type="button"
          className="ehr-btn ehr-btn-primary"
          onClick={handleCreateOpen}
        >
          <FaPlus /> Create Invoice
        </button>
      </div>

      {/* 4 Main Summary Cards */}
      <div className="ehr-stat-grid">
        {/* Total Billed */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Total Billed</span>
            <span className="ehr-stat-value">${summary.totalBilled?.toLocaleString()}</span>
            <span className="ehr-stat-subtext">All generated active invoices</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-primary">
            <FaFileInvoiceDollar />
          </div>
        </div>

        {/* Total Collected */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Total Collected</span>
            <span className="ehr-stat-value" style={{ color: "#10B981" }}>
              ${summary.totalCollected?.toLocaleString()}
            </span>
            <span className="ehr-stat-subtext">Settled payments received</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-success">
            <FaCheckCircle />
          </div>
        </div>

        {/* Outstanding Balance */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Outstanding Balance</span>
            <span className="ehr-stat-value" style={{ color: "#F59E0B" }}>
              ${summary.outstandingBalance?.toLocaleString()}
            </span>
            <span className="ehr-stat-subtext">Pending patient & insurer balances</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-warning">
            <FaReceipt />
          </div>
        </div>

        {/* Overdue Amount */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Overdue Amount</span>
            <span className="ehr-stat-value" style={{ color: "#EF4444" }}>
              ${summary.overdueAmount?.toLocaleString()}
            </span>
            <span className="ehr-stat-subtext">Past due accounts receivable</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-danger">
            <FaExclamationCircle />
          </div>
        </div>
      </div>

      {/* View Tabs & Controls */}
      <div className="ehr-card">
        <div className="ehr-card-header">
          {/* Tabs */}
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              className={`ehr-btn ${activeTab === "invoices" ? "ehr-btn-primary" : "ehr-btn-secondary"} ehr-btn-sm`}
              onClick={() => setActiveTab("invoices")}
            >
              <FaFileInvoiceDollar /> Invoices ({invoices.length})
            </button>
            <button
              type="button"
              className={`ehr-btn ${activeTab === "payments" ? "ehr-btn-primary" : "ehr-btn-secondary"} ehr-btn-sm`}
              onClick={() => setActiveTab("payments")}
            >
              <FaReceipt /> Payment Transactions ({payments.length})
            </button>
          </div>

          {/* Search & Filters */}
          {activeTab === "invoices" && (
            <div className="ehr-filter-group">
              <div className="ehr-search-box">
                <FaSearch />
                <input
                  type="text"
                  placeholder="Search invoice # or patient..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="ehr-search-input"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="ehr-select"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st === "All" ? "All Payment Statuses" : st}
                  </option>
                ))}
              </select>

              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="ehr-select"
              >
                <option value="All">All Patients</option>
                {PatientData.map((p) => (
                  <option key={p.id} value={`PAT-${p.id}`}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Tab Content */}
        {loading ? (
          <div className="ehr-loading-state">
            <div className="ehr-spinner" />
            <span>Loading financial records...</span>
          </div>
        ) : activeTab === "invoices" ? (
          invoices.length === 0 ? (
            <div className="ehr-empty-state">
              <div className="ehr-empty-icon">💵</div>
              <h4 className="ehr-empty-title">No invoices found</h4>
              <p className="ehr-empty-desc">
                No invoices match your selected search criteria or payment filter.
              </p>
            </div>
          ) : (
            <div className="ehr-table-container" style={{ border: "none" }}>
              <table className="ehr-table">
                <thead>
                  <tr>
                    <th>Invoice #</th>
                    <th>Patient Name</th>
                    <th>Patient ID</th>
                    <th>Invoice Date</th>
                    <th>Due Date</th>
                    <th>Total Amount</th>
                    <th>Paid Amount</th>
                    <th>Balance</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td>
                        <strong style={{ color: "#0061F2", cursor: "pointer" }} onClick={() => handleViewInvoice(inv)}>
                          {inv.id}
                        </strong>
                      </td>
                      <td>
                        <strong>{inv.patientName}</strong>
                      </td>
                      <td>
                        <span style={{ color: "#64748B", fontSize: "13px" }}>{inv.patientId}</span>
                      </td>
                      <td>{inv.invoiceDate}</td>
                      <td>
                        <span style={{ color: inv.status === "Overdue" ? "#EF4444" : "inherit" }}>
                          {inv.dueDate}
                        </span>
                      </td>
                      <td style={{ fontWeight: "600" }}>
                        ${Number(inv.totalAmount).toFixed(2)}
                      </td>
                      <td style={{ color: "#10B981", fontWeight: "600" }}>
                        ${Number(inv.paidAmount).toFixed(2)}
                      </td>
                      <td style={{ color: inv.balance > 0 ? "#EF4444" : "#64748B", fontWeight: "700" }}>
                        ${Number(inv.balance).toFixed(2)}
                      </td>
                      <td>{getStatusBadge(inv.status)}</td>
                      <td>
                        <div className="ehr-table-actions" style={{ justifyContent: "flex-end" }}>
                          {/* View Statement */}
                          <button
                            type="button"
                            className="ehr-action-btn"
                            title="View statement & print"
                            onClick={() => handleViewInvoice(inv)}
                          >
                            <FaEye />
                          </button>

                          {/* Record Payment */}
                          {inv.balance > 0 && inv.status !== "Cancelled" && (
                            <button
                              type="button"
                              className="ehr-action-btn"
                              style={{ color: "#10B981" }}
                              title="Record payment"
                              onClick={() => handleOpenAddPayment(inv)}
                            >
                              <FaDollarSign />
                            </button>
                          )}

                          {/* Edit Draft */}
                          {inv.status === "Draft" && (
                            <button
                              type="button"
                              className="ehr-action-btn"
                              title="Edit draft invoice"
                              onClick={() => handleEditDraft(inv)}
                            >
                              <FaEdit />
                            </button>
                          )}

                          {/* Cancel Invoice */}
                          {inv.status !== "Cancelled" && inv.status !== "Paid" && (
                            <button
                              type="button"
                              className="ehr-action-btn danger"
                              title="Cancel invoice"
                              onClick={() => handleCancelInvoice(inv.id)}
                            >
                              <FaBan />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          /* Payment Transactions Tab */
          <div className="ehr-table-container" style={{ border: "none" }}>
            <table className="ehr-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Invoice #</th>
                  <th>Patient Name</th>
                  <th>Payment Date</th>
                  <th>Payment Method</th>
                  <th>Reference #</th>
                  <th>Notes</th>
                  <th style={{ textAlign: "right" }}>Amount Settled</th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: "center", padding: "30px", color: "#94A3B8" }}>
                      No payment transactions recorded yet.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p.id}>
                      <td><strong style={{ color: "#0061F2" }}>{p.id}</strong></td>
                      <td>{p.invoiceId}</td>
                      <td><strong>{p.patientName}</strong> ({p.patientId})</td>
                      <td>{p.date}</td>
                      <td>
                        <span className="ehr-badge" style={{ background: "#F1F5F9", color: "#334155" }}>
                          {p.method}
                        </span>
                      </td>
                      <td>{p.reference}</td>
                      <td style={{ color: "#64748B", fontSize: "12px" }}>{p.notes || "—"}</td>
                      <td style={{ textAlign: "right", color: "#10B981", fontWeight: "700" }}>
                        +${Number(p.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateInvoiceModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSave={handleSaveInvoice}
        initialData={editingInvoice}
      />

      <ViewInvoiceModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        invoice={selectedInvoice}
        onAddPaymentClick={handleOpenAddPayment}
      />

      <AddPaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        invoice={selectedInvoice}
        onSavePayment={handleSavePayment}
      />
    </div>
  );
};

export default Billing;
