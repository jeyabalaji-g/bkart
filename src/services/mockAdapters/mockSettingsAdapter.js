import {
  getStoredSettings,
  setStoredSettings
} from "./storage";

export const mockSettingsAdapter = {
  getPracticeSettings: async () => {
    const settings = getStoredSettings();
    return {
      success: true,
      data: settings.practice
    };
  },

  updatePracticeSettings: async (practiceData) => {
    const settings = getStoredSettings();
    settings.practice = { ...settings.practice, ...practiceData };
    setStoredSettings(settings);
    return {
      success: true,
      message: "Practice settings updated successfully",
      data: settings.practice
    };
  },

  getProfileSettings: async () => {
    const settings = getStoredSettings();
    return {
      success: true,
      data: settings.profile
    };
  },

  updateProfileSettings: async (profileData) => {
    const settings = getStoredSettings();
    settings.profile = { ...settings.profile, ...profileData };
    setStoredSettings(settings);
    // Also sync localStorage username if changed
    if (profileData.fullName) {
      localStorage.setItem("username", profileData.fullName);
    }
    return {
      success: true,
      message: "Profile updated successfully",
      data: settings.profile
    };
  },

  getAppointmentSettings: async () => {
    const settings = getStoredSettings();
    return {
      success: true,
      data: settings.appointments
    };
  },

  updateAppointmentSettings: async (appointmentSettingsData) => {
    const settings = getStoredSettings();
    settings.appointments = { ...settings.appointments, ...appointmentSettingsData };
    setStoredSettings(settings);
    return {
      success: true,
      message: "Appointment scheduling settings saved successfully",
      data: settings.appointments
    };
  },

  getNotificationSettings: async () => {
    const settings = getStoredSettings();
    return {
      success: true,
      data: settings.notifications
    };
  },

  updateNotificationSettings: async (notificationSettingsData) => {
    const settings = getStoredSettings();
    settings.notifications = { ...settings.notifications, ...notificationSettingsData };
    setStoredSettings(settings);
    return {
      success: true,
      message: "Notification preferences updated successfully",
      data: settings.notifications
    };
  },

  changePassword: async ({ currentPassword, newPassword, confirmPassword }) => {
    if (!currentPassword) {
      const error = new Error("Current password is required");
      error.response = { status: 400, data: { success: false, message: "Current password is required" } };
      throw error;
    }
    if (!newPassword || newPassword.length < 8) {
      const error = new Error("New password must be at least 8 characters");
      error.response = { status: 400, data: { success: false, message: "New password must be at least 8 characters" } };
      throw error;
    }
    if (newPassword !== confirmPassword) {
      const error = new Error("Passwords do not match");
      error.response = { status: 400, data: { success: false, message: "New password and confirmation do not match" } };
      throw error;
    }

    return {
      success: true,
      message: "Security password updated successfully"
    };
  }
};
