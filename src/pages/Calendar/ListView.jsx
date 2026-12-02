import { FaEye, FaEdit, FaTrashAlt } from "react-icons/fa";

const ListView = ({
  appointments = [],
  onSelectAppointment,
  onEditAppointment,
  onDeleteAppointment,
  onQuickStatusChange
}) => {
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

  if (!appointments || appointments.length === 0) {
    return (
      <div className="ehr-card">
        <div className="ehr-empty-state">
          <div className="ehr-empty-icon">📅</div>
          <h4 className="ehr-empty-title">No appointments found</h4>
          <p className="ehr-empty-desc">
            No appointments match your current search filters or date range.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="ehr-table-container">
      <table className="ehr-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient Name</th>
            <th>Provider & Dept</th>
            <th>Date & Time</th>
            <th>Type</th>
            <th>Status</th>
            <th>Reason</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id}>
              <td>
                <span style={{ fontWeight: "600", color: "#0061F2" }}>{appt.id}</span>
              </td>
              <td>
                <div>
                  <strong>{appt.patientName}</strong>
                  <div style={{ fontSize: "12px", color: "#64748B" }}>{appt.patientId}</div>
                </div>
              </td>
              <td>
                <div>
                  <strong>{appt.providerName}</strong>
                  <div style={{ fontSize: "12px", color: "#64748B" }}>{appt.department}</div>
                </div>
              </td>
              <td>
                <div>
                  <strong>{appt.date}</strong>
                  <div style={{ fontSize: "12px", color: "#64748B" }}>
                    {appt.startTime} - {appt.endTime}
                  </div>
                </div>
              </td>
              <td>
                <span className="ehr-badge" style={{ background: "#F1F5F9", color: "#334155" }}>
                  {appt.type}
                </span>
              </td>
              <td>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {getStatusBadge(appt.status)}
                  <select
                    value={appt.status}
                    onChange={(e) => onQuickStatusChange(appt.id, e.target.value)}
                    className="ehr-select"
                    style={{ height: "26px", fontSize: "11px", padding: "0 6px" }}
                    title="Change workflow status"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Checked In">Checked In</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="No Show">No Show</option>
                  </select>
                </div>
              </td>
              <td style={{ maxWidth: "220px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {appt.reason}
              </td>
              <td>
                <div className="ehr-table-actions" style={{ justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="ehr-action-btn"
                    title="View details"
                    onClick={() => onSelectAppointment(appt)}
                  >
                    <FaEye />
                  </button>
                  <button
                    type="button"
                    className="ehr-action-btn"
                    title="Edit appointment"
                    onClick={() => onEditAppointment(appt)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    type="button"
                    className="ehr-action-btn danger"
                    title="Delete appointment"
                    onClick={() => onDeleteAppointment(appt.id)}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListView;
