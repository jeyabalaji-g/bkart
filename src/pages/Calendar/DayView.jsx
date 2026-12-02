import { FaClock, FaUserMd, FaPlus, FaCheckCircle, FaBan } from "react-icons/fa";
import { formatCalendarDate } from "./calendarDate";

const DayView = ({
  currentDate,
  appointments = [],
  onSelectAppointment,
  onCreateForDate,
  onQuickStatusChange
}) => {
  const dateStr = formatCalendarDate(currentDate);
  const dayAppointments = appointments.filter((a) => a.date === dateStr);

  const hours = [
    "08:00", "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
  ];

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return <span className="ehr-badge ehr-badge-confirmed"><span className="ehr-badge-dot" />Confirmed</span>;
      case "scheduled":
        return <span className="ehr-badge ehr-badge-scheduled"><span className="ehr-badge-dot" />Scheduled</span>;
      case "checked in":
        return <span className="ehr-badge ehr-badge-checked-in"><span className="ehr-badge-dot" />Checked In</span>;
      case "in progress":
        return <span className="ehr-badge ehr-badge-in-progress"><span className="ehr-badge-dot" />In Progress</span>;
      case "completed":
        return <span className="ehr-badge ehr-badge-completed"><span className="ehr-badge-dot" />Completed</span>;
      case "cancelled":
        return <span className="ehr-badge ehr-badge-cancelled"><span className="ehr-badge-dot" />Cancelled</span>;
      default:
        return <span className="ehr-badge ehr-badge-no-show"><span className="ehr-badge-dot" />{status}</span>;
    }
  };

  return (
    <div className="calendar-day-view-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E2E8F0", paddingBottom: "16px" }}>
        <div>
          <h3 style={{ margin: "0 0 4px 0", fontSize: "18px", color: "#202B3C" }}>
            Daily Schedule: {currentDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
          </h3>
          <p style={{ margin: 0, fontSize: "13px", color: "#64748B" }}>
            Total scheduled appointments: <strong>{dayAppointments.length}</strong>
          </p>
        </div>
        <button
          type="button"
          className="ehr-btn ehr-btn-primary ehr-btn-sm"
          onClick={() => onCreateForDate(dateStr)}
        >
          <FaPlus /> New Appointment
        </button>
      </div>

      <div className="calendar-day-timeline">
        {hours.map((hour) => {
          const hourPrefix = hour.split(":")[0];
          const matched = dayAppointments.filter(
            (a) => a.startTime && a.startTime.startsWith(hourPrefix)
          );

          return (
            <div key={hour} className="calendar-day-time-block">
              <div className="calendar-day-time-label">
                <FaClock style={{ marginRight: "4px", fontSize: "11px", color: "#94A3B8" }} />
                {hour}
              </div>

              <div className="calendar-day-appointments-list">
                {matched.length === 0 ? (
                  <div
                    style={{
                      height: "40px",
                      border: "1px dashed #E2E8F0",
                      borderRadius: "6px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 14px",
                      color: "#94A3B8",
                      fontSize: "12px",
                      cursor: "pointer"
                    }}
                    onClick={() => onCreateForDate(dateStr)}
                  >
                    <span>Available Slot</span>
                    <span style={{ color: "#0061F2", display: "flex", alignItems: "center", gap: "4px" }}>
                      <FaPlus style={{ fontSize: "10px" }} /> Book
                    </span>
                  </div>
                ) : (
                  matched.map((appt) => (
                    <div key={appt.id} className="calendar-day-appt-card">
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <strong style={{ fontSize: "15px", color: "#202B3C" }}>
                            {appt.patientName}
                          </strong>
                          <span style={{ fontSize: "12px", color: "#64748B" }}>({appt.patientId})</span>
                          {getStatusBadge(appt.status)}
                          <span className="ehr-badge" style={{ background: "#F1F5F9", color: "#475569" }}>
                            {appt.type}
                          </span>
                        </div>

                        <div style={{ fontSize: "13px", color: "#475569", display: "flex", alignItems: "center", gap: "12px" }}>
                          <span>
                            <strong>Time:</strong> {appt.startTime} - {appt.endTime}
                          </span>
                          <span>
                            <FaUserMd style={{ marginRight: "4px", color: "#0061F2" }} />
                            {appt.providerName} ({appt.department})
                          </span>
                        </div>

                        <div style={{ fontSize: "13px", color: "#64748B" }}>
                          <strong>Reason:</strong> {appt.reason}
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {appt.status !== "Checked In" && appt.status !== "Completed" && (
                          <button
                            type="button"
                            className="ehr-btn ehr-btn-secondary ehr-btn-sm"
                            title="Quick Check-In"
                            onClick={() => onQuickStatusChange(appt.id, "Checked In")}
                          >
                            <FaCheckCircle style={{ color: "#8B5CF6" }} /> Check In
                          </button>
                        )}
                        {appt.status !== "Cancelled" && (
                          <button
                            type="button"
                            className="ehr-btn ehr-btn-secondary ehr-btn-sm"
                            title="Cancel Appointment"
                            onClick={() => onQuickStatusChange(appt.id, "Cancelled")}
                          >
                            <FaBan style={{ color: "#EF4444" }} /> Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          className="ehr-btn ehr-btn-primary ehr-btn-sm"
                          onClick={() => onSelectAppointment(appt)}
                        >
                          View / Edit
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DayView;
