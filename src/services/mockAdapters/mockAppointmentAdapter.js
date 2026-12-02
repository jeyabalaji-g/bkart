import {
  getStoredAppointments,
  setStoredAppointments
} from "./storage";

const MOCK_PROVIDERS = [
  { id: 201, name: "Dr. Fictional Provider 01", department: "Cardiology" },
  { id: 202, name: "Dr. Fictional Provider 02", department: "Neurology" },
  { id: 203, name: "Dr. Fictional Provider 03", department: "Pediatrics" },
  { id: 204, name: "Dr. Fictional Provider 04", department: "Orthopedics" },
  { id: 205, name: "Dr. Fictional Provider 05", department: "General Medicine" }
];

// Utility to convert "HH:MM" to minutes for overlap calculation
const timeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

// Check time overlap: (startA < endB) and (endA > startB)
const isTimeOverlapping = (startA, endA, startB, endB) => {
  const sA = timeToMinutes(startA);
  const eA = timeToMinutes(endA);
  const sB = timeToMinutes(startB);
  const eB = timeToMinutes(endB);
  return sA < eB && eA > sB;
};

export const mockAppointmentAdapter = {
  getAppointments: async ({
    page = 1,
    limit = 10,
    search = "",
    provider = "",
    status = "",
    type = "",
    startDate = "",
    endDate = ""
  } = {}) => {
    const appointments = getStoredAppointments();

    let filtered = [...appointments];

    if (search) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(
        (a) =>
          a.patientName.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          (a.reason && a.reason.toLowerCase().includes(q))
      );
    }

    if (provider && provider !== "All") {
      filtered = filtered.filter((a) => a.providerName === provider);
    }

    if (status && status !== "All") {
      filtered = filtered.filter((a) => a.status === status);
    }

    if (type && type !== "All") {
      filtered = filtered.filter((a) => a.type === type);
    }

    if (startDate) {
      filtered = filtered.filter((a) => a.date >= startDate);
    }

    if (endDate) {
      filtered = filtered.filter((a) => a.date <= endDate);
    }

    // Sort by date and startTime descending (most recent first)
    filtered.sort((a, b) => {
      const dateDiff = new Date(b.date) - new Date(a.date);
      if (dateDiff !== 0) return dateDiff;
      return a.startTime.localeCompare(b.startTime);
    });

    const totalRecords = filtered.length;
    const totalPages = Math.ceil(totalRecords / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      data: {
        appointments: paginated,
        totalRecords,
        totalPages,
        currentPage: Number(page)
      }
    };
  },

  getCalendarAppointments: async ({ startDate, endDate, provider, status, type, search, patientId } = {}) => {
    const appointments = getStoredAppointments();
    let filtered = [...appointments];

    if (startDate && endDate) {
      filtered = filtered.filter((a) => a.date >= startDate && a.date <= endDate);
    }

    if (provider && provider !== "All") {
      filtered = filtered.filter((a) => a.providerName === provider);
    }

    if (status && status !== "All") {
      filtered = filtered.filter((a) => a.status === status);
    }

    if (type && type !== "All") {
      filtered = filtered.filter((a) => a.type === type);
    }

    if (patientId) filtered = filtered.filter((a) => String(a.patientId || "").replace(/^PAT-/, "") === String(patientId));

    if (search) {
      const query = search.toLowerCase().trim();
      filtered = filtered.filter((a) =>
        [a.patientName, a.id, a.reason, a.providerName].some((value) => String(value || "").toLowerCase().includes(query))
      );
    }

    return {
      success: true,
      data: filtered
    };
  },

  getProviders: async () => ({ success: true, data: MOCK_PROVIDERS }),

  getAppointmentById: async (id) => {
    const appointments = getStoredAppointments();
    const appt = appointments.find((a) => a.id === id);
    if (!appt) {
      const error = new Error("Appointment not found");
      error.response = { status: 404, data: { success: false, message: "Appointment not found" } };
      throw error;
    }
    return {
      success: true,
      data: appt
    };
  },

  createAppointment: async (appointmentData) => {
    const appointments = getStoredAppointments();

    // Check for scheduling conflict: same provider, same date, overlapping time window (excluding Cancelled)
    const conflict = appointments.find(
      (a) =>
        a.providerName === appointmentData.providerName &&
        a.date === appointmentData.date &&
        a.status !== "Cancelled" &&
        isTimeOverlapping(
          appointmentData.startTime,
          appointmentData.endTime,
          a.startTime,
          a.endTime
        )
    );

    if (conflict) {
      const error = new Error(
        `Scheduling Conflict: ${appointmentData.providerName} is already booked from ${conflict.startTime} to ${conflict.endTime} for "${conflict.reason}".`
      );
      error.response = {
        status: 409,
        data: {
          success: false,
          message: `Scheduling Conflict: ${appointmentData.providerName} already has an appointment (${conflict.startTime} - ${conflict.endTime}) on this date.`
        }
      };
      throw error;
    }

    const newId = `APT-${1000 + appointments.length + 1}`;
    const newAppointment = {
      ...appointmentData,
      id: newId,
      createdAt: new Date().toISOString()
    };

    appointments.unshift(newAppointment);
    setStoredAppointments(appointments);

    return {
      success: true,
      message: "Appointment scheduled successfully",
      data: newAppointment
    };
  },

  updateAppointment: async (id, updatedData) => {
    const appointments = getStoredAppointments();
    const index = appointments.findIndex((a) => a.id === id);

    if (index === -1) {
      const error = new Error("Appointment not found");
      error.response = { status: 404, data: { success: false, message: "Appointment not found" } };
      throw error;
    }

    // Check conflict against OTHER appointments
    if (updatedData.status !== "Cancelled") {
      const conflict = appointments.find(
        (a) =>
          a.id !== id &&
          a.providerName === (updatedData.providerName || appointments[index].providerName) &&
          a.date === (updatedData.date || appointments[index].date) &&
          a.status !== "Cancelled" &&
          isTimeOverlapping(
            updatedData.startTime || appointments[index].startTime,
            updatedData.endTime || appointments[index].endTime,
            a.startTime,
            a.endTime
          )
      );

      if (conflict) {
        const error = new Error(
          `Scheduling Conflict: Provider already booked from ${conflict.startTime} to ${conflict.endTime}.`
        );
        error.response = {
          status: 409,
          data: {
            success: false,
            message: `Scheduling Conflict: ${conflict.providerName} is already booked from ${conflict.startTime} to ${conflict.endTime}.`
          }
        };
        throw error;
      }
    }

    appointments[index] = {
      ...appointments[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };

    setStoredAppointments(appointments);

    return {
      success: true,
      message: "Appointment updated successfully",
      data: appointments[index]
    };
  },

  patchAppointmentStatus: async (id, status) => {
    const appointments = getStoredAppointments();
    const index = appointments.findIndex((a) => a.id === id);

    if (index === -1) {
      const error = new Error("Appointment not found");
      error.response = { status: 404, data: { success: false, message: "Appointment not found" } };
      throw error;
    }

    appointments[index].status = status;
    appointments[index].updatedAt = new Date().toISOString();
    setStoredAppointments(appointments);

    return {
      success: true,
      message: `Appointment status updated to ${status}`,
      data: appointments[index]
    };
  },

  deleteAppointment: async (id) => {
    let appointments = getStoredAppointments();
    const exists = appointments.some((a) => a.id === id);
    if (!exists) {
      const error = new Error("Appointment not found");
      error.response = { status: 404, data: { success: false, message: "Appointment not found" } };
      throw error;
    }

    appointments = appointments.filter((a) => a.id !== id);
    setStoredAppointments(appointments);

    return {
      success: true,
      message: "Appointment deleted successfully"
    };
  }
};
