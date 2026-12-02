import { useState, useEffect } from "react";
import { FaTimes, FaExclamationTriangle, FaCalendarAlt, FaUserMd, FaUser } from "react-icons/fa";
import PatientSelector from "../../components/patients/PatientSelector";
import { formatCalendarDate } from "./calendarDate";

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
  mode = "create", // 'create' | 'edit' | 'view'
  providers = [],
  providersLoading = false
}) => {
  const [formData, setFormData] = useState({
    patientId: "",
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    providerId: null,
    providerName: "",
    department: "General Medicine",
    date: formatCalendarDate(new Date()),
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
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    setCurrentMode(mode);
    setConflictError("");
    setErrors({});

    if (initialData) {
      const patientId = String(initialData.patientId || initialData.patient_id || "").replace(/^PAT-/, "");
      setSelectedPatient(patientId ? { id: patientId, firstName: initialData.patientName || `Patient ${patientId}`, lastName: "", phone: initialData.patientPhone || "" } : null);
      setFormData({
        patientId,
        patientName: initialData.patientName || "",
        patientPhone: initialData.patientPhone || "",
        patientEmail: initialData.patientEmail || "",
        providerId: initialData.providerId ?? null,
        providerName: initialData.providerName || providers[0]?.name || "",
        department: initialData.department || providers[0]?.department || "General Medicine",
        date: initialData.date || formatCalendarDate(new Date()),
        startTime: initialData.startTime || "09:00",
        endTime: initialData.endTime || "09:30",
        type: initialData.type || "Consultation",
        status: initialData.status || "Scheduled",
        reason: initialData.reason || "",
        notes: initialData.notes || ""
      });
    } else {
      setSelectedPatient(null);
      setFormData({
        patientId: "",
        patientName: "",
        patientPhone: "",
        patientEmail: "",
        providerId: providers[0]?.id ?? null,
        providerName: providers[0]?.name || "",
        department: providers[0]?.department || "General Medicine",
        date: initialDate || formatCalendarDate(new Date()),
        startTime: "09:00",
        endTime: "09:30",
        type: "Consultation",
        status: "Scheduled",
        reason: "",
        notes: ""
      });
    }
  }, [initialData, initialDate, mode, isOpen, providers]);

  if (!isOpen) return null;

  const handlePatientChange = (patient) => {
    setSelectedPatient(patient);
    setFormData((prev) => ({
        ...prev,
        patientId: patient?.id || "",
        patientName: patient ? `${patient.firstName} ${patient.lastName}`.trim() : "",
        patientPhone: patient?.phone || "",
        patientEmail: patient?.email || ""
      }));
  };

  const handleProviderChange = (e) => {
    const provider = providers.find((item) => String(item.id ?? `name:${item.name}`) === e.target.value);
    if (!provider) return;
    setFormData((prev) => ({
      ...prev,
      providerId: provider.id ?? null,
      providerName: provider.name,
      department: provider.department || "General Medicine"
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
    if (!formData.patientId) newErrors.patientName = "Select a patient from the search results";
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
      const response = err.response?.data;
      const details = Array.isArray(response?.errors) ? response.errors.join(" ") : "";
      const message = !err.response
        ? "BKart API is unreachable. Check that the backend is running."
        : [response?.message, details].filter(Boolean).join(": ") || err.message || "Unable to save appointment.";
      setConflictError(message);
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
                <strong>Unable to save appointment:</strong> {conflictError}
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
              ) : <>
                <PatientSelector value={selectedPatient} onChange={handlePatientChange} label="Search patient" />
                {errors.patientName && <span className="ehr-form-error" role="alert">{errors.patientName}</span>}
              </>}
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
                  value={String(formData.providerId ?? `name:${formData.providerName}`)}
                  onChange={handleProviderChange}
                  disabled={providersLoading || providers.length === 0}
                  className="ehr-form-control"
                >
                  {providers.length === 0 && <option value="">No providers available</option>}
                  {providers.map((pr) => (
                    <option key={pr.id ?? pr.name} value={String(pr.id ?? `name:${pr.name}`)}>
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
