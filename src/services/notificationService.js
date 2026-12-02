import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { mockNotificationAdapter } from "./mockAdapters/mockNotificationAdapter";

export const notificationService = {
  getNotifications: async (params = {}) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockNotificationAdapter.getNotifications(params);
    }
    try {
      const response = await axiosClient.get("/notifications", { params });
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockNotificationAdapter.getNotifications(params);
      }
      throw error;
    }
  },

  getUnreadCount: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockNotificationAdapter.getUnreadCount();
    }
    try {
      const response = await axiosClient.get("/notifications/unread-count");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockNotificationAdapter.getUnreadCount();
      }
      throw error;
    }
  },

  markAsRead: async (id) => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockNotificationAdapter.markAsRead(id);
    }
    try {
      const response = await axiosClient.patch(`/notifications/${id}/read`);
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockNotificationAdapter.markAsRead(id);
      }
      throw error;
    }
  },

  markAllAsRead: async () => {
    if (USE_MOCK) {
      await simulateDelay();
      return mockNotificationAdapter.markAllAsRead();
    }
    try {
      const response = await axiosClient.patch("/notifications/read-all");
      return response.data;
    } catch (error) {
      if (!error.response) {
        return mockNotificationAdapter.markAllAsRead();
      }
      throw error;
    }
  }
};

export const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead
} = notificationService;

export default notificationService;
