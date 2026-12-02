import { FaPlus } from "react-icons/fa";
import { formatCalendarDate } from "./calendarDate";

const WeekView = ({
  currentDate,
  appointments = [],
  onSelectAppointment,
  onCreateForDate
}) => {
  // Compute start of week (Sunday)
  const startOfWeek = new Date(currentDate);
  const dayOfWeek = startOfWeek.getDay();
  startOfWeek.setDate(startOfWeek.getDate() - dayOfWeek);

  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(day.getDate() + i);
    weekDays.push(day);
  }

  const hours = [
    "08:00", "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"
  ];

  const todayStr = formatCalendarDate(new Date());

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
    <div className="calendar-week-container">
      <table className="calendar-week-table">
        <thead>
          <tr>
            <th className="calendar-week-time-col">Time</th>
            {weekDays.map((day, idx) => {
              const dateStr = formatCalendarDate(day);
              const isToday = dateStr === todayStr;
              return (
                <th
                  key={idx}
                  className="calendar-week-header-cell"
                  style={{ background: isToday ? "#F0F6FF" : "#F8FAFC" }}
                >
                  <div style={{ fontSize: "11px", color: isToday ? "#0061F2" : "#64748B", textTransform: "uppercase" }}>
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: "700", color: isToday ? "#0061F2" : "#1E293B" }}>
                    {day.getDate()}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {hours.map((hour) => (
            <tr key={hour}>
              <td className="calendar-week-time-col">{hour}</td>
              {weekDays.map((day, dayIdx) => {
                const dateStr = formatCalendarDate(day);
                // Match appointments on this date with hour prefix e.g. "09" in "09:00" or "09:30"
                const hourPrefix = hour.split(":")[0];
                const matchingAppts = appointments.filter(
                  (a) => a.date === dateStr && a.startTime && a.startTime.startsWith(hourPrefix)
                );

                return (
                  <td key={dayIdx} className="calendar-week-slot-cell">
                    {matchingAppts.map((appt) => (
                      <div
                        key={appt.id}
                        className={`calendar-appt-chip ${getStatusClass(appt.status)}`}
                        onClick={() => onSelectAppointment(appt)}
                        style={{ marginBottom: "2px" }}
                      >
                        <strong>{appt.startTime}</strong> {appt.patientName} - {appt.providerName?.split(" ")[1]}
                      </div>
                    ))}
                    {matchingAppts.length === 0 && (
                      <button
                        type="button"
                        className="calendar-add-slot-btn"
                        style={{ position: "absolute", bottom: "4px", right: "4px" }}
                        title={`Book at ${hour} on ${dateStr}`}
                        onClick={() => onCreateForDate(dateStr)}
                      >
                        <FaPlus />
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WeekView;
