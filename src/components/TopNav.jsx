import { useEffect, useRef, useState, useCallback } from "react";
import { FaRegBell, FaChevronDown, FaCalendarCheck, FaFileInvoiceDollar, FaUserInjured, FaInfoCircle, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import notificationService from "../services/notificationService";

const TopNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showNotification, setShowNotification] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  // Retrieve logged-in user credentials
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const storedUsername = localStorage.getItem("username");
  const userName = storedUser?.name || storedUsername || "Fictional Person 01";
  const userRole = storedUser?.role || "Medical Administrator";

  // Breadcrumb mapping
  const getBreadcrumbTitle = () => {
    const path = location.pathname;
    if (path.startsWith("/dashboard")) return "Executive Dashboard";
    if (path.startsWith("/calendar")) return "Calendar & Scheduling";
    if (path.startsWith("/patients/new")) return "Patients / Add Patient";
    if (path.startsWith("/patients/")) return "Patients / Patient Record";
    if (path.startsWith("/providers")) return "Provider Management";
    if (path.startsWith("/patient/add")) return "Patients Legacy / Add Patient";
    if (path.startsWith("/patient/details")) return "Patients / Patient Details";
    if (path.startsWith("/patients")) return "Patient Management";
    if (path.startsWith("/patient")) return "Patient Management";
    if (path.startsWith("/billing")) return "Billing & Payment Center";
    if (path.startsWith("/reports")) return "Clinical & Financial Reports";
    if (path.startsWith("/settings")) return "System Settings & Profile";
    return "Healthcare Management";
  };

  // Fetch notifications
  const loadNotifications = useCallback(async () => {
    try {
      const res = await notificationService.getNotifications({ category: selectedCategory });
      setNotifications(res.data || []);
      const countRes = await notificationService.getUnreadCount();
      setUnreadCount(countRes.data?.unreadCount || 0);
    } catch (err) {
      console.warn("Could not load notifications:", err);
    }
  }, [selectedCategory]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  // Outside click listener
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotification(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleNotificationClick = () => {
    setShowNotification((prev) => !prev);
    setShowProfileMenu(false);
  };

  const handleProfileClick = () => {
    setShowProfileMenu((prev) => !prev);
    setShowNotification(false);
  };

  const handleMarkAsRead = async (id, e) => {
    e.stopPropagation();
    try {
      await notificationService.markAsRead(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead();
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("username");
    localStorage.removeItem("userId");

    setShowProfileMenu(false);
    navigate("/login", { replace: true });
  };

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case "appointment":
        return <span className="ehr-notif-icon-circle" style={{ background: "#E0F2FE", color: "#0061F2" }}><FaCalendarCheck /></span>;
      case "billing":
        return <span className="ehr-notif-icon-circle" style={{ background: "#ECFDF5", color: "#10B981" }}><FaFileInvoiceDollar /></span>;
      case "patient":
        return <span className="ehr-notif-icon-circle" style={{ background: "#F5F3FF", color: "#8B5CF6" }}><FaUserInjured /></span>;
      default:
        return <span className="ehr-notif-icon-circle" style={{ background: "#FEF3C7", color: "#F59E0B" }}><FaInfoCircle /></span>;
    }
  };

  const formatTimeAgo = (isoString) => {
    if (!isoString) return "Recently";
    const date = new Date(isoString);
    const now = new Date();
    const diffMins = Math.floor((now - date) / (1000 * 60));
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <header className="ehr-topnav">
      {/* Current Page Title / Breadcrumb */}
      <div className="ehr-breadcrumb-area">
        <span className="ehr-breadcrumb-current">{getBreadcrumbTitle()}</span>
      </div>

      <div className="ehr-topnav-right">
        {/* Notification Bell & Dropdown */}
        <div className="ehr-notification-wrapper" ref={notificationRef}>
          <button
            type="button"
            className="ehr-bell-btn"
            onClick={handleNotificationClick}
            aria-label="View notifications"
          >
            <FaRegBell />
            {unreadCount > 0 && (
              <span className="ehr-notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotification && (
            <div className="ehr-notification-popover">
              <div className="ehr-notification-header">
                <span className="ehr-notification-title">
                  Notifications
                  {unreadCount > 0 && (
                    <span style={{ fontSize: "12px", color: "#0061F2", fontWeight: "600" }}>
                      ({unreadCount} unread)
                    </span>
                  )}
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="ehr-mark-all-read"
                    onClick={handleMarkAllAsRead}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              {/* Category Filters */}
              <div className="ehr-notif-categories">
                {["All", "Appointment", "Billing", "Patient", "System"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`ehr-notif-cat-btn ${selectedCategory === cat ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Notification Items */}
              <div className="ehr-notification-list">
                {notifications.length === 0 ? (
                  <div style={{ padding: "30px 20px", textAlign: "center", color: "#94A3B8", fontSize: "13px" }}>
                    No notifications in this category
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`ehr-notification-item ${!notif.read ? "unread" : ""}`}
                      onClick={(e) => handleMarkAsRead(notif.id, e)}
                    >
                      {getCategoryIcon(notif.category)}
                      <div className="ehr-notif-content">
                        <h4 className="ehr-notif-item-title">{notif.title}</h4>
                        <p className="ehr-notif-item-desc">{notif.message}</p>
                        <span className="ehr-notif-item-time">{formatTimeAgo(notif.timestamp)}</span>
                      </div>
                      {!notif.read && <span className="ehr-notif-unread-dot" title="Unread" />}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="ehr-profile-wrapper" ref={profileRef}>
          <div className="ehr-profile-trigger" onClick={handleProfileClick}>
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
              alt="User Avatar"
              className="ehr-profile-avatar"
            />
            <div className="ehr-profile-meta">
              <span className="ehr-profile-name">{userName}</span>
              <span className="ehr-profile-role">{userRole}</span>
            </div>
            <FaChevronDown
              style={{
                fontSize: "10px",
                color: "#64748B",
                transform: showProfileMenu ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s"
              }}
            />
          </div>

          {showProfileMenu && (
            <div className="ehr-profile-popover">
              <div className="ehr-profile-popover-info">
                <strong>{userName}</strong>
                <small>{userRole}</small>
              </div>

              <button
                type="button"
                className="ehr-profile-popover-item"
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate("/settings");
                }}
              >
                <FaCog /> Settings & Preferences
              </button>

              <div style={{ height: "1px", background: "#F1F5F9", margin: "4px 0" }} />

              <button
                type="button"
                className="ehr-profile-popover-item logout"
                onClick={handleLogout}
              >
                <FaSignOutAlt /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
