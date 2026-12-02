import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockAppointmentAdapter } from "./mockAdapters/mockAppointmentAdapter";

export const appointmentService = {
  getAppointments: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getAppointments(params);
    }
    try {
      const response = await axiosClient.get("/appointments", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        console.warn("Backend offline, falling back to mock appointments", error);
        return mockAppointmentAdapter.getAppointments(params);
      }
      throw error;
    }
  },

  getCalendarAppointments: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getCalendarAppointments(params);
    }
    try {
      const response = await axiosClient.get("/appointments/calendar", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.getCalendarAppointments(params);
      }
      throw error;
    }
  },

  getAppointmentById: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.getAppointmentById(id);
    }
    try {
      const response = await axiosClient.get(`/appointments/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.getAppointmentById(id);
      }
      throw error;
    }
  },

  createAppointment: async (appointmentData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.createAppointment(appointmentData);
    }
    try {
      const response = await axiosClient.post("/appointments", appointmentData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.createAppointment(appointmentData);
      }
      throw error;
    }
  },

  updateAppointment: async (id, updatedData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.updateAppointment(id, updatedData);
    }
    try {
      const response = await axiosClient.put(`/appointments/${id}`, updatedData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.updateAppointment(id, updatedData);
      }
      throw error;
    }
  },

  patchAppointmentStatus: async (id, status) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.patchAppointmentStatus(id, status);
    }
    try {
      const response = await axiosClient.patch(`/appointments/${id}/status`, { status });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.patchAppointmentStatus(id, status);
      }
      throw error;
    }
  },

  deleteAppointment: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockAppointmentAdapter.deleteAppointment(id);
    }
    try {
      const response = await axiosClient.delete(`/appointments/${id}`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockAppointmentAdapter.deleteAppointment(id);
      }
      throw error;
    }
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
  deleteAppointment
} = appointmentService;

export default appointmentService;
