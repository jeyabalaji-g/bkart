import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaSearch,
  FaRegCalendarCheck
} from "react-icons/fa";
import { toast } from "react-toastify";
import appointmentService from "../../services/appointmentService";
import MonthView from "./MonthView";
import WeekView from "./WeekView";
import DayView from "./DayView";
import ListView from "./ListView";
import AppointmentModal from "./AppointmentModal";
import PatientSelector from "../../components/patients/PatientSelector";
import { formatCalendarDate } from "./calendarDate";
import "./Calendar.css";

const STATUSES = [
  "All",
  "Scheduled",
  "Confirmed",
  "Checked In",
  "In Progress",
  "Completed",
  "Cancelled",
  "No Show"
];

const TYPES = [
  "All",
  "Consultation",
  "Follow-up",
  "Routine Checkup",
  "Emergency",
  "Lab Review",
  "Vaccination",
  "Telehealth"
];

const getErrorMessage = (error, fallback) => {
  if (!error.response) return "BKart API is unreachable. Check that the backend is running.";
  const payload = error.response?.data;
  const details = Array.isArray(payload?.errors) ? payload.errors.join(" ") : "";
  return [payload?.message, details].filter(Boolean).join(": ") || error.message || fallback;
};

const Calendar = () => {
  const [view, setView] = useState("month"); // 'month' | 'week' | 'day' | 'list'
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState([]);
  const [providersLoading, setProvidersLoading] = useState(true);
  const requestSequence = useRef(0);

  // Filters
  const [search, setSearch] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [modalDate, setModalDate] = useState(null);

  // Load appointments
  const visibleDates = useMemo(() => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
    if (view === "day") return { startDate: formatCalendarDate(date), endDate: formatCalendarDate(date) };
    if (view === "week") {
      const start = new Date(date);
      start.setDate(start.getDate() - start.getDay());
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      return { startDate: formatCalendarDate(start), endDate: formatCalendarDate(end) };
    }
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    const start = new Date(monthStart);
    start.setDate(start.getDate() - start.getDay());
    const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const end = new Date(monthEnd);
    end.setDate(end.getDate() + (6 - end.getDay()));
    return { startDate: formatCalendarDate(start), endDate: formatCalendarDate(end) };
  }, [currentDate, view]);

  const loadAppointments = useCallback(async () => {
    const sequence = ++requestSequence.current;
    setLoading(true);
    try {
      const query = {
        ...visibleDates,
        search,
        provider: selectedProvider === "All" ? "" : selectedProvider,
        status: selectedStatus === "All" ? "" : selectedStatus,
        type: selectedType === "All" ? "" : selectedType
      };
      if (selectedPatient?.id) query.patientId = selectedPatient.id;
      const res = await appointmentService.getCalendarAppointments(query);
      if (sequence === requestSequence.current) setAppointments(res.data || []);
    } catch (err) {
      console.error("Failed to load appointments:", err);
      if (sequence === requestSequence.current) toast.error(getErrorMessage(err, "Unable to load appointments. Check that the BKart API is reachable."));
    } finally {
      if (sequence === requestSequence.current) setLoading(false);
    }
  }, [visibleDates, search, selectedProvider, selectedStatus, selectedType, selectedPatient]);

  const loadProviders = useCallback(async () => {
    setProvidersLoading(true);
    try {
      const result = await appointmentService.getProviders();
      setProviders(result.data || []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to load providers from the BKart API."));
    } finally {
      setProvidersLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  useEffect(() => {
    loadProviders();
  }, [loadProviders]);

  // Navigation handlers
  const handlePrev = () => {
    const nextDate = new Date(currentDate);
    if (view === "month") {
      nextDate.setDate(1);
      nextDate.setMonth(nextDate.getMonth() - 1);
    }
    else if (view === "week") nextDate.setDate(nextDate.getDate() - 7);
    else if (view === "day") nextDate.setDate(nextDate.getDate() - 1);
    setCurrentDate(nextDate);
  };

  const handleNext = () => {
    const nextDate = new Date(currentDate);
    if (view === "month") {
      nextDate.setDate(1);
      nextDate.setMonth(nextDate.getMonth() + 1);
    }
    else if (view === "week") nextDate.setDate(nextDate.getDate() + 7);
    else if (view === "day") nextDate.setDate(nextDate.getDate() + 1);
    setCurrentDate(nextDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Appointment Actions
  const handleOpenCreate = (dateStr = null) => {
    setSelectedAppointment(null);
    setModalDate(dateStr || formatCalendarDate(currentDate));
    setModalMode("create");
    setModalOpen(true);
  };

  const handleSelectAppointment = (appt) => {
    setSelectedAppointment(appt);
    setModalMode("view");
    setModalOpen(true);
  };

  const handleEditAppointment = (appt) => {
    setSelectedAppointment(appt);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleSaveAppointment = async (formData, id) => {
    if (id) {
      const res = await appointmentService.updateAppointment(id, formData);
      toast.success(res.message || "Appointment updated successfully");
    } else {
      const res = await appointmentService.createAppointment(formData);
      toast.success(res.message || "Appointment scheduled successfully");
    }
    await loadAppointments();
  };

  const handleQuickStatusChange = async (id, status) => {
    try {
      await appointmentService.patchAppointmentStatus(id, status);
      toast.success(`Appointment status updated to ${status}`);
      loadAppointments();
    } catch (err) {
      toast.error(getErrorMessage(err, "Unable to update appointment status."));
    }
  };

  const handleDeleteAppointment = async (id) => {
    if (window.confirm("Are you sure you want to cancel and delete this appointment?")) {
      try {
        await appointmentService.deleteAppointment(id);
        toast.success("Appointment removed");
        loadAppointments();
      } catch (err) {
        toast.error(getErrorMessage(err, "Unable to delete appointment."));
      }
    }
  };

  // Date Header Text
  const getDateLabel = () => {
    if (view === "month") {
      return currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    }
    if (view === "week") {
      const start = new Date(currentDate);
      start.setDate(start.getDate() - start.getDay());
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      return `${start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${end.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
    }
    if (view === "day") {
      return currentDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    }
    return `Appointments in ${currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`;
  };

  return (
    <div className="ehr-container calendar-page">
      {/* Page Header */}
      <div className="ehr-page-header">
        <div>
          <h1 className="ehr-page-title">
            <FaRegCalendarCheck style={{ color: "#0061F2" }} /> Appointment Scheduling
          </h1>
          <p className="ehr-page-subtitle">
            Manage provider schedules, patient bookings, and clinic calendar workflows
          </p>
        </div>

        <button
          type="button"
          className="ehr-btn ehr-btn-primary"
          onClick={() => handleOpenCreate()}
        >
          <FaPlus /> Schedule Appointment
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="calendar-controls-bar">
        {/* Search */}
        <div className="ehr-search-box">
          <FaSearch />
          <input
            type="text"
            aria-label="Search appointments"
            placeholder="Search by patient, doctor, reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ehr-search-input"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="ehr-filter-group">
            <PatientSelector value={selectedPatient} onChange={setSelectedPatient} label="Patient" />
          {/* Provider */}
          <label className="calendar-filter-field"><span>Provider</span><select
            value={selectedProvider}
            onChange={(e) => setSelectedProvider(e.target.value)}
            className="ehr-select"
            disabled={providersLoading}
          >
            <option value="All">All Providers</option>
            {providers.map((pr) => (
              <option key={pr.id ?? pr.name} value={pr.name}>
                {pr.name}
              </option>
            ))}
          </select></label>

          {/* Status */}
          <label className="calendar-filter-field"><span>Status</span><select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="ehr-select"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st === "All" ? "All Statuses" : st}
              </option>
            ))}
          </select></label>

          {/* Type */}
          <label className="calendar-filter-field"><span>Type</span><select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="ehr-select"
          >
            {TYPES.map((tp) => (
              <option key={tp} value={tp}>
                {tp === "All" ? "All Types" : tp}
              </option>
            ))}
          </select></label>
        </div>

        {/* View Switcher */}
        <div className="calendar-view-switcher">
          <button
            type="button"
            className={`calendar-view-btn ${view === "month" ? "active" : ""}`}
            onClick={() => setView("month")}
          >
            Month
          </button>
          <button
            type="button"
            className={`calendar-view-btn ${view === "week" ? "active" : ""}`}
            onClick={() => setView("week")}
          >
            Week
          </button>
          <button
            type="button"
            className={`calendar-view-btn ${view === "day" ? "active" : ""}`}
            onClick={() => setView("day")}
          >
            Day
          </button>
          <button
            type="button"
            className={`calendar-view-btn ${view === "list" ? "active" : ""}`}
            onClick={() => setView("list")}
          >
            List
          </button>
        </div>
      </div>

      {/* Date Navigation Bar (for Month, Week, Day views) */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div className="calendar-nav-group">
          <button
            type="button"
            className="ehr-btn ehr-btn-secondary ehr-btn-icon"
            onClick={handlePrev}
            title="Previous"
          >
            <FaChevronLeft />
          </button>

          <button
            type="button"
            className="ehr-btn ehr-btn-secondary ehr-btn-sm"
            onClick={handleToday}
          >
            Today
          </button>

          <button
            type="button"
            className="ehr-btn ehr-btn-secondary ehr-btn-icon"
            onClick={handleNext}
            title="Next"
          >
            <FaChevronRight />
          </button>

          <span className="calendar-date-display">{getDateLabel()}</span>
        </div>

        <div style={{ fontSize: "13px", color: "#64748B" }}>
          Showing <strong>{appointments.length}</strong> matching appointments
        </div>
      </div>

      {/* Main View Area */}
      {loading ? (
        <div className="ehr-loading-state">
          <div className="ehr-spinner" />
          <span>Loading appointment schedule...</span>
        </div>
      ) : (
        <>
          {view === "month" && (
            <MonthView
              currentDate={currentDate}
              appointments={appointments}
              onSelectAppointment={handleSelectAppointment}
              onCreateForDate={handleOpenCreate}
            />
          )}

          {view === "week" && (
            <WeekView
              currentDate={currentDate}
              appointments={appointments}
              onSelectAppointment={handleSelectAppointment}
              onCreateForDate={handleOpenCreate}
            />
          )}

          {view === "day" && (
            <DayView
              currentDate={currentDate}
              appointments={appointments}
              onSelectAppointment={handleSelectAppointment}
              onCreateForDate={handleOpenCreate}
              onQuickStatusChange={handleQuickStatusChange}
            />
          )}

          {view === "list" && (
            <ListView
              appointments={appointments}
              onSelectAppointment={handleSelectAppointment}
              onEditAppointment={handleEditAppointment}
              onDeleteAppointment={handleDeleteAppointment}
              onQuickStatusChange={handleQuickStatusChange}
            />
          )}
        </>
      )}

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveAppointment}
        initialData={selectedAppointment}
        initialDate={modalDate}
        mode={modalMode}
        providers={providers}
        providersLoading={providersLoading}
      />
    </div>
  );
};

export default Calendar;
