import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockReportAdapter } from "./mockAdapters/mockReportAdapter";

export const reportService = {
  getOverview: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getOverview();
    }
    try {
      const response = await axiosClient.get("/reports/overview");
      return response.data;
    } catch (error) {
      if (!error.response) {
        console.warn("Backend offline, falling back to mock reports", error);
        return mockReportAdapter.getOverview();
      }
      throw error;
    }
  },

  getPatientRegistrationReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getPatientRegistrationReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/patients", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getPatientRegistrationReport(params);
      }
      throw error;
    }
  },

  getAppointmentReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getAppointmentReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/appointments", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getAppointmentReport(params);
      }
      throw error;
    }
  },

  getAppointmentStatusReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getAppointmentStatusReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/appointments/status", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getAppointmentStatusReport(params);
      }
      throw error;
    }
  },

  getRevenueReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getRevenueReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/revenue", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getRevenueReport(params);
      }
      throw error;
    }
  },

  getBillingReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getBillingReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/billing", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getBillingReport(params);
      }
      throw error;
    }
  },

  getOutstandingPaymentsReport: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockReportAdapter.getOutstandingPaymentsReport(params);
    }
    try {
      const response = await axiosClient.get("/reports/outstanding-payments", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockReportAdapter.getOutstandingPaymentsReport(params);
      }
      throw error;
    }
  }
};

export const {
  getOverview,
  getPatientRegistrationReport,
  getAppointmentReport,
  getAppointmentStatusReport,
  getRevenueReport,
  getBillingReport,
  getOutstandingPaymentsReport
} = reportService;

export default reportService;
