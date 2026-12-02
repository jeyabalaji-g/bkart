import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockSettingsAdapter } from "./mockAdapters/mockSettingsAdapter";

export const settingsService = {
  getPracticeSettings: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.getPracticeSettings();
    }
    try {
      const response = await axiosClient.get("/settings/practice");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.getPracticeSettings();
      }
      throw error;
    }
  },

  updatePracticeSettings: async (practiceData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.updatePracticeSettings(practiceData);
    }
    try {
      const response = await axiosClient.put("/settings/practice", practiceData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.updatePracticeSettings(practiceData);
      }
      throw error;
    }
  },

  getProfileSettings: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.getProfileSettings();
    }
    try {
      const response = await axiosClient.get("/settings/profile");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.getProfileSettings();
      }
      throw error;
    }
  },

  updateProfileSettings: async (profileData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.updateProfileSettings(profileData);
    }
    try {
      const response = await axiosClient.put("/settings/profile", profileData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.updateProfileSettings(profileData);
      }
      throw error;
    }
  },

  getAppointmentSettings: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.getAppointmentSettings();
    }
    try {
      const response = await axiosClient.get("/settings/appointments");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.getAppointmentSettings();
      }
      throw error;
    }
  },

  updateAppointmentSettings: async (appointmentData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.updateAppointmentSettings(appointmentData);
    }
    try {
      const response = await axiosClient.put("/settings/appointments", appointmentData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.updateAppointmentSettings(appointmentData);
      }
      throw error;
    }
  },

  getNotificationSettings: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.getNotificationSettings();
    }
    try {
      const response = await axiosClient.get("/settings/notifications");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.getNotificationSettings();
      }
      throw error;
    }
  },

  updateNotificationSettings: async (notificationData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.updateNotificationSettings(notificationData);
    }
    try {
      const response = await axiosClient.put("/settings/notifications", notificationData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.updateNotificationSettings(notificationData);
      }
      throw error;
    }
  },

  changePassword: async (passwordData) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockSettingsAdapter.changePassword(passwordData);
    }
    try {
      const response = await axiosClient.post("/settings/security/change-password", passwordData);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockSettingsAdapter.changePassword(passwordData);
      }
      throw error;
    }
  }
};

export const {
  getPracticeSettings,
  updatePracticeSettings,
  getProfileSettings,
  updateProfileSettings,
  getAppointmentSettings,
  updateAppointmentSettings,
  getNotificationSettings,
  updateNotificationSettings,
  changePassword
} = settingsService;

export default settingsService;
