# BKart EHR Frontend

A React single-page application that demonstrates common electronic health record workflows. The frontend includes a dashboard, patient records, appointment calendar, billing, reports, and practice settings. Sample records are synthetic and intended only for interface demonstrations.

This repository contains the frontend only. The backend API is a separate project (for example, `bkart-node`).

## Tech stack

- React 19 and React DOM
- Vite 8
- React Router
- Axios
- React Toastify and React Icons
- ESLint

## Features

- Login screen and protected routes
- Dashboard with appointment and activity summaries
- Patient search, filtering, pagination, details, and patient forms
- Appointment calendar with day, week, month, and list views
- Invoice and payment workflows
- Patient, appointment, revenue, and billing reports with CSV export
- Practice, profile, appointment, notification, and security settings
- Local mock adapters for appointments, billing, notifications, reports, and settings

## Project structure

```text
public/                         Static assets
src/
  assets/                       Images and bundled assets
  components/                   Shared UI, patient services, and fixtures
    data/                       Synthetic dashboard fixtures
    services/                   Patient and authentication services
  pages/                        Application pages and page components
  services/                     API services, configuration, and mock adapters
    mockAdapters/               Synthetic demo data and local mock services
  styles/                       Shared application styles
  utils/                        Utilities such as CSV export
  App.jsx                       Routes and application shell
  main.jsx                      React entry point
API_CONTRACT.md                 Backend API contract and examples
package.json                    Dependencies and npm scripts
vite.config.js                  Vite configuration
```

## Setup

Requirements: Node.js and npm.

```bash
git clone <repository-url>
cd bkart
npm install
```

Copy `.env.example` to `.env` if you want to change the mock-mode setting, then start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite. Available scripts:

```bash
npm run dev      # Start the development server
npm run build    # Build the production bundle in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Mock mode and backend

The committed `.env.example` sets `VITE_USE_MOCK=true`. In this mode, appointment, billing, notification, report, and settings modules use local mock adapters. Mock records may be stored in browser storage by the adapters.

To use those modules with the `bkart-node` backend, set the local `.env` value to `VITE_USE_MOCK=false`, start the backend, and make its API available at `http://localhost:5000/api`. The frontend currently hardcodes that base URL in `src/components/services/axiosClient.js`; update its `baseURL` there if your backend listens elsewhere. The backend must implement the routes and payloads described in [API_CONTRACT.md](API_CONTRACT.md).

Patient and authentication services attempt HTTP requests independently of `VITE_USE_MOCK`; authentication has a synthetic development fallback when the backend cannot be reached. This frontend does not provide production authentication or a real backend.

## Screenshots

Add current screenshots here when available:

| Dashboard | Patients |
| --- | --- |
| `![Dashboard screenshot](docs/screenshots/dashboard.png)` | `![Patients screenshot](docs/screenshots/patients.png)` |

| Calendar | Billing |
| --- | --- |
| `![Calendar screenshot](docs/screenshots/calendar.png)` | `![Billing screenshot](docs/screenshots/billing.png)` |

## Synthetic data

All patient, provider, contact, billing, and activity examples included in the mock fixtures and API contract are fictional placeholders. Do not use them as real records.
# BKart dashboard

The protected `/dashboard` page provides practice KPIs, today's schedule, revenue and billing charts, appointment status, recent patients, upcoming appointments, alerts, and recent activity. Use the provider and date range filters to refine the view. Quick actions open the existing calendar, patient registration, and billing pages. `/dashboard-legacy` keeps the previous dashboard available for reference and is intentionally omitted from navigation.

The page requests `GET /api/dashboard/summary` from the Node backend. Set `VITE_USE_MOCK=true` to use the included fictional dashboard adapter; set it to `false` to use the authenticated backend endpoint. No additional frontend dependencies are needed.

## Calendar API mode

The Calendar loads the currently visible local date range from `GET /api/appointments/calendar` and refreshes when the date, view, search, provider, status, or appointment type changes. `GET /api/providers` supplies one shared provider list for the filter and booking form. Both endpoints require the existing JWT bearer token.

When `VITE_USE_MOCK=true`, appointments use fictional browser-stored data and providers use a fictional mock list. When `VITE_USE_MOCK=false`, the Calendar uses only the backend API; if it cannot connect, it displays an API-unreachable error and does not read or write mock appointments. Backend validation and conflict messages are shown in the booking form and action notifications.

## Patients and Providers

The new patient workspace is at `/patients`, with add, profile, and edit routes at `/patients/new`, `/patients/:id`, and `/patients/:id/edit`. The former patient list is preserved at `/patients-legacy`; its original singular `/patient/add` and `/patient/details/:id` routes remain in use by the legacy components. The sidebar links to the new patient and provider pages. The static `/employee` page remains unchanged.

The new patient and provider services use fictional adapters only when `VITE_USE_MOCK=true`. With mock mode disabled, API failures are shown as errors and never fall back to local records. Appointment booking and the calendar patient filter use the searchable patient selector; the booking form and provider filter share active providers from `GET /api/providers`.
