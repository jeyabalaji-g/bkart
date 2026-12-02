// All patient, provider, appointment, and billing records here are synthetic fictional placeholders for UI demos only.
export const INITIAL_APPOINTMENTS = [
  {
    id: "APT-1001",
    patientId: "PAT-101",
    patientName: "Fictional Person 01",
    patientPhone: "+0-000-000-0001",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 01",
    department: "Cardiology",
    date: "2026-11-12",
    startTime: "09:00",
    endTime: "09:30",
    type: "Consultation",
    status: "Confirmed",
    reason: "Routine cardiac checkup and BP evaluation",
    notes: "Patient reported occasional dizziness in morning.",
    createdAt: "2026-11-10T08:30:00Z"
  },
  {
    id: "APT-1002",
    patientId: "PAT-102",
    patientName: "Fictional Person 02",
    patientPhone: "+0-000-000-0002",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 02",
    department: "Neurology",
    date: "2026-11-12",
    startTime: "10:00",
    endTime: "10:45",
    type: "Follow-up",
    status: "Checked In",
    reason: "Migraine management and prescription review",
    notes: "Patient responded well to current preventive therapy.",
    createdAt: "2026-11-09T11:15:00Z"
  },
  {
    id: "APT-1003",
    patientId: "PAT-103",
    patientName: "Fictional Person 03",
    patientPhone: "+0-000-000-0003",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 03",
    department: "Pediatrics",
    date: "2026-11-12",
    startTime: "11:00",
    endTime: "11:30",
    type: "Routine Checkup",
    status: "In Progress",
    reason: "Annual pediatric developmental assessment",
    notes: "Vitals normal, height and weight at 65th percentile.",
    createdAt: "2026-11-08T14:20:00Z"
  },
  {
    id: "APT-1004",
    patientId: "PAT-104",
    patientName: "Fictional Person 04",
    patientPhone: "+0-000-000-0004",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 04",
    department: "Orthopedics",
    date: "2026-11-12",
    startTime: "14:00",
    endTime: "14:30",
    type: "Consultation",
    status: "Scheduled",
    reason: "Right knee arthralgia post-exercise",
    notes: "X-ray requested prior to visit.",
    createdAt: "2026-11-07T09:00:00Z"
  },
  {
    id: "APT-1005",
    patientId: "PAT-105",
    patientName: "Fictional Person 05",
    patientPhone: "+0-000-000-0005",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 05",
    department: "General Medicine",
    date: "2026-11-12",
    startTime: "15:00",
    endTime: "15:30",
    type: "Telehealth",
    status: "Scheduled",
    reason: "Lab result consultation & lipid profile review",
    notes: "Fast glucose was slightly elevated (108 mg/dL).",
    createdAt: "2026-11-11T16:00:00Z"
  },
  {
    id: "APT-1006",
    patientId: "PAT-106",
    patientName: "Fictional Person 06",
    patientPhone: "+0-000-000-0006",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 01",
    department: "Cardiology",
    date: "2026-11-13",
    startTime: "09:30",
    endTime: "10:15",
    type: "Follow-up",
    status: "Scheduled",
    reason: "Holter monitor 48hr review",
    notes: "Review cardiac rhythm strip recordings.",
    createdAt: "2026-11-05T10:00:00Z"
  },
  {
    id: "APT-1007",
    patientId: "PAT-107",
    patientName: "Fictional Person 07",
    patientPhone: "+0-000-000-0007",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 02",
    department: "Neurology",
    date: "2026-11-13",
    startTime: "11:00",
    endTime: "11:45",
    type: "Consultation",
    status: "Scheduled",
    reason: "Tension-type headaches and neck strain",
    notes: "Evaluate ergonomically triggered symptoms.",
    createdAt: "2026-11-06T15:30:00Z"
  },
  {
    id: "APT-1008",
    patientId: "PAT-108",
    patientName: "Fictional Person 08",
    patientPhone: "+0-000-000-0008",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 03",
    department: "Pediatrics",
    date: "2026-11-11",
    startTime: "10:00",
    endTime: "10:30",
    type: "Vaccination",
    status: "Completed",
    reason: "Seasonal Influenza Vaccine Administration",
    notes: "Vaccine administered to left deltoid, no adverse reaction.",
    createdAt: "2026-11-04T12:00:00Z"
  },
  {
    id: "APT-1009",
    patientId: "PAT-109",
    patientName: "Fictional Person 09",
    patientPhone: "+0-000-000-0009",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 04",
    department: "Orthopedics",
    date: "2026-11-10",
    startTime: "16:00",
    endTime: "16:30",
    type: "Consultation",
    status: "Cancelled",
    reason: "Patient rescheduled due to family travel",
    notes: "Requested reschedule to next week.",
    createdAt: "2026-11-02T13:45:00Z"
  },
  {
    id: "APT-1010",
    patientId: "PAT-110",
    patientName: "Fictional Person 10",
    patientPhone: "+0-000-000-0010",
    patientEmail: "fictional@example.invalid",
    providerName: "Dr. Fictional Provider 05",
    department: "General Medicine",
    date: "2026-11-09",
    startTime: "14:30",
    endTime: "15:00",
    type: "Routine Checkup",
    status: "No Show",
    reason: "Annual health checkup",
    notes: "Did not arrive or notify front desk.",
    createdAt: "2026-11-01T09:15:00Z"
  }
];

export const INITIAL_INVOICES = [
  {
    id: "INV-2026-001",
    patientId: "PAT-101",
    patientName: "Fictional Person 01",
    patientPhone: "+0-000-000-0001",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-11-01",
    dueDate: "2026-11-15",
    subtotal: 280.00,
    taxTotal: 0.00,
    totalAmount: 280.00,
    paidAmount: 280.00,
    balance: 0.00,
    status: "Paid",
    items: [
      {
        id: 1,
        code: "99213",
        description: "Office Visit - Level 3 Established Patient",
        quantity: 1,
        unitPrice: 150.00,
        tax: 0.00,
        total: 150.00
      },
      {
        id: 2,
        code: "93000",
        description: "Electrocardiogram (ECG) with interpretation",
        quantity: 1,
        unitPrice: 130.00,
        tax: 0.00,
        total: 130.00
      }
    ],
    payments: [
      {
        id: "PAY-501",
        date: "2026-11-01",
        amount: 280.00,
        method: "Credit Card",
        reference: "TXN-998214",
        notes: "Paid in full at checkout"
      }
    ]
  },
  {
    id: "INV-2026-002",
    patientId: "PAT-102",
    patientName: "Fictional Person 02",
    patientPhone: "+0-000-000-0002",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-11-03",
    dueDate: "2026-11-17",
    subtotal: 350.00,
    taxTotal: 0.00,
    totalAmount: 350.00,
    paidAmount: 200.00,
    balance: 150.00,
    status: "Partially Paid",
    items: [
      {
        id: 1,
        code: "99214",
        description: "Office Visit - Level 4 Comprehensive",
        quantity: 1,
        unitPrice: 220.00,
        tax: 0.00,
        total: 220.00
      },
      {
        id: 2,
        code: "80053",
        description: "Comprehensive Metabolic Panel (CMP)",
        quantity: 1,
        unitPrice: 130.00,
        tax: 0.00,
        total: 130.00
      }
    ],
    payments: [
      {
        id: "PAY-502",
        date: "2026-11-05",
        amount: 200.00,
        method: "Insurance Check",
        reference: "INS-CHK-77401",
        notes: "Primary insurance payment applied"
      }
    ]
  },
  {
    id: "INV-2026-003",
    patientId: "PAT-103",
    patientName: "Fictional Person 03",
    patientPhone: "+0-000-000-0003",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-11-06",
    dueDate: "2026-11-20",
    subtotal: 180.00,
    taxTotal: 0.00,
    totalAmount: 180.00,
    paidAmount: 0.00,
    balance: 180.00,
    status: "Pending",
    items: [
      {
        id: 1,
        code: "99213",
        description: "Pediatric Consultation & Wellness Visit",
        quantity: 1,
        unitPrice: 180.00,
        tax: 0.00,
        total: 180.00
      }
    ],
    payments: []
  },
  {
    id: "INV-2026-004",
    patientId: "PAT-105",
    patientName: "Fictional Person 05",
    patientPhone: "+0-000-000-0005",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-09-25",
    dueDate: "2026-10-10",
    subtotal: 450.00,
    taxTotal: 0.00,
    totalAmount: 450.00,
    paidAmount: 0.00,
    balance: 450.00,
    status: "Overdue",
    items: [
      {
        id: 1,
        code: "73721",
        description: "MRI Joint of Lower Extremity without Contrast",
        quantity: 1,
        unitPrice: 450.00,
        tax: 0.00,
        total: 450.00
      }
    ],
    payments: []
  },
  {
    id: "INV-2026-005",
    patientId: "PAT-107",
    patientName: "Fictional Person 07",
    patientPhone: "+0-000-000-0007",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-11-10",
    dueDate: "2026-11-24",
    subtotal: 120.00,
    taxTotal: 0.00,
    totalAmount: 120.00,
    paidAmount: 0.00,
    balance: 120.00,
    status: "Draft",
    items: [
      {
        id: 1,
        code: "90471",
        description: "Immunization Administration",
        quantity: 1,
        unitPrice: 45.00,
        tax: 0.00,
        total: 45.00
      },
      {
        id: 2,
        code: "90686",
        description: "Influenza Virus Vaccine Quadrivalent",
        quantity: 1,
        unitPrice: 75.00,
        tax: 0.00,
        total: 75.00
      }
    ],
    payments: []
  },
  {
    id: "INV-2026-006",
    patientId: "PAT-104",
    patientName: "Fictional Person 04",
    patientPhone: "+0-000-000-0004",
    patientEmail: "fictional@example.invalid",
    invoiceDate: "2026-10-15",
    dueDate: "2026-10-30",
    subtotal: 620.00,
    taxTotal: 0.00,
    totalAmount: 620.00,
    paidAmount: 620.00,
    balance: 0.00,
    status: "Paid",
    items: [
      {
        id: 1,
        code: "99204",
        description: "New Patient Office Consultation - Moderate Complexity",
        quantity: 1,
        unitPrice: 280.00,
        tax: 0.00,
        total: 280.00
      },
      {
        id: 2,
        code: "71045",
        description: "Chest Radiograph single view",
        quantity: 1,
        unitPrice: 140.00,
        tax: 0.00,
        total: 140.00
      },
      {
        id: 3,
        code: "85025",
        description: "Complete Blood Count (CBC) with differential",
        quantity: 1,
        unitPrice: 200.00,
        tax: 0.00,
        total: 200.00
      }
    ],
    payments: [
      {
        id: "PAY-503",
        date: "2026-10-20",
        amount: 620.00,
        method: "Bank Transfer",
        reference: "ACH-3901924",
        notes: "Direct bank transfer settled"
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    category: "Appointment",
    title: "New Appointment Scheduled",
    message: "Fictional Person 01 booked with Dr. Fictional Provider 01 for today at 09:00 AM.",
    timestamp: "2026-11-12T07:30:00Z",
    read: false
  },
  {
    id: "NOTIF-2",
    category: "Billing",
    title: "Payment Received",
    message: "Payment of $200.00 recorded for Invoice INV-2026-002 (Fictional Person 02).",
    timestamp: "2026-11-12T06:15:00Z",
    read: false
  },
  {
    id: "NOTIF-3",
    category: "Patient",
    title: "Patient Checked In",
    message: "Fictional Person 02 checked in for Neurology consultation.",
    timestamp: "2026-11-12T09:45:00Z",
    read: false
  },
  {
    id: "NOTIF-4",
    category: "Billing",
    title: "Invoice Overdue Notice",
    message: "Invoice INV-2026-004 is now over 30 days overdue ($450.00).",
    timestamp: "2026-11-11T11:00:00Z",
    read: false
  },
  {
    id: "NOTIF-5",
    category: "System",
    title: "System Maintenance Scheduled",
    message: "Routine cloud EHR backup scheduled for Sunday at 02:00 AM UTC.",
    timestamp: "2026-11-10T14:00:00Z",
    read: true
  },
  {
    id: "NOTIF-6",
    category: "Appointment",
    title: "Appointment Cancelled",
    message: "Fictional Person 09 cancelled appointment with Dr. Fictional Provider 04.",
    timestamp: "2026-11-10T13:50:00Z",
    read: true
  }
];

export const INITIAL_SETTINGS = {
  practice: {
    practiceName: "Fictional Demo Clinic",
    practiceEmail: "fictional@example.invalid",
    phone: "+0 (000) 000-0099",
    address: "100 Example Street, Sample City",
    website: "https://example.com",
    timeZone: "UTC",
    licenseNumber: "DEMO-LICENSE-0001",
    taxId: "DEMO-TAX-ID"
  },
  profile: {
    fullName: "Fictional Person 01",
    email: "fictional@example.invalid",
    phone: "+0 (000) 000-0011",
    role: "Example Administrator",
    specialty: "Fictional Demo Specialty",
    department: "Demo Department",
    bio: "Fictional profile for interface demonstrations."
  },
  appointments: {
    defaultDurationMinutes: 30,
    bufferTimeMinutes: 10,
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    startTime: "08:00",
    endTime: "18:00",
    allowOnlineBooking: true,
    maxDailyAppointments: 24
  },
  notifications: {
    appointmentReminders: true,
    billingAlerts: true,
    patientCheckInAlerts: true,
    systemAnnouncements: true,
    emailNotifications: true,
    smsNotifications: false,
    dailyDigestEmail: true
  }
};
