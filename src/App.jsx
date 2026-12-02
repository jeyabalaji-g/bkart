import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./pages/Login";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import AddPatient from "./pages/AddPatient";
import PatientDetail from "./pages/PatientDetail";
import Dashboard from "./pages/Dashboard";
import DashboardLegacy from "./pages/DashboardLegacy";
import Calendar from "./pages/Calendar";
import Billing from "./pages/Billing";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Employee from "./pages/Employee";
import PatientsLegacy from "./pages/PatientsLegacy";
import PatientsPage from "./pages/Patients";
import PatientFormPage from "./pages/Patients/PatientFormPage";
import PatientProfilePage from "./pages/Patients/PatientProfilePage";
import Providers from "./pages/Providers/Providers";

import "./styles/ehr-theme.css";
import "./styles/navigation.css";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected EHR Routes */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard-legacy" element={<DashboardLegacy />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/patients/new" element={<PatientFormPage />} />
            <Route path="/patients/:id/edit" element={<PatientFormPage />} />
            <Route path="/patients/:id" element={<PatientProfilePage />} />
            <Route path="/patients-legacy" element={<PatientsLegacy />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/patient" element={<Navigate to="/patients" replace />} />
            <Route path="/patient/add" element={<AddPatient />} />
            <Route path="/patient/add/:id" element={<AddPatient />} />
            <Route path="/patient/details/:id" element={<PatientDetail />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />

            {/* Preserved legacy routes */}
            <Route path="/home" element={<Home />} />
            <Route path="/employee" element={<Employee />} />
          </Route>

          {/* Default and Catch-all Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
        hideProgressBar={false}
      />
    </>
  );
}

export default App;
