import { FaPlus } from "react-icons/fa";
import { formatCalendarDate } from "./calendarDate";

const MonthView = ({
  currentDate,
  appointments = [],
  onSelectAppointment,
  onCreateForDate
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // First day of current month & total days
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const todayStr = formatCalendarDate(new Date());

  // Build grid cells
  const cells = [];

  // Previous month trailing days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevDate = new Date(year, month - 1, day);
    const dateStr = formatCalendarDate(prevDate);
    cells.push({
      dateStr,
      dayNumber: day,
      isOtherMonth: true,
      isToday: dateStr === todayStr
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const currDate = new Date(year, month, d);
    const dateStr = formatCalendarDate(currDate);
    cells.push({
      dateStr,
      dayNumber: d,
      isOtherMonth: false,
      isToday: dateStr === todayStr
    });
  }

  // Next month leading days to complete grid (multiples of 7)
  const remaining = 7 - (cells.length % 7);
  if (remaining < 7) {
    for (let d = 1; d <= remaining; d++) {
      const nextDate = new Date(year, month + 1, d);
      const dateStr = formatCalendarDate(nextDate);
      cells.push({
        dateStr,
        dayNumber: d,
        isOtherMonth: true,
        isToday: dateStr === todayStr
      });
    }
  }

  // Map appointments to date string
  const apptMap = {};
  appointments.forEach((appt) => {
    if (!apptMap[appt.date]) apptMap[appt.date] = [];
    apptMap[appt.date].push(appt);
  });

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed": return "status-confirmed";
      case "scheduled": return "status-scheduled";
      case "checked in": return "status-checked-in";
      case "in progress": return "status-in-progress";
      case "completed": return "status-completed";
      case "cancelled": return "status-cancelled";
      case "no show": return "status-no-show";
      default: return "status-scheduled";
    }
  };

  return (
    <div className="calendar-month-grid">
      {/* Weekday headers */}
      <div className="calendar-weekdays-header">
        {weekdays.map((w) => (
          <div key={w} className="calendar-weekday-col">
            {w}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="calendar-days-grid">
        {cells.map((cell, idx) => {
          const dayAppts = apptMap[cell.dateStr] || [];
          return (
            <div
              key={idx}
              className={`calendar-day-cell ${cell.isOtherMonth ? "other-month" : ""} ${cell.isToday ? "today" : ""}`}
            >
              <div className="calendar-day-cell-header">
                <span className="calendar-day-number">{cell.dayNumber}</span>
                <button
                  type="button"
                  className="calendar-add-slot-btn"
                  title={`Add appointment on ${cell.dateStr}`}
                  onClick={() => onCreateForDate(cell.dateStr)}
                >
                  <FaPlus />
                </button>
              </div>

              {/* Day appointment chips */}
              <div style={{ display: "flex", flexDirection: "column", gap: "3px", overflowY: "auto", maxHeight: "90px" }}>
                {dayAppts.map((appt) => (
                  <div
                    key={appt.id}
                    className={`calendar-appt-chip ${getStatusClass(appt.status)}`}
                    onClick={() => onSelectAppointment(appt)}
                    title={`${appt.startTime} - ${appt.patientName} (${appt.providerName}): ${appt.reason}`}
                  >
                    <span>{appt.startTime}</span>
                    <strong style={{ margin: "0 2px" }}>{appt.patientName}</strong>
                    <span>({appt.type})</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthView;
