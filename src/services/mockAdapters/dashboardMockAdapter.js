const today = new Date();
const date = (offset = 0) => {
  const value = new Date(today);
  value.setDate(value.getDate() + offset);
  return value.toISOString().slice(0, 10);
};

const data = {
  filters: { range: "today", provider: "" },
  kpis: {
    appointmentsToday: { value: 12, changePct: 9.1, direction: "up" },
    newPatientsMonth: { value: 28, changePct: 16.7, direction: "up" },
    revenueMonth: { value: 18420, changePct: 7.4, direction: "up" },
    outstandingBalance: { value: 6235, changePct: 4.2, direction: "down" },
    noShowRate: { value: 4.8, changePct: 1.2, direction: "down" }
  },
  todaySchedule: [
    { id: "APT-2401", time: "08:30", patientId: 101, patientName: "Avery Bennett", type: "Annual wellness", provider: "Dr. Maya Chen", status: "Completed" },
    { id: "APT-2402", time: "09:15", patientId: 102, patientName: "Jordan Ellis", type: "Follow-up", provider: "Dr. Maya Chen", status: "Checked In" },
    { id: "APT-2403", time: "10:00", patientId: 103, patientName: "Morgan Reed", type: "Cardiology consult", provider: "Dr. Elias Rowan", status: "Scheduled" },
    { id: "APT-2404", time: "11:30", patientId: 104, patientName: "Casey Morgan", type: "Lab review", provider: "Dr. Nia Patel", status: "Scheduled" },
    { id: "APT-2405", time: "13:00", patientId: 105, patientName: "Taylor Brooks", type: "Telehealth follow-up", provider: "Dr. Elias Rowan", status: "No-show" },
    { id: "APT-2406", time: "14:15", patientId: 106, patientName: "Riley Parker", type: "New patient visit", provider: "Dr. Nia Patel", status: "Scheduled" }
  ],
  revenueTrend: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, index) => ({ month, value: [13800, 15150, 14600, 16950, 17300, 18420][index] })),
  billingSummary: [{ label: "Paid", value: 86 }, { label: "Pending", value: 24 }, { label: "Overdue", value: 9 }],
  appointmentStatus: [{ label: "Scheduled", value: 24 }, { label: "Confirmed", value: 18 }, { label: "Checked In", value: 7 }, { label: "In Progress", value: 3 }, { label: "Completed", value: 42 }, { label: "Cancelled", value: 4 }, { label: "No-show", value: 3 }],
  recentPatients: [
    { id: 115, name: "Skyler Hayes", createdAt: date(-1) }, { id: 114, name: "Quinn Foster", createdAt: date(-2) },
    { id: 113, name: "Jamie Collins", createdAt: date(-3) }, { id: 112, name: "Drew Wallace", createdAt: date(-4) }
  ],
  upcomingAppointments: [
    { id: "APT-2410", date: date(1), time: "09:00", patientId: 107, patientName: "Emerson Lane", type: "Follow-up", provider: "Dr. Maya Chen", status: "Confirmed" },
    { id: "APT-2411", date: date(1), time: "10:30", patientId: 108, patientName: "Finley Cruz", type: "Consultation", provider: "Dr. Nia Patel", status: "Scheduled" },
    { id: "APT-2412", date: date(2), time: "13:15", patientId: 109, patientName: "Rowan Price", type: "Lab review", provider: "Dr. Elias Rowan", status: "Confirmed" }
  ],
  alerts: [{ id: "overdue", label: "Overdue invoices", count: 5, severity: "high" }, { id: "unconfirmed", label: "Appointments to confirm", count: 3, severity: "medium" }, { id: "incomplete", label: "Incomplete patient records", count: 7, severity: "low" }],
  recentActivity: [
    { id: 1, action: "Invoice paid", details: "Invoice INV-2026-118 was paid by Avery Bennett", createdAt: date(0) + "T08:10:00" },
    { id: 2, action: "Patient added", details: "Skyler Hayes was added to the patient list", createdAt: date(-1) + "T16:45:00" },
    { id: 3, action: "Appointment updated", details: "Jordan Ellis checked in with Dr. Maya Chen", createdAt: date(-1) + "T15:20:00" }
  ]
};

export const dashboardMockAdapter = {
  getSummary: async (params = {}) => ({ ...data, filters: { range: params.range || "today", provider: params.provider || "" } })
};
