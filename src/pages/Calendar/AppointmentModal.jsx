import { useState, useEffect } from "react";
import { FaTimes, FaExclamationTriangle, FaCalendarAlt, FaUserMd, FaUser } from "react-icons/fa";
import { PatientData } from "../../components/data/patientData";

const PROVIDERS = [
  { name: "Dr. Fictional Provider 01", department: "Cardiology" },
  { name: "Dr. Fictional Provider 02", department: "Neurology" },
  { name: "Dr. Fictional Provider 03", department: "Pediatrics" },
  { name: "Dr. Fictional Provider 04", department: "Orthopedics" },
  { name: "Dr. Fictional Provider 05", department: "General Medicine" }
];

const APPOINTMENT_TYPES = [
  "Consultation",
  "Follow-up",
  "Routine Checkup",
  "Emergency",
  "Lab Review",
  "Vaccination",
  "Telehealth"
];

const APPOINTMENT_STATUSES = [
  "Scheduled",
  "Confirmed",
  "Checked In",
  "In Progress",
  "Completed",
  "Cancelled",
  "No Show"
];

const AppointmentModal = ({
  isOpen,
  onClose,
  onSave,
  initialData = null,
  initialDate = null,
  mode = "create" // 'create' | 'edit' | 'view'
}) => {
  const [formData, setFormData] = useState({
    patientId: "",
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    providerName: PROVIDERS[0].name,
    department: PROVIDERS[0].department,
    date: new Date().toISOString().split("T")[0],
    startTime: "09:00",
    endTime: "09:30",
    type: "Consultation",
    status: "Scheduled",
    reason: "",
    notes: ""
  });

  const [errors, setErrors] = useState({});
  const [conflictError, setConflictError] = useState("");
  const [currentMode, setCurrentMode] = useState(mode);

  useEffect(() => {
    setCurrentMode(mode);
    setConflictError("");
    setErrors({});

    if (initialData) {
      setFormData({
        patientId: initialData.patientId || "",
        patientName: initialData.patientName || "",
        patientPhone: initialData.patientPhone || "",
        patientEmail: initialData.patientEmail || "",
        providerName: initialData.providerName || PROVIDERS[0].name,
        department: initialData.department || PROVIDERS[0].department,
        date: initialData.date || new Date().toISOString().split("T")[0],
        startTime: initialData.startTime || "09:00",
        endTime: initialData.endTime || "09:30",
        type: initialData.type || "Consultation",
        status: initialData.status || "Scheduled",
        reason: initialData.reason || "",
        notes: initialData.notes || ""
      });
    } else {
      const defaultPatient = PatientData[0] || { id: "PAT-101", name: "Fictional Person 01", phone: "+0-000-000-0001" };
      setFormData({
        patientId: `PAT-${defaultPatient.id}`,
        patientName: defaultPatient.name,
        patientPhone: defaultPatient.phone || "+0-000-000-0001",
        patientEmail: "fictional@example.invalid",
        providerName: PROVIDERS[0].name,
        department: PROVIDERS[0].department,
        date: initialDate || new Date().toISOString().split("T")[0],
        startTime: "09:00",
        endTime: "09:30",
        type: "Consultation",
        status: "Scheduled",
        reason: "",
        notes: ""
      });
    }
  }, [initialData, initialDate, mode, isOpen]);

  if (!isOpen) return null;

  const handlePatientChange = (e) => {
    const selectedId = e.target.value;
    const patient = PatientData.find((p) => String(p.id) === selectedId.replace("PAT-", ""));
    if (patient) {
      setFormData((prev) => ({
        ...prev,
        patientId: `PAT-${patient.id}`,
        patientName: patient.name,
        patientPhone: patient.phone || "",
        patientEmail: `${patient.name.toLowerCase().replace(/\s+/g, "")}@example.invalid`
      }));
    }
  };

  const handleProviderChange = (e) => {
    const providerName = e.target.value;
    const provider = PROVIDERS.find((p) => p.name === providerName);
    setFormData((prev) => ({
      ...prev,
      providerName,
      department: provider ? provider.department : "General"
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setConflictError("");
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.patientName) newErrors.patientName = "Patient is required";
    if (!formData.providerName) newErrors.providerName = "Provider is required";
    if (!formData.date) newErrors.date = "Appointment date is required";
    if (!formData.startTime) newErrors.startTime = "Start time is required";
    if (!formData.endTime) newErrors.endTime = "End time is required";
    if (formData.startTime >= formData.endTime) {
      newErrors.endTime = "End time must be after start time";
    }
    if (!formData.reason.trim()) newErrors.reason = "Reason for visit is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onSave(formData, initialData?.id);
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Failed to schedule appointment";
      setConflictError(msg);
    }
  };

  const isReadOnly = currentMode === "view";

  return (
    <div className="ehr-modal-backdrop" onClick={onClose}>
      <div className="ehr-modal ehr-modal-lg" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="ehr-modal-header">
          <h3 className="ehr-modal-title">
            <FaCalendarAlt style={{ color: "#0061F2" }} />
            {currentMode === "create" && "Schedule New Appointment"}
            {currentMode === "edit" && `Edit Appointment - ${initialData?.id || ""}`}
            {currentMode === "view" && `Appointment Details - ${initialData?.id || ""}`}
          </h3>
          <button type="button" className="ehr-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="ehr-modal-body">
          {/* Conflict Alert Banner */}
          {conflictError && (
            <div className="appt-modal-conflict-banner">
              <FaExclamationTriangle style={{ fontSize: "16px", flexShrink: 0 }} />
              <div>
                <strong>Scheduling Conflict Alert:</strong> {conflictError}
              </div>
            </div>
          )}

          <div className="ehr-form-grid">
            {/* Patient Select */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Patient <span className="required">*</span>
              </label>
              {isReadOnly ? (
                <div className="ehr-form-control" style={{ display: "flex", alignItems: "center" }}>
                  <FaUser style={{ marginRight: "8px", color: "#64748B" }} />
                  {formData.patientName} ({formData.patientId})
                </div>
              ) : (
                <select
                  name="patientSelect"
                  value={formData.patientId}
                  onChange={handlePatientChange}
                  className="ehr-form-control"
                >
                  {PatientData.map((p) => (
                    <option key={p.id} value={`PAT-${p.id}`}>
                      {p.name} (PAT-{p.id}) - {p.gender}, {p.age} yrs
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Provider Select */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Assigned Provider <span className="required">*</span>
              </label>
              {isReadOnly ? (
                <div className="ehr-form-control" style={{ display: "flex", alignItems: "center" }}>
                  <FaUserMd style={{ marginRight: "8px", color: "#0061F2" }} />
                  {formData.providerName} - {formData.department}
                </div>
              ) : (
                <select
                  name="providerName"
                  value={formData.providerName}
                  onChange={handleProviderChange}
                  className="ehr-form-control"
                >
                  {PROVIDERS.map((pr) => (
                    <option key={pr.name} value={pr.name}>
                      {pr.name} ({pr.department})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Appointment Date */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Date <span className="required">*</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                disabled={isReadOnly}
                className={`ehr-form-control ${errors.date ? "input-error" : ""}`}
              />
              {errors.date && <span className="ehr-form-error">{errors.date}</span>}
            </div>

            {/* Time Slot (Start & End) */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">
                Time Window <span className="required">*</span>
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  disabled={isReadOnly}
                  className={`ehr-form-control ${errors.startTime ? "input-error" : ""}`}
                />
                <span style={{ color: "#94A3B8" }}>to</span>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  disabled={isReadOnly}
                  className={`ehr-form-control ${errors.endTime ? "input-error" : ""}`}
                />
              </div>
              {errors.endTime && <span className="ehr-form-error">{errors.endTime}</span>}
            </div>

            {/* Appointment Type */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">Appointment Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                disabled={isReadOnly}
                className="ehr-form-control"
              >
                {APPOINTMENT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="ehr-form-group">
              <label className="ehr-form-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isReadOnly}
                className="ehr-form-control"
              >
                {APPOINTMENT_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Reason for visit */}
          <div className="ehr-form-group" style={{ marginTop: "12px" }}>
            <label className="ehr-form-label">
              Reason for Visit <span className="required">*</span>
            </label>
            <input
              type="text"
              name="reason"
              placeholder="e.g. Routine cardiac checkup, high BP symptoms, migraine follow-up"
              value={formData.reason}
              onChange={handleChange}
              disabled={isReadOnly}
              className={`ehr-form-control ${errors.reason ? "input-error" : ""}`}
            />
            {errors.reason && <span className="ehr-form-error">{errors.reason}</span>}
          </div>

          {/* Clinical Notes */}
          <div className="ehr-form-group">
            <label className="ehr-form-label">Clinical / Administrative Notes</label>
            <textarea
              name="notes"
              rows="3"
              placeholder="Additional notes for provider or front desk staff..."
              value={formData.notes}
              onChange={handleChange}
              disabled={isReadOnly}
              className="ehr-form-control"
            />
          </div>

          {/* Modal Footer */}
          <div className="ehr-modal-footer">
            {currentMode === "view" ? (
              <>
                <button
                  type="button"
                  className="ehr-btn ehr-btn-secondary"
                  onClick={onClose}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="ehr-btn ehr-btn-primary"
                  onClick={() => setCurrentMode("edit")}
                >
                  Edit Appointment
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="ehr-btn ehr-btn-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ehr-btn ehr-btn-primary"
                >
                  {currentMode === "create" ? "Save Appointment" : "Update Appointment"}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModal;
