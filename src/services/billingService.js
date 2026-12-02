import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockBillingAdapter } from "./mockAdapters/mockBillingAdapter";

export const billingService = {
  getInvoices: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.getInvoices(params);
    }
    try {
      const response = await axiosClient.get("/billing/invoices", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        console.warn("Backend offline, falling back to mock invoices", error);
        return mockBillingAdapter.getInvoices(params);
      }
      throw error;
    }
  },

  getInvoiceById: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.getInvoiceById(id);
    }
    try {
      const response = await axiosClient.get(`/billing/invoices/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.getInvoiceById(id);
      }
      throw error;
    }
  },

  createInvoice: async (invoiceData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.createInvoice(invoiceData);
    }
    try {
      const response = await axiosClient.post("/billing/invoices", invoiceData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.createInvoice(invoiceData);
      }
      throw error;
    }
  },

  updateInvoice: async (id, updatedData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.updateInvoice(id, updatedData);
    }
    try {
      const response = await axiosClient.put(`/billing/invoices/${id}`, updatedData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.updateInvoice(id, updatedData);
      }
      throw error;
    }
  },

  patchInvoiceStatus: async (id, status) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.patchInvoiceStatus(id, status);
    }
    try {
      const response = await axiosClient.patch(`/billing/invoices/${id}/status`, { status });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.patchInvoiceStatus(id, status);
      }
      throw error;
    }
  },

  deleteInvoice: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.deleteInvoice(id);
    }
    try {
      const response = await axiosClient.delete(`/billing/invoices/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.deleteInvoice(id);
      }
      throw error;
    }
  },

  addPayment: async (invoiceId, paymentData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.addPayment(invoiceId, paymentData);
    }
    try {
      const response = await axiosClient.post(`/billing/invoices/${invoiceId}/payments`, paymentData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.addPayment(invoiceId, paymentData);
      }
      throw error;
    }
  },

  getAllPayments: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockBillingAdapter.getAllPayments();
    }
    try {
      const response = await axiosClient.get("/billing/payments");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockBillingAdapter.getAllPayments();
      }
      throw error;
    }
  }
};

export const {
  getInvoices,
  getInvoiceById,
  createInvoice,
  updateInvoice,
  patchInvoiceStatus,
  deleteInvoice,
  addPayment,
  getAllPayments
} = billingService;

export default billingService;
