import { useState, useEffect, useCallback } from "react";
import {
  FaChartBar,
  FaFileDownload,
  FaPrint,
  FaUserInjured,
  FaCalendarCheck,
  FaDollarSign,
  FaUserPlus,
  FaBan,
  FaCalendarAlt,
  FaFilter
} from "react-icons/fa";
import { toast } from "react-toastify";
import reportService from "../services/reportService";
import BarChart from "../components/charts/BarChart";
import LineChart from "../components/charts/LineChart";
import DonutChart from "../components/charts/DonutChart";
import { exportToCSV } from "../utils/csvExport";

const REPORT_TABS = [
  { id: "patients", label: "Patient Registration Report" },
  { id: "appointments", label: "Appointment Report" },
  { id: "status", label: "Appointment Status Report" },
  { id: "revenue", label: "Revenue Report" },
  { id: "billing", label: "Billing Report" },
  { id: "outstanding", label: "Outstanding Payments Report" }
];

const DATE_RANGES = [
  "This Month",
  "Last 30 Days",
  "This Quarter",
  "This Year",
  "All Time"
];

const Reports = () => {
  const [activeTab, setActiveTab] = useState("patients");
  const [dateRange, setDateRange] = useState("This Month");
  const [providerFilter, setProviderFilter] = useState("All");

  const [overview, setOverview] = useState({
    totalPatients: 0,
    newPatients: 0,
    totalAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0,
    totalRevenue: 0
  });

  const [patientReportData, setPatientReportData] = useState(null);
  const [appointmentReportData, setAppointmentReportData] = useState(null);
  const [statusReportData, setStatusReportData] = useState(null);
  const [revenueReportData, setRevenueReportData] = useState(null);
  const [billingReportData, setBillingReportData] = useState(null);
  const [outstandingReportData, setOutstandingReportData] = useState(null);

  const [loading, setLoading] = useState(true);

  // Load report data
  const loadReports = useCallback(async () => {
    setLoading(true);
    try {
      const [
        overviewRes,
        patientsRes,
        apptRes,
        statusRes,
        revRes,
        billRes,
        outRes
      ] = await Promise.all([
        reportService.getOverview(),
        reportService.getPatientRegistrationReport(),
        reportService.getAppointmentReport({ provider: providerFilter }),
        reportService.getAppointmentStatusReport(),
        reportService.getRevenueReport(),
        reportService.getBillingReport(),
        reportService.getOutstandingPaymentsReport()
      ]);

      setOverview(overviewRes.data || {});
      setPatientReportData(patientsRes.data || null);
      setAppointmentReportData(apptRes.data || null);
      setStatusReportData(statusRes.data || null);
      setRevenueReportData(revRes.data || null);
      setBillingReportData(billRes.data || null);
      setOutstandingReportData(outRes.data || null);
    } catch (err) {
      console.error("Failed to load reports:", err);
      toast.error("Failed to compile EHR reports");
    } finally {
      setLoading(false);
    }
  }, [providerFilter]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  // CSV Export
  const handleExportCSV = () => {
    switch (activeTab) {
      case "patients": {
        const rows = (patientReportData?.registrationTrend || []).map((r) => ({
          Period: r.label,
          Registrations: r.value
        }));
        exportToCSV("Patient_Registration_Report", [{ key: "Period", label: "Month / Period" }, { key: "Registrations", label: "New Patients Registered" }], rows);
        break;
      }
      case "appointments": {
        const rows = appointmentReportData?.byProvider || [];
        exportToCSV("Appointments_By_Provider_Report", [
          { key: "provider", label: "Provider Name" },
          { key: "department", label: "Specialty" },
          { key: "total", label: "Total Booked" },
          { key: "completed", label: "Completed" },
          { key: "cancelled", label: "Cancelled" }
        ], rows);
        break;
      }
      case "status": {
        const rows = statusReportData?.statuses || [];
        exportToCSV("Appointment_Status_Distribution_Report", [
          { key: "label", label: "Status" },
          { key: "value", label: "Count" },
          { key: "percentage", label: "Percentage (%)" }
        ], rows);
        break;
      }
      case "revenue": {
        const rows = revenueReportData?.monthlyRevenue || [];
        exportToCSV("Monthly_Revenue_Report", [
          { key: "label", label: "Month" },
          { key: "billed", label: "Total Billed ($)" },
          { key: "collected", label: "Total Collected ($)" }
        ], rows);
        break;
      }
      case "billing": {
        const rows = billingReportData?.statusBreakdown || [];
        exportToCSV("Billing_Status_Breakdown", [
          { key: "label", label: "Invoice Status" },
          { key: "value", label: "Invoice Count" }
        ], rows);
        break;
      }
      case "outstanding": {
        const rows = outstandingReportData?.overdueList || [];
        exportToCSV("Outstanding_Aging_Overdue_Report", [
          { key: "invoiceId", label: "Invoice #" },
          { key: "patientName", label: "Patient Name" },
          { key: "daysOverdue", label: "Days Overdue" },
          { key: "amount", label: "Outstanding Balance ($)" },
          { key: "phone", label: "Contact Phone" }
        ], rows);
        break;
      }
      default:
        break;
    }
    toast.success("CSV report exported successfully");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="ehr-container">
      {/* Header */}
      <div className="ehr-page-header">
        <div>
          <h1 className="ehr-page-title">
            <FaChartBar style={{ color: "#0061F2" }} /> Clinical & Financial Reports
          </h1>
          <p className="ehr-page-subtitle">
            Enterprise EHR analytics, patient registration trends, appointment metrics, and revenue distribution
          </p>
        </div>

        {/* Global Export & Print Buttons */}
        <div style={{ display: "flex", gap: "10px" }} className="no-print">
          <button
            type="button"
            className="ehr-btn ehr-btn-secondary"
            onClick={handlePrint}
          >
            <FaPrint /> Print Report
          </button>
          <button
            type="button"
            className="ehr-btn ehr-btn-primary"
            onClick={handleExportCSV}
          >
            <FaFileDownload /> Export CSV
          </button>
        </div>
      </div>

      {/* 6 Executive Summary Metric Cards */}
      <div className="ehr-stat-grid">
        {/* Total Patients */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Total Patients</span>
            <span className="ehr-stat-value">{overview.totalPatients}</span>
            <span className="ehr-stat-subtext">Registered medical records</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-primary">
            <FaUserInjured />
          </div>
        </div>

        {/* New Patients */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">New Patients</span>
            <span className="ehr-stat-value" style={{ color: "#0061F2" }}>
              +{overview.newPatients}
            </span>
            <span className="ehr-stat-subtext">Registered this month</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-purple">
            <FaUserPlus />
          </div>
        </div>

        {/* Total Appointments */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Total Appointments</span>
            <span className="ehr-stat-value">{overview.totalAppointments}</span>
            <span className="ehr-stat-subtext">Clinical consultations booked</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-primary">
            <FaCalendarAlt />
          </div>
        </div>

        {/* Completed Appointments */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Completed</span>
            <span className="ehr-stat-value" style={{ color: "#10B981" }}>
              {overview.completedAppointments}
            </span>
            <span className="ehr-stat-subtext">Successfully seen & treated</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-success">
            <FaCalendarCheck />
          </div>
        </div>

        {/* Cancelled Appointments */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Cancelled</span>
            <span className="ehr-stat-value" style={{ color: "#EF4444" }}>
              {overview.cancelledAppointments}
            </span>
            <span className="ehr-stat-subtext">Cancelled or rescheduled</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-danger">
            <FaBan />
          </div>
        </div>

        {/* Total Revenue */}
        <div className="ehr-stat-card">
          <div className="ehr-stat-info">
            <span className="ehr-stat-label">Total Revenue</span>
            <span className="ehr-stat-value" style={{ color: "#10B981" }}>
              ${overview.totalRevenue?.toLocaleString()}
            </span>
            <span className="ehr-stat-subtext">Collected ({overview.collectionRate || 100}% rate)</span>
          </div>
          <div className="ehr-stat-icon-wrapper ehr-icon-success">
            <FaDollarSign />
          </div>
        </div>
      </div>

      {/* Report Controls & Filters Bar */}
      <div className="calendar-controls-bar no-print" style={{ marginBottom: "20px" }}>
        {/* Report Tab Selector */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {REPORT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`ehr-btn ehr-btn-sm ${activeTab === tab.id ? "ehr-btn-primary" : "ehr-btn-secondary"}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Date Range & Provider Filters */}
        <div className="ehr-filter-group">
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#64748B" }}>
            <FaFilter /> Date Range:
          </div>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="ehr-select"
          >
            {DATE_RANGES.map((dr) => (
              <option key={dr} value={dr}>{dr}</option>
            ))}
          </select>

          {activeTab === "appointments" && (
            <select
              value={providerFilter}
              onChange={(e) => setProviderFilter(e.target.value)}
              className="ehr-select"
            >
              <option value="All">All Providers</option>
              <option value="Dr. Morgan Example">Dr. Morgan Example</option>
              <option value="Dr. Jordan Sample">Dr. Jordan Sample</option>
              <option value="Dr. Casey Demo">Dr. Casey Demo</option>
              <option value="Dr. Riley Fiction">Dr. Riley Fiction</option>
              <option value="Dr. Avery Placeholder">Dr. Avery Placeholder</option>
            </select>
          )}
        </div>
      </div>

      {/* Main Report View Content */}
      {loading ? (
        <div className="ehr-loading-state">
          <div className="ehr-spinner" />
          <span>Generating analytical report...</span>
        </div>
      ) : (
        <div className="ehr-card">
          {/* Report 1: Patient Registration Report */}
          {activeTab === "patients" && patientReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Patient Registration & Demographics Analysis ({dateRange})
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "24px", marginBottom: "28px" }}>
                  {/* Monthly Registration Bar Chart */}
                  <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                      Monthly Patient Onboarding Trend
                    </h4>
                    <BarChart
                      data={patientReportData.registrationTrend}
                      height={240}
                      barColor="#0061F2"
                    />
                  </div>

                  {/* Gender Distribution Donut */}
                  <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                      Patient Gender Breakdown
                    </h4>
                    <DonutChart
                      data={patientReportData.genderDistribution}
                      size={200}
                      centerTitle="Patients"
                      centerValue={patientReportData.totalRegistered}
                    />
                  </div>
                </div>

                {/* Age Group Breakdown Table */}
                <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", color: "#1E293B" }}>
                  Patient Age Group Distribution:
                </h4>
                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Age Group Bracket</th>
                        <th style={{ textAlign: "center" }}>Registered Patients</th>
                        <th style={{ textAlign: "right" }}>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patientReportData.ageGroups.map((ag) => (
                        <tr key={ag.group}>
                          <td><strong>{ag.group}</strong></td>
                          <td style={{ textAlign: "center" }}>{ag.count}</td>
                          <td style={{ textAlign: "right", fontWeight: "600", color: "#0061F2" }}>
                            {patientReportData.totalRegistered > 0
                              ? `${((ag.count / patientReportData.totalRegistered) * 100).toFixed(1)}%`
                              : "0%"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Report 2: Appointment Report */}
          {activeTab === "appointments" && appointmentReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Appointments by Healthcare Provider & Department
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ marginBottom: "24px", background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                  <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                    Appointments by Department
                  </h4>
                  <BarChart
                    data={appointmentReportData.byDepartment}
                    height={220}
                    barColor="#0284C7"
                  />
                </div>

                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Provider Name</th>
                        <th>Medical Specialty</th>
                        <th style={{ textAlign: "center" }}>Total Appointments</th>
                        <th style={{ textAlign: "center" }}>Completed</th>
                        <th style={{ textAlign: "center" }}>Cancelled</th>
                        <th style={{ textAlign: "right" }}>Completion Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointmentReportData.byProvider.map((p) => {
                        const rate = p.total > 0 ? ((p.completed / p.total) * 100).toFixed(1) : "0";
                        return (
                          <tr key={p.provider}>
                            <td><strong>{p.provider}</strong></td>
                            <td>{p.department}</td>
                            <td style={{ textAlign: "center" }}>{p.total}</td>
                            <td style={{ textAlign: "center", color: "#10B981", fontWeight: "600" }}>{p.completed}</td>
                            <td style={{ textAlign: "center", color: "#EF4444" }}>{p.cancelled}</td>
                            <td style={{ textAlign: "right", fontWeight: "700", color: "#0061F2" }}>{rate}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Report 3: Appointment Status Report */}
          {activeTab === "status" && statusReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Appointment Lifecycle & Status Breakdown
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px", marginBottom: "24px" }}>
                  <div style={{ background: "#F8FAFC", padding: "20px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <DonutChart
                      data={statusReportData.statuses}
                      size={220}
                      centerTitle="Total Booked"
                      centerValue={statusReportData.totalAppointments}
                    />
                  </div>

                  <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", color: "#334155" }}>
                      Status Counts
                    </h4>
                    <BarChart
                      data={statusReportData.statuses}
                      height={200}
                    />
                  </div>
                </div>

                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Workflow Status</th>
                        <th style={{ textAlign: "center" }}>Total Encounters</th>
                        <th style={{ textAlign: "right" }}>Percentage of Schedule</th>
                      </tr>
                    </thead>
                    <tbody>
                      {statusReportData.statuses.map((s) => (
                        <tr key={s.status}>
                          <td>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: s.color }} />
                              <strong>{s.status}</strong>
                            </span>
                          </td>
                          <td style={{ textAlign: "center", fontWeight: "600" }}>{s.value}</td>
                          <td style={{ textAlign: "right", fontWeight: "600", color: "#64748B" }}>{s.percentage}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Report 4: Revenue Report */}
          {activeTab === "revenue" && revenueReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Revenue Trends: Billed vs Collected
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ marginBottom: "24px", background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                  <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                    Monthly Collections Trend ($)
                  </h4>
                  <LineChart
                    data={revenueReportData.monthlyRevenue.map((m) => ({ label: m.label, value: m.collected }))}
                    height={230}
                    lineColor="#10B981"
                    unit="$"
                  />
                </div>

                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Billing Cycle Month</th>
                        <th style={{ textAlign: "right" }}>Total Billed</th>
                        <th style={{ textAlign: "right" }}>Total Collected</th>
                        <th style={{ textAlign: "right" }}>Collection Ratio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {revenueReportData.monthlyRevenue.map((m) => {
                        const ratio = m.billed > 0 ? ((m.collected / m.billed) * 100).toFixed(1) : "100";
                        return (
                          <tr key={m.label}>
                            <td><strong>{m.label} 2026</strong></td>
                            <td style={{ textAlign: "right" }}>${m.billed.toLocaleString()}</td>
                            <td style={{ textAlign: "right", color: "#10B981", fontWeight: "600" }}>
                              ${m.collected.toLocaleString()}
                            </td>
                            <td style={{ textAlign: "right", fontWeight: "700", color: "#0061F2" }}>
                              {ratio}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Report 5: Billing Report */}
          {activeTab === "billing" && billingReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Billing Lifecycle & Claim Statuses
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px", marginBottom: "24px" }}>
                  <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                    <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                      Invoice Volume by Payment Status
                    </h4>
                    <BarChart
                      data={billingReportData.statusBreakdown}
                      height={200}
                    />
                  </div>

                  <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <div style={{ marginBottom: "16px" }}>
                      <span className="ehr-stat-label">Average Invoice Amount</span>
                      <div style={{ fontSize: "28px", fontWeight: "800", color: "#0061F2", marginTop: "4px" }}>
                        ${billingReportData.avgInvoiceAmount}
                      </div>
                    </div>
                    <div>
                      <span className="ehr-stat-label">Total Invoices Tracked</span>
                      <div style={{ fontSize: "24px", fontWeight: "700", color: "#1E293B", marginTop: "4px" }}>
                        {billingReportData.totalInvoices}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Status Category</th>
                        <th style={{ textAlign: "center" }}>Invoice Count</th>
                        <th style={{ textAlign: "right" }}>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {billingReportData.statusBreakdown.map((sb) => {
                        const pct = billingReportData.totalInvoices > 0
                          ? ((sb.value / billingReportData.totalInvoices) * 100).toFixed(1)
                          : "0";
                        return (
                          <tr key={sb.label}>
                            <td>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: sb.color }} />
                                <strong>{sb.label}</strong>
                              </span>
                            </td>
                            <td style={{ textAlign: "center", fontWeight: "600" }}>{sb.value}</td>
                            <td style={{ textAlign: "right", color: "#64748B" }}>{pct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Report 6: Outstanding Payments Report (Aging Receivables) */}
          {activeTab === "outstanding" && outstandingReportData && (
            <div>
              <div className="ehr-card-header">
                <h3 className="ehr-card-title">
                  Aging Accounts Receivable & Overdue Patient Accounts
                </h3>
              </div>
              <div className="ehr-card-body">
                <div style={{ marginBottom: "24px", background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                  <h4 style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#334155" }}>
                    Receivables Aging Buckets ($)
                  </h4>
                  <BarChart
                    data={outstandingReportData.agingBuckets}
                    height={200}
                    unit="$"
                  />
                </div>

                <h4 style={{ margin: "0 0 10px 0", fontSize: "14px", color: "#1E293B" }}>
                  Delinquent / Overdue Accounts Listing:
                </h4>
                <div className="ehr-table-container">
                  <table className="ehr-table">
                    <thead>
                      <tr>
                        <th>Invoice #</th>
                        <th>Patient Name</th>
                        <th>Patient ID</th>
                        <th style={{ textAlign: "center" }}>Days Overdue</th>
                        <th>Contact Phone</th>
                        <th style={{ textAlign: "right" }}>Outstanding Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outstandingReportData.overdueList.length === 0 ? (
                        <tr>
                          <td colSpan="6" style={{ textAlign: "center", padding: "20px", color: "#94A3B8" }}>
                            No accounts currently past due.
                          </td>
                        </tr>
                      ) : (
                        outstandingReportData.overdueList.map((item) => (
                          <tr key={item.invoiceId}>
                            <td><strong style={{ color: "#0061F2" }}>{item.invoiceId}</strong></td>
                            <td><strong>{item.patientName}</strong></td>
                            <td>{item.patientId}</td>
                            <td style={{ textAlign: "center" }}>
                              <span className="ehr-badge ehr-badge-overdue">
                                {item.daysOverdue} days
                              </span>
                            </td>
                            <td>{item.phone}</td>
                            <td style={{ textAlign: "right", fontWeight: "700", color: "#EF4444" }}>
                              ${Number(item.amount).toFixed(2)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Reports;
