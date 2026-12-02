import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockAppointmentAdapter } from "./mockAdapters/mockAppointmentAdapter";

export const appointmentService = {
  getAppointments: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getAppointments(params);
    }
    const response = await axiosClient.get("/appointments", { params });
    return response.data;
  },

  getCalendarAppointments: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getCalendarAppointments(params);
    }
    const response = await axiosClient.get("/appointments/calendar", { params });
    return response.data;
  },

  getAppointmentById: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getAppointmentById(id);
    }
    const response = await axiosClient.get(`/appointments/${id}`);
    return response.data;
  },

  createAppointment: async (appointmentData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.createAppointment(appointmentData);
    }
    const response = await axiosClient.post("/appointments", appointmentData);
    return response.data;
  },

  updateAppointment: async (id, updatedData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.updateAppointment(id, updatedData);
    }
    const response = await axiosClient.put(`/appointments/${id}`, updatedData);
    return response.data;
  },

  patchAppointmentStatus: async (id, status) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.patchAppointmentStatus(id, status);
    }
    const response = await axiosClient.patch(`/appointments/${id}/status`, { status });
    return response.data;
  },

  deleteAppointment: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.deleteAppointment(id);
    }
    const response = await axiosClient.delete(`/appointments/${id}`);
    return response.data;
  },

  getProviders: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getProviders();
    }
    const response = await axiosClient.get("/providers", { params: { status: "Active", limit: 100 } });
    return { ...response.data, data: response.data.data?.items || [] };
  }
};

// Also export default and individual named exports for flexibility
export const {
  getAppointments,
  getCalendarAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  patchAppointmentStatus,
  deleteAppointment,
  getProviders
} = appointmentService;

export default appointmentService;
