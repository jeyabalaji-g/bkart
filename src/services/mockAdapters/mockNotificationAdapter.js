import {
  getStoredNotifications,
  setStoredNotifications
} from "./storage";

export const mockNotificationAdapter = {
  getNotifications: async ({ category = "All", unreadOnly = false } = {}) => {
    let notifications = getStoredNotifications();

    if (category && category !== "All") {
      notifications = notifications.filter((n) => n.category.toLowerCase() === category.toLowerCase());
    }

    if (unreadOnly) {
      notifications = notifications.filter((n) => !n.read);
    }

    // Sort by timestamp descending
    notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return {
      success: true,
      data: notifications
    };
  },

  getUnreadCount: async () => {
    const notifications = getStoredNotifications();
    const count = notifications.filter((n) => !n.read).length;
    return {
      success: true,
      data: {
        unreadCount: count
      }
    };
  },

  markAsRead: async (id) => {
    const notifications = getStoredNotifications();
    const index = notifications.findIndex((n) => n.id === id);

    if (index !== -1) {
      notifications[index].read = true;
      setStoredNotifications(notifications);
    }

    return {
      success: true,
      message: "Notification marked as read",
      data: notifications[index]
    };
  },

  markAllAsRead: async () => {
    const notifications = getStoredNotifications();
    notifications.forEach((n) => {
      n.read = true;
    });
    setStoredNotifications(notifications);

    return {
      success: true,
      message: "All notifications marked as read"
    };
  }
};
