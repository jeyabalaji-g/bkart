import { useState, useEffect } from "react";
import {
  FaClinicMedical,
  FaUser,
  FaCalendarAlt,
  FaBell,
  FaShieldAlt,
  FaSave,
  FaKey,
  FaDesktop,
  FaCheckCircle
} from "react-icons/fa";
import { toast } from "react-toastify";
import settingsService from "../services/settingsService";

const SETTINGS_TABS = [
  { id: "practice", label: "Practice Settings", icon: <FaClinicMedical /> },
  { id: "profile", label: "User Profile", icon: <FaUser /> },
  { id: "appointments", label: "Appointment Settings", icon: <FaCalendarAlt /> },
  { id: "notifications", label: "Notification Settings", icon: <FaBell /> },
  { id: "security", label: "Security & Access", icon: <FaShieldAlt /> }
];

const WORKING_DAYS_LIST = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("practice");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form states
  const [practiceForm, setPracticeForm] = useState({
    practiceName: "",
    practiceEmail: "",
    phone: "",
    address: "",
    website: "",
    timeZone: "",
    licenseNumber: "",
    taxId: ""
  });

  const [profileForm, setProfileForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    specialty: "",
    department: "",
    bio: ""
  });

  const [appointmentForm, setAppointmentForm] = useState({
    defaultDurationMinutes: 30,
    bufferTimeMinutes: 10,
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    startTime: "08:00",
    endTime: "18:00",
    allowOnlineBooking: true,
    maxDailyAppointments: 24
  });

  const [notificationForm, setNotificationForm] = useState({
    appointmentReminders: true,
    billingAlerts: true,
    patientCheckInAlerts: true,
    systemAnnouncements: true,
    emailNotifications: true,
    smsNotifications: false,
    dailyDigestEmail: true
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [securityPrefs, setSecurityPrefs] = useState({
    twoFactorEnabled: false,
    sessionTimeoutMinutes: 30
  });

  // Load settings on mount
  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        const [practiceRes, profileRes, apptRes, notifRes] = await Promise.all([
          settingsService.getPracticeSettings(),
          settingsService.getProfileSettings(),
          settingsService.getAppointmentSettings(),
          settingsService.getNotificationSettings()
        ]);

        if (practiceRes.data) setPracticeForm(practiceRes.data);
        if (profileRes.data) setProfileForm(profileRes.data);
        if (apptRes.data) setAppointmentForm(apptRes.data);
        if (notifRes.data) setNotificationForm(notifRes.data);
      } catch (err) {
        console.error("Failed to load settings:", err);
        toast.error("Could not load system settings");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Handlers
  const handlePracticeSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await settingsService.updatePracticeSettings(practiceForm);
      toast.success(res.message || "Practice settings saved successfully");
    } catch (err) {
      toast.error("Failed to update practice settings");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await settingsService.updateProfileSettings(profileForm);
      toast.success(res.message || "Profile updated successfully");
    } catch (err) {
      toast.error("Failed to update user profile");
    } finally {
      setSaving(false);
    }
  };

  const handleAppointmentSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await settingsService.updateAppointmentSettings(appointmentForm);
      toast.success(res.message || "Appointment settings saved successfully");
    } catch (err) {
      toast.error("Failed to update appointment settings");
    } finally {
      setSaving(false);
    }
  };

  const handleNotificationSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await settingsService.updateNotificationSettings(notificationForm);
      toast.success(res.message || "Notification preferences updated");
    } catch (err) {
      toast.error("Failed to update notification settings");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long");
      return;
    }

    setSaving(true);
    try {
      const res = await settingsService.changePassword(passwordForm);
      toast.success(res.message || "Password changed successfully");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  const toggleWorkingDay = (day) => {
    const current = appointmentForm.workingDays || [];
    if (current.includes(day)) {
      setAppointmentForm({
        ...appointmentForm,
        workingDays: current.filter((d) => d !== day)
      });
    } else {
      setAppointmentForm({
        ...appointmentForm,
        workingDays: [...current, day]
      });
    }
  };

  return (
    <div className="ehr-container">
      {/* Header */}
      <div className="ehr-page-header">
        <div>
          <h1 className="ehr-page-title">
            <FaShieldAlt style={{ color: "#0061F2" }} /> System Settings & Preferences
          </h1>
          <p className="ehr-page-subtitle">
            Configure clinical practice details, staff profile, scheduling policies, notifications, and security
          </p>
        </div>
      </div>

      {/* Tabs and Content Container */}
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "24px" }}>
        {/* Sidebar Tabs */}
        <div className="ehr-card" style={{ height: "fit-content", padding: "8px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {SETTINGS_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`ehr-btn ${activeTab === tab.id ? "ehr-btn-primary" : "ehr-btn-secondary"}`}
                style={{ justifyContent: "flex-start", width: "100%", height: "42px" }}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Panel Content */}
        <div className="ehr-card">
          {loading ? (
            <div className="ehr-loading-state">
              <div className="ehr-spinner" />
              <span>Loading settings...</span>
            </div>
          ) : (
            <div className="ehr-card-body">
              {/* Tab A: Practice Settings */}
              {activeTab === "practice" && (
                <form onSubmit={handlePracticeSave}>
                  <div className="ehr-card-header" style={{ padding: "0 0 16px 0", marginBottom: "20px" }}>
                    <h3 className="ehr-card-title">
                      <FaClinicMedical style={{ color: "#0061F2" }} /> Practice Information
                    </h3>
                  </div>

                  <div className="ehr-form-grid">
                    <div className="ehr-form-group">
                      <label className="ehr-form-label">
                        Practice / Clinic Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        value={practiceForm.practiceName}
                        onChange={(e) => setPracticeForm({ ...practiceForm, practiceName: e.target.value })}
                        className="ehr-form-control"
                        required
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">
                        Primary Email Address <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        value={practiceForm.practiceEmail}
                        onChange={(e) => setPracticeForm({ ...practiceForm, practiceEmail: e.target.value })}
                        className="ehr-form-control"
                        required
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Clinic Phone Number</label>
                      <input
                        type="text"
                        value={practiceForm.phone}
                        onChange={(e) => setPracticeForm({ ...practiceForm, phone: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Official Website</label>
                      <input
                        type="url"
                        value={practiceForm.website}
                        onChange={(e) => setPracticeForm({ ...practiceForm, website: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Time Zone</label>
                      <select
                        value={practiceForm.timeZone}
                        onChange={(e) => setPracticeForm({ ...practiceForm, timeZone: e.target.value })}
                        className="ehr-form-control"
                      >
                        <option value="UTC">UTC</option>
                        <option value="America/Chicago (CST)">America/Chicago (CST)</option>
                        <option value="America/Denver (MST)">America/Denver (MST)</option>
                        <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
                        <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
                        <option value="UTC">UTC Universal</option>
                      </select>
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Clinic License Number</label>
                      <input
                        type="text"
                        value={practiceForm.licenseNumber}
                        onChange={(e) => setPracticeForm({ ...practiceForm, licenseNumber: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>
                  </div>

                  <div className="ehr-form-group" style={{ marginTop: "12px" }}>
                    <label className="ehr-form-label">Physical Clinic Address</label>
                    <textarea
                      rows="3"
                      value={practiceForm.address}
                      onChange={(e) => setPracticeForm({ ...practiceForm, address: e.target.value })}
                      className="ehr-form-control"
                    />
                  </div>

                  <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" className="ehr-btn ehr-btn-primary" disabled={saving}>
                      <FaSave /> {saving ? "Saving..." : "Save Practice Settings"}
                    </button>
                  </div>
                </form>
              )}

              {/* Tab B: User Profile */}
              {activeTab === "profile" && (
                <form onSubmit={handleProfileSave}>
                  <div className="ehr-card-header" style={{ padding: "0 0 16px 0", marginBottom: "20px" }}>
                    <h3 className="ehr-card-title">
                      <FaUser style={{ color: "#0061F2" }} /> Healthcare Professional Profile
                    </h3>
                  </div>

                  <div className="ehr-form-grid">
                    <div className="ehr-form-group">
                      <label className="ehr-form-label">
                        Full Legal Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        value={profileForm.fullName}
                        onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                        className="ehr-form-control"
                        required
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">
                        Professional Email <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="ehr-form-control"
                        required
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Phone Contact</label>
                      <input
                        type="text"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">EHR Role / Title</label>
                      <input
                        type="text"
                        value={profileForm.role}
                        onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Clinical Specialty</label>
                      <input
                        type="text"
                        value={profileForm.specialty}
                        onChange={(e) => setProfileForm({ ...profileForm, specialty: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Department</label>
                      <input
                        type="text"
                        value={profileForm.department}
                        onChange={(e) => setProfileForm({ ...profileForm, department: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>
                  </div>

                  <div className="ehr-form-group" style={{ marginTop: "12px" }}>
                    <label className="ehr-form-label">Professional Bio / Notes</label>
                    <textarea
                      rows="3"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                      className="ehr-form-control"
                    />
                  </div>

                  <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" className="ehr-btn ehr-btn-primary" disabled={saving}>
                      <FaSave /> {saving ? "Saving..." : "Update Profile"}
                    </button>
                  </div>
                </form>
              )}

              {/* Tab C: Appointment Settings */}
              {activeTab === "appointments" && (
                <form onSubmit={handleAppointmentSave}>
                  <div className="ehr-card-header" style={{ padding: "0 0 16px 0", marginBottom: "20px" }}>
                    <h3 className="ehr-card-title">
                      <FaCalendarAlt style={{ color: "#0061F2" }} /> Appointment Scheduling Preferences
                    </h3>
                  </div>

                  <div className="ehr-form-grid">
                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Default Consultation Duration</label>
                      <select
                        value={appointmentForm.defaultDurationMinutes}
                        onChange={(e) => setAppointmentForm({ ...appointmentForm, defaultDurationMinutes: Number(e.target.value) })}
                        className="ehr-form-control"
                      >
                        <option value={15}>15 Minutes</option>
                        <option value={30}>30 Minutes</option>
                        <option value={45}>45 Minutes</option>
                        <option value={60}>60 Minutes</option>
                      </select>
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Buffer Time Between Appointments</label>
                      <select
                        value={appointmentForm.bufferTimeMinutes}
                        onChange={(e) => setAppointmentForm({ ...appointmentForm, bufferTimeMinutes: Number(e.target.value) })}
                        className="ehr-form-control"
                      >
                        <option value={0}>0 Minutes (No buffer)</option>
                        <option value={5}>5 Minutes</option>
                        <option value={10}>10 Minutes</option>
                        <option value={15}>15 Minutes</option>
                      </select>
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Clinic Shift Start Time</label>
                      <input
                        type="time"
                        value={appointmentForm.startTime}
                        onChange={(e) => setAppointmentForm({ ...appointmentForm, startTime: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>

                    <div className="ehr-form-group">
                      <label className="ehr-form-label">Clinic Shift End Time</label>
                      <input
                        type="time"
                        value={appointmentForm.endTime}
                        onChange={(e) => setAppointmentForm({ ...appointmentForm, endTime: e.target.value })}
                        className="ehr-form-control"
                      />
                    </div>
                  </div>

                  {/* Working Days Checkboxes */}
                  <div style={{ marginTop: "20px" }}>
                    <label className="ehr-form-label" style={{ marginBottom: "10px", display: "block" }}>
                      Active Clinic Operating Days
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      {WORKING_DAYS_LIST.map((day) => {
                        const checked = (appointmentForm.workingDays || []).includes(day);
                        return (
                          <label
                            key={day}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 14px",
                              borderRadius: "8px",
                              background: checked ? "#EBF3FF" : "#F8FAFC",
                              border: `1px solid ${checked ? "#BCD7FF" : "#E2E8F0"}`,
                              color: checked ? "#0061F2" : "#475569",
                              fontWeight: checked ? "600" : "500",
                              cursor: "pointer",
                              fontSize: "13px"
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleWorkingDay(day)}
                            />
                            {day}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" className="ehr-btn ehr-btn-primary" disabled={saving}>
                      <FaSave /> {saving ? "Saving..." : "Save Scheduling Policies"}
                    </button>
                  </div>
                </form>
              )}

              {/* Tab D: Notification Settings */}
              {activeTab === "notifications" && (
                <form onSubmit={handleNotificationSave}>
                  <div className="ehr-card-header" style={{ padding: "0 0 16px 0", marginBottom: "20px" }}>
                    <h3 className="ehr-card-title">
                      <FaBell style={{ color: "#0061F2" }} /> System & Clinical Notifications
                    </h3>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[
                      { key: "appointmentReminders", title: "Appointment Reminders", desc: "Notify staff and patients 24 hours prior to scheduled consultation" },
                      { key: "billingAlerts", title: "Billing & Overdue Invoices", desc: "Send automated alerts when patient payments are collected or invoices become overdue" },
                      { key: "patientCheckInAlerts", title: "Patient Check-in Notifications", desc: "Instant alert when a patient arrives at the front desk and checks in" },
                      { key: "systemAnnouncements", title: "System Maintenance & Backup Alerts", desc: "Receive advance notice of scheduled EHR cloud maintenance and upgrades" },
                      { key: "emailNotifications", title: "Email Dispatch Channel", desc: "Deliver summary notifications and clinical alerts to user email" },
                      { key: "dailyDigestEmail", title: "Daily Morning Digest", desc: "Receive a consolidated daily schedule and clinic revenue summary at 08:00 AM" }
                    ].map((item) => (
                      <div
                        key={item.key}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "14px 18px",
                          borderRadius: "8px",
                          border: "1px solid #E2E8F0",
                          background: "#F8FAFC"
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: "14px", color: "#1E293B", display: "block" }}>{item.title}</strong>
                          <span style={{ fontSize: "12px", color: "#64748B" }}>{item.desc}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={!!notificationForm[item.key]}
                          onChange={(e) => setNotificationForm({ ...notificationForm, [item.key]: e.target.checked })}
                          style={{ width: "18px", height: "18px", cursor: "pointer" }}
                        />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" className="ehr-btn ehr-btn-primary" disabled={saving}>
                      <FaSave /> {saving ? "Saving..." : "Save Notification Preferences"}
                    </button>
                  </div>
                </form>
              )}

              {/* Tab E: Security Settings */}
              {activeTab === "security" && (
                <div>
                  <div className="ehr-card-header" style={{ padding: "0 0 16px 0", marginBottom: "20px" }}>
                    <h3 className="ehr-card-title">
                      <FaKey style={{ color: "#0061F2" }} /> Authentication & Access Security
                    </h3>
                  </div>

                  {/* Change Password UI */}
                  <form onSubmit={handlePasswordChange} style={{ marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 14px 0", fontSize: "14px", color: "#1E293B" }}>
                      Change Password
                    </h4>

                    <div className="ehr-form-grid">
                      <div className="ehr-form-group">
                        <label className="ehr-form-label">Current Password</label>
                        <input
                          type="password"
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          className="ehr-form-control"
                          placeholder="••••••••"
                          required
                        />
                      </div>

                      <div className="ehr-form-group">
                        <label className="ehr-form-label">New Password (min 8 chars)</label>
                        <input
                          type="password"
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                          className="ehr-form-control"
                          placeholder="••••••••"
                          required
                        />
                      </div>

                      <div className="ehr-form-group">
                        <label className="ehr-form-label">Confirm New Password</label>
                        <input
                          type="password"
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          className="ehr-form-control"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div style={{ marginTop: "16px", display: "flex", justifyContent: "flex-end" }}>
                      <button type="submit" className="ehr-btn ehr-btn-primary" disabled={saving}>
                        Update Password
                      </button>
                    </div>
                  </form>

                  {/* Security Preferences UI */}
                  <div style={{ marginBottom: "28px", paddingBottom: "24px", borderBottom: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 14px 0", fontSize: "14px", color: "#1E293B" }}>
                      Security Preferences
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                        <div>
                          <strong style={{ fontSize: "13px", color: "#1E293B", display: "block" }}>Two-Factor Authentication (2FA)</strong>
                          <span style={{ fontSize: "12px", color: "#64748B" }}>Require SMS or Authenticator verification upon login</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={securityPrefs.twoFactorEnabled}
                          onChange={(e) => {
                            setSecurityPrefs({ ...securityPrefs, twoFactorEnabled: e.target.checked });
                            toast.success(`2FA ${e.target.checked ? "enabled" : "disabled"}`);
                          }}
                          style={{ width: "18px", height: "18px", cursor: "pointer" }}
                        />
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#F8FAFC", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                        <div>
                          <strong style={{ fontSize: "13px", color: "#1E293B", display: "block" }}>Session Inactivity Timeout</strong>
                          <span style={{ fontSize: "12px", color: "#64748B" }}>Automatically lock session after inactivity duration</span>
                        </div>
                        <select
                          value={securityPrefs.sessionTimeoutMinutes}
                          onChange={(e) => {
                            setSecurityPrefs({ ...securityPrefs, sessionTimeoutMinutes: Number(e.target.value) });
                            toast.success("Session timeout updated");
                          }}
                          className="ehr-select"
                          style={{ width: "140px", height: "34px", fontSize: "13px" }}
                        >
                          <option value={15}>15 Minutes</option>
                          <option value={30}>30 Minutes</option>
                          <option value={60}>60 Minutes</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Active Sessions UI */}
                  <div>
                    <h4 style={{ margin: "0 0 14px 0", fontSize: "14px", color: "#1E293B" }}>
                      Active Browser Sessions
                    </h4>
                    <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "8px", padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <div style={{ width: "42px", height: "42px", borderRadius: "8px", background: "#EBF3FF", color: "#0061F2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                          <FaDesktop />
                        </div>
                        <div>
                          <strong style={{ fontSize: "14px", color: "#1E293B", display: "block" }}>
                            Current Workstation (Windows 11 / Chrome)
                          </strong>
                          <span style={{ fontSize: "12px", color: "#64748B" }}>
                            IP Address: 127.0.0.1 • Demo Location • Active now
                          </span>
                        </div>
                      </div>
                      <span className="ehr-badge ehr-badge-completed">
                        <FaCheckCircle /> This Device
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
