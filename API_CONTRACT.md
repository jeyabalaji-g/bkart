# BKart EHR Frontend API Contract

All names, email addresses, phone numbers, and organization details in examples are fictional placeholders.

This document defines the complete RESTful API contract required by the EHR Frontend application.
All endpoints adhere to standard HTTP conventions, REST architecture, and JSON data formats.

---

## 1. Global Standards & Conventions

### 1.1 Base URL
```
http://localhost:5000/api
```

### 1.2 Authentication
All protected endpoints require an `Authorization` header containing the Bearer JWT token obtained during login:
```http
Authorization: Bearer <jwt_token>
```
If an unauthenticated or expired token is provided, the API must return `401 Unauthorized`.

### 1.3 Standard Response Format
All successful responses return a JSON object with a consistent format:
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... }
}
```

### 1.4 Standard Error Response Format
All error responses return a JSON object with error details:
```json
{
  "success": false,
  "message": "Human-readable error description",
  "errors": [
    {
      "field": "startTime",
      "message": "Scheduling conflict: Provider already has an appointment."
    }
  ]
}
```

### 1.5 Standard HTTP Status Codes
- `200 OK`: Request succeeded.
- `201 Created`: Resource successfully created.
- `400 Bad Request`: Validation failure or invalid parameters.
- `401 Unauthorized`: Missing or invalid authentication token.
- `403 Forbidden`: Authenticated user lacks permission.
- `404 Not Found`: Resource does not exist.
- `409 Conflict`: Business logic conflict (e.g., overlapping appointment schedule).
- `500 Internal Server Error`: Unhandled server exception.

---

## 2. Appointments API

### 2.1 Get All Appointments (List / Filtered)
- **Method:** `GET`
- **URL:** `/api/appointments`
- **Purpose:** Retrieve a paginated, searchable, and filtered list of appointments.
- **Authentication:** Required (Bearer Token)
- **Query Parameters:**
  - `page` (integer, optional, default: `1`): Current page number.
  - `limit` (integer, optional, default: `10`): Items per page.
  - `search` (string, optional): Search by patient name, reason, or appointment ID.
  - `provider` (string, optional): Filter by provider name or ID.
  - `status` (string, optional): Filter by status (`Scheduled`, `Confirmed`, `Checked In`, `In Progress`, `Completed`, `Cancelled`, `No Show`).
  - `type` (string, optional): Filter by appointment type (`Consultation`, `Follow-up`, `Routine Checkup`, `Emergency`, `Lab Review`, `Vaccination`, `Telehealth`).
  - `startDate` (string, optional, ISO YYYY-MM-DD): Start date range filter.
  - `endDate` (string, optional, ISO YYYY-MM-DD): End date range filter.
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "appointments": [
      {
        "id": "APT-1001",
        "patientId": "PAT-101",
        "patientName": "Fictional Person 01",
        "providerName": "Dr. Fictional Provider 01",
        "department": "Cardiology",
        "date": "2026-11-12",
        "startTime": "09:00",
        "endTime": "09:30",
        "type": "Consultation",
        "status": "Confirmed",
        "reason": "Routine cardiac checkup and BP evaluation",
        "notes": "Patient reported mild chest tightness after exercise.",
        "createdAt": "2026-11-10T08:30:00Z"
      }
    ],
    "totalRecords": 45,
    "totalPages": 5,
    "currentPage": 1
  }
}
```
- **Error Responses:**
  - `401 Unauthorized`: Token missing or invalid.
  - `500 Internal Server Error`: Server error.

---

### 2.2 Get Calendar Appointments
- **Method:** `GET`
- **URL:** `/api/appointments/calendar`
- **Purpose:** Retrieve appointments within a specified calendar date range (e.g., month or week view) without pagination.
- **Authentication:** Required (Bearer Token)
- **Query Parameters:**
  - `startDate` (string, required, YYYY-MM-DD): Start date of view.
  - `endDate` (string, required, YYYY-MM-DD): End date of view.
  - `provider` (string, optional): Filter by provider.
  - `status` (string, optional): Filter by status.
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": [
    {
      "id": "APT-1001",
      "patientId": "PAT-101",
      "patientName": "Fictional Person 01",
      "providerName": "Dr. Fictional Provider 01",
      "date": "2026-11-12",
      "startTime": "09:00",
      "endTime": "09:30",
      "type": "Consultation",
      "status": "Confirmed",
      "reason": "Cardiac Follow-up"
    }
  ]
}
```

---

### 2.3 Get Appointment by ID
- **Method:** `GET`
- **URL:** `/api/appointments/:id`
- **Purpose:** Retrieve complete details of a single appointment.
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Appointment ID (e.g., `APT-1001`).
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "id": "APT-1001",
    "patientId": "PAT-101",
    "patientName": "Fictional Person 01",
    "patientPhone": "+0-000-000-0001",
    "patientEmail": "fictional@example.invalid",
    "providerName": "Dr. Fictional Provider 01",
    "department": "Cardiology",
    "date": "2026-11-12",
    "startTime": "09:00",
    "endTime": "09:30",
    "type": "Consultation",
    "status": "Confirmed",
    "reason": "Routine cardiac checkup",
    "notes": "Patient reported mild fatigue.",
    "createdAt": "2026-11-10T08:30:00Z"
  }
}
```
- **Error Responses:**
  - `404 Not Found`: `{ "success": false, "message": "Appointment not found" }`

---

### 2.4 Create Appointment
- **Method:** `POST`
- **URL:** `/api/appointments`
- **Purpose:** Schedule a new patient appointment with conflict detection.
- **Authentication:** Required (Bearer Token)
- **Request Body:**
```json
{
  "patientId": "PAT-101",
  "patientName": "Fictional Person 01",
  "providerName": "Dr. Fictional Provider 01",
  "department": "Cardiology",
  "date": "2026-11-15",
  "startTime": "10:00",
  "endTime": "10:30",
  "type": "Consultation",
  "status": "Scheduled",
  "reason": "High blood pressure follow-up",
  "notes": "Bring previous prescription"
}
```
- **Response `201 Created`:**
```json
{
  "success": true,
  "message": "Appointment scheduled successfully",
  "data": {
    "id": "APT-1046",
    "patientId": "PAT-101",
    "patientName": "Fictional Person 01",
    "providerName": "Dr. Fictional Provider 01",
    "department": "Cardiology",
    "date": "2026-11-15",
    "startTime": "10:00",
    "endTime": "10:30",
    "type": "Consultation",
    "status": "Scheduled",
    "reason": "High blood pressure follow-up",
    "notes": "Bring previous prescription",
    "createdAt": "2026-11-12T13:30:00Z"
  }
}
```
- **Error Responses:**
  - `400 Bad Request`: Missing mandatory fields or invalid time range.
  - `409 Conflict`: Scheduling conflict: Provider already has an appointment during this time slot.

---

### 2.5 Update Appointment
- **Method:** `PUT`
- **URL:** `/api/appointments/:id`
- **Purpose:** Update appointment details (date, time, provider, reason, notes).
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Appointment ID.
- **Request Body:** (Same as Create Appointment)
- **Response `200 OK`:**
```json
{
  "success": true,
  "message": "Appointment updated successfully",
  "data": { ... }
}
```

---

### 2.6 Patch Appointment Status
- **Method:** `PATCH`
- **URL:** `/api/appointments/:id/status`
- **Purpose:** Quickly transition appointment workflow status.
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Appointment ID.
- **Request Body:**
```json
{
  "status": "Checked In"
}
```
- **Response `200 OK`:**
```json
{
  "success": true,
  "message": "Appointment status updated to Checked In",
  "data": {
    "id": "APT-1001",
    "status": "Checked In",
    "updatedAt": "2026-11-12T13:40:00Z"
  }
}
```

---

### 2.7 Delete / Cancel Appointment
- **Method:** `DELETE`
- **URL:** `/api/appointments/:id`
- **Purpose:** Delete or permanently cancel an appointment.
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Appointment ID.
- **Response `200 OK`:**
```json
{
  "success": true,
  "message": "Appointment deleted successfully"
}
```

---

## 3. Billing & Invoices API

### 3.1 Get All Invoices
- **Method:** `GET`
- **URL:** `/api/billing/invoices`
- **Purpose:** Retrieve invoice list with pagination, search, status, and date filters.
- **Authentication:** Required (Bearer Token)
- **Query Parameters:**
  - `page` (integer, optional, default: `1`): Current page.
  - `limit` (integer, optional, default: `10`): Items per page.
  - `search` (string, optional): Invoice number, patient name, or patient ID.
  - `status` (string, optional): `Draft`, `Pending`, `Partially Paid`, `Paid`, `Overdue`, `Cancelled`.
  - `patientId` (string, optional): Filter by patient ID.
  - `startDate` (string, optional): YYYY-MM-DD.
  - `endDate` (string, optional): YYYY-MM-DD.
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "invoices": [
      {
        "id": "INV-2026-001",
        "patientId": "PAT-101",
        "patientName": "Fictional Person 01",
        "invoiceDate": "2026-11-01",
        "dueDate": "2026-11-15",
        "totalAmount": 280.00,
        "paidAmount": 280.00,
        "balance": 0.00,
        "status": "Paid",
        "items": [
          {
            "id": 1,
            "code": "99213",
            "description": "Office Visit - Level 3",
            "quantity": 1,
            "unitPrice": 150.00,
            "tax": 0.00,
            "total": 150.00
          },
          {
            "id": 2,
            "code": "80053",
            "description": "Comprehensive Metabolic Panel",
            "quantity": 1,
            "unitPrice": 130.00,
            "tax": 0.00,
            "total": 130.00
          }
        ]
      }
    ],
    "summary": {
      "totalBilled": 28450.00,
      "totalCollected": 19200.00,
      "outstandingBalance": 9250.00,
      "overdueAmount": 3400.00
    },
    "totalRecords": 35,
    "totalPages": 4,
    "currentPage": 1
  }
}
```

---

### 3.2 Get Invoice by ID
- **Method:** `GET`
- **URL:** `/api/billing/invoices/:id`
- **Purpose:** Retrieve invoice details including line items and payment transactions.
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Invoice number/ID.
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "id": "INV-2026-002",
    "patientId": "PAT-102",
    "patientName": "Fictional Person 02",
    "patientPhone": "+0-000-000-0002",
    "patientEmail": "fictional@example.invalid",
    "invoiceDate": "2026-11-03",
    "dueDate": "2026-11-17",
    "items": [
      {
        "id": 1,
        "code": "99214",
        "description": "Office Visit - Level 4",
        "quantity": 1,
        "unitPrice": 220.00,
        "tax": 10.00,
        "total": 230.00
      }
    ],
    "subtotal": 220.00,
    "taxTotal": 10.00,
    "totalAmount": 230.00,
    "paidAmount": 100.00,
    "balance": 130.00,
    "status": "Partially Paid",
    "payments": [
      {
        "id": "PAY-501",
        "date": "2026-11-05",
        "amount": 100.00,
        "method": "Credit Card",
        "reference": "TXN-882194",
        "notes": "Co-pay collected at check-in"
      }
    ]
  }
}
```

---

### 3.3 Create Invoice
- **Method:** `POST`
- **URL:** `/api/billing/invoices`
- **Purpose:** Create a new invoice with service items and patient info.
- **Authentication:** Required (Bearer Token)
- **Request Body:**
```json
{
  "patientId": "PAT-103",
  "patientName": "Fictional Person 03",
  "invoiceDate": "2026-11-12",
  "dueDate": "2026-11-26",
  "items": [
    {
      "code": "99213",
      "description": "Routine Cardiology Consultation",
      "quantity": 1,
      "unitPrice": 180.00,
      "tax": 0.00,
      "total": 180.00
    }
  ],
  "subtotal": 180.00,
  "taxTotal": 0.00,
  "totalAmount": 180.00,
  "status": "Pending",
  "notes": "Payment due within 14 days"
}
```
- **Response `201 Created`:**
```json
{
  "success": true,
  "message": "Invoice created successfully",
  "data": {
    "id": "INV-2026-036",
    "totalAmount": 180.00,
    "balance": 180.00,
    "status": "Pending"
  }
}
```

---

### 3.4 Update Invoice (Draft or Unpaid)
- **Method:** `PUT`
- **URL:** `/api/billing/invoices/:id`
- **Purpose:** Update line items, due date, or notes for draft/pending invoices.
- **Authentication:** Required (Bearer Token)

---

### 3.5 Patch Invoice Status
- **Method:** `PATCH`
- **URL:** `/api/billing/invoices/:id/status`
- **Purpose:** Transition invoice status (e.g., mark as `Cancelled` or `Pending`).
- **Authentication:** Required (Bearer Token)
- **Request Body:**
```json
{
  "status": "Cancelled"
}
```

---

### 3.6 Delete Invoice
- **Method:** `DELETE`
- **URL:** `/api/billing/invoices/:id`
- **Purpose:** Delete a draft or void invoice.
- **Authentication:** Required (Bearer Token)

---

### 3.7 Add Payment to Invoice
- **Method:** `POST`
- **URL:** `/api/billing/invoices/:id/payments`
- **Purpose:** Record a payment against an existing invoice and recalculate balance.
- **Authentication:** Required (Bearer Token)
- **Path Parameters:**
  - `id` (string, required): Invoice number.
- **Request Body:**
```json
{
  "paymentDate": "2026-11-12",
  "amount": 130.00,
  "paymentMethod": "Credit Card",
  "transactionReference": "AUTH-489123",
  "notes": "Full settlement payment"
}
```
- **Response `201 Created`:**
```json
{
  "success": true,
  "message": "Payment recorded successfully",
  "data": {
    "paymentId": "PAY-502",
    "invoiceId": "INV-2026-002",
    "amountPaid": 130.00,
    "newPaidAmount": 230.00,
    "newBalance": 0.00,
    "newStatus": "Paid"
  }
}
```

---

### 3.8 Get All Payments
- **Method:** `GET`
- **URL:** `/api/billing/payments`
- **Purpose:** Retrieve payment history across all invoices.
- **Authentication:** Required (Bearer Token)
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": [
    {
      "id": "PAY-501",
      "invoiceId": "INV-2026-002",
      "patientName": "Fictional Person 02",
      "date": "2026-11-05",
      "amount": 100.00,
      "method": "Credit Card",
      "reference": "TXN-882194"
    }
  ]
}
```

---

## 4. Reports & Analytics API

### 4.1 Get Reports Overview
- **Method:** `GET`
- **URL:** `/api/reports/overview`
- **Purpose:** Retrieve high-level executive EHR metrics.
- **Authentication:** Required (Bearer Token)
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "totalPatients": 320,
    "newPatientsThisMonth": 28,
    "totalAppointments": 450,
    "completedAppointments": 385,
    "cancelledAppointments": 32,
    "totalRevenue": 74250.00,
    "outstandingRevenue": 12840.00,
    "collectionRate": 85.2
  }
}
```

---

### 4.2 Patient Registration Report
- **Method:** `GET`
- **URL:** `/api/reports/patients`
- **Query Parameters:** `startDate`, `endDate`, `period` (`monthly`, `weekly`)
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "registrationTrend": [
      { "month": "May", "registrations": 22 },
      { "month": "Jun", "registrations": 30 },
      { "month": "Jul", "registrations": 28 },
      { "month": "Aug", "registrations": 35 },
      { "month": "Sep", "registrations": 32 },
      { "month": "Oct", "registrations": 40 },
      { "month": "Nov", "registrations": 28 }
    ],
    "genderDistribution": [
      { "label": "Male", "value": 175, "percentage": 54.7 },
      { "label": "Female", "value": 140, "percentage": 43.8 },
      { "label": "Other", "value": 5, "percentage": 1.5 }
    ],
    "ageGroups": [
      { "group": "0-18", "count": 42 },
      { "group": "19-35", "count": 115 },
      { "group": "36-50", "count": 98 },
      { "group": "51-65", "count": 45 },
      { "group": "65+", "count": 20 }
    ]
  }
}
```

---

### 4.3 Appointments Report
- **Method:** `GET`
- **URL:** `/api/reports/appointments`
- **Query Parameters:** `startDate`, `endDate`, `provider`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "byProvider": [
      { "provider": "Dr. Fictional Provider 01", "specialty": "Cardiology", "count": 120, "completed": 105 },
      { "provider": "Dr. Fictional Provider 02", "specialty": "Neurology", "count": 95, "completed": 82 },
      { "provider": "Dr. Fictional Provider 03", "specialty": "Pediatrics", "count": 110, "completed": 98 },
      { "provider": "Dr. Fictional Provider 04", "specialty": "Orthopedics", "count": 85, "completed": 72 },
      { "provider": "Dr. Fictional Provider 05", "specialty": "General Medicine", "count": 40, "completed": 28 }
    ],
    "byDepartment": [
      { "department": "Cardiology", "count": 120 },
      { "department": "Pediatrics", "count": 110 },
      { "department": "Neurology", "count": 95 },
      { "department": "Orthopedics", "count": 85 },
      { "department": "General Medicine", "count": 40 }
    ]
  }
}
```

---

### 4.4 Appointment Status Report
- **Method:** `GET`
- **URL:** `/api/reports/appointments/status`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "statuses": [
      { "status": "Completed", "count": 290, "percentage": 64.4 },
      { "status": "Confirmed", "count": 65, "percentage": 14.4 },
      { "status": "Scheduled", "count": 45, "percentage": 10.0 },
      { "status": "Checked In", "count": 18, "percentage": 4.0 },
      { "status": "Cancelled", "count": 22, "percentage": 4.9 },
      { "status": "No Show", "count": 10, "percentage": 2.2 }
    ]
  }
}
```

---

### 4.5 Revenue Report
- **Method:** `GET`
- **URL:** `/api/reports/revenue`
- **Query Parameters:** `year`, `period`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "monthlyRevenue": [
      { "month": "Jun", "billed": 14500, "collected": 12800 },
      { "month": "Jul", "billed": 16200, "collected": 14100 },
      { "month": "Aug", "billed": 18500, "collected": 16200 },
      { "month": "Sep", "billed": 17800, "collected": 15400 },
      { "month": "Oct", "billed": 21000, "collected": 18600 },
      { "month": "Nov", "billed": 19500, "collected": 16500 }
    ],
    "totalBilled": 107500,
    "totalCollected": 93600,
    "collectionRate": 87.1
  }
}
```

---

### 4.6 Billing Report
- **Method:** `GET`
- **URL:** `/api/reports/billing`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "invoicesCreated": 145,
    "paidInvoices": 110,
    "partiallyPaidInvoices": 18,
    "pendingInvoices": 12,
    "overdueInvoices": 5,
    "averageInvoiceAmount": 345.50
  }
}
```

---

### 4.7 Outstanding Payments Report (Aging Receivables)
- **Method:** `GET`
- **URL:** `/api/reports/outstanding-payments`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "agingBuckets": [
      { "bucket": "Current (0-30 days)", "amount": 5850.00, "count": 16 },
      { "bucket": "31-60 days", "amount": 2600.00, "count": 7 },
      { "bucket": "61-90 days", "amount": 1400.00, "count": 4 },
      { "bucket": "90+ days Overdue", "amount": 950.00, "count": 2 }
    ],
    "overdueList": [
      {
        "invoiceId": "INV-2026-004",
        "patientName": "Fictional Person 05",
        "daysOverdue": 45,
        "amount": 450.00,
        "phone": "+0-000-000-0005"
      }
    ]
  }
}
```

---

## 5. Settings API

### 5.1 Practice Settings
- **GET** `/api/settings/practice`
- **PUT** `/api/settings/practice`
- **Request/Response Body:**
```json
{
  "practiceName": "Fictional Demo Clinic",
  "practiceEmail": "fictional@example.invalid",
  "phone": "+0 (000) 000-0099",
  "address": "100 Example Street, Sample City",
  "website": "https://example.com",
  "timeZone": "America/New_York",
  "licenseNumber": "DEMO-LICENSE-0001",
  "taxId": "DEMO-TAX-ID"
}
```

---

### 5.2 User Profile
- **GET** `/api/settings/profile`
- **PUT** `/api/settings/profile`
- **Request/Response Body:**
```json
{
  "fullName": "Fictional Person 01",
  "email": "fictional@example.invalid",
  "phone": "+0 (000) 000-0011",
  "role": "Example Administrator",
  "specialty": "Fictional Demo Specialty",
  "department": "Demo Department",
  "bio": "Fictional profile for interface demonstrations."
}
```

---

### 5.3 Appointment Settings
- **GET** `/api/settings/appointments`
- **PUT** `/api/settings/appointments`
- **Request/Response Body:**
```json
{
  "defaultDurationMinutes": 30,
  "bufferTimeMinutes": 10,
  "workingDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "startTime": "08:00",
  "endTime": "18:00",
  "allowOnlineBooking": true,
  "maxDailyAppointments": 24
}
```

---

### 5.4 Notification Settings
- **GET** `/api/settings/notifications`
- **PUT** `/api/settings/notifications`
- **Request/Response Body:**
```json
{
  "appointmentReminders": true,
  "billingAlerts": true,
  "patientCheckInAlerts": true,
  "systemAnnouncements": true,
  "emailNotifications": true,
  "smsNotifications": false,
  "dailyDigestEmail": true
}
```

---

### 5.5 Security Settings
- **POST** `/api/settings/security/change-password`
- **Request Body:**
```json
{
  "currentPassword": "<current_password>",
  "newPassword": "<new_password>",
  "confirmPassword": "<new_password>"
}
```

---

## 6. Notifications API

### 6.1 Get Notifications
- **Method:** `GET`
- **URL:** `/api/notifications`
- **Query Parameters:** `category` (`All`, `Appointment`, `Billing`, `Patient`, `System`), `unreadOnly` (boolean)
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": [
    {
      "id": "NOTIF-1",
      "category": "Appointment",
      "title": "New Appointment Scheduled",
      "message": "Fictional Person 01 scheduled with Dr. Fictional Provider 01 for today at 09:00 AM.",
      "timestamp": "2026-11-12T07:30:00Z",
      "read": false
    },
    {
      "id": "NOTIF-2",
      "category": "Billing",
      "title": "Payment Received",
      "message": "Payment of $130.00 received for Invoice INV-2026-002 (Fictional Person 02).",
      "timestamp": "2026-11-12T06:15:00Z",
      "read": false
    },
    {
      "id": "NOTIF-3",
      "category": "Patient",
      "title": "Patient Checked In",
      "message": "Patient Fictional Person 07 checked in for Dr. Fictional Provider 03.",
      "timestamp": "2026-11-11T16:20:00Z",
      "read": true
    },
    {
      "id": "NOTIF-4",
      "category": "Billing",
      "title": "Invoice Overdue Notice",
      "message": "Invoice INV-2026-004 is now 45 days overdue ($450.00).",
      "timestamp": "2026-11-11T11:00:00Z",
      "read": false
    },
    {
      "id": "NOTIF-5",
      "category": "System",
      "title": "System Maintenance Scheduled",
      "message": "Routine EHR cloud backup scheduled Sunday at 02:00 AM UTC.",
      "timestamp": "2026-11-10T14:00:00Z",
      "read": true
    }
  ]
}
```

---

### 6.2 Get Unread Count
- **Method:** `GET`
- **URL:** `/api/notifications/unread-count`
- **Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "unreadCount": 3
  }
}
```

---

### 6.3 Mark Notification as Read
- **Method:** `PATCH`
- **URL:** `/api/notifications/:id/read`
- **Response `200 OK`:**
```json
{
  "success": true,
  "message": "Notification marked as read",
  "data": {
    "id": "NOTIF-1",
    "read": true
  }
}
```

---

### 6.4 Mark All Notifications as Read
- **Method:** `PATCH`
- **URL:** `/api/notifications/read-all`
- **Response `200 OK`:**
```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

---

*Contract version 1.0.0 — BKart EHR Architecture*
