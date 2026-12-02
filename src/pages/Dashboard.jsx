import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaCalendarPlus, FaFileInvoiceDollar, FaUserPlus, FaCalendarCheck, FaUsers, FaChartLine, FaWallet, FaBell, FaUserClock } from "react-icons/fa";
import dashboardService from "../services/dashboardService";
import LineChart from "../components/charts/LineChart";
import DonutChart from "../components/charts/DonutChart";
import { EmptyMessage, ErrorPanel, LoadingPanel, MetricCard, Panel, PatientLink, StatusBadge } from "../components/dashboard/DashboardWidgets";
import "./Dashboard.css";

const currency = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(value || 0));
const shortDate = (value) => value ? new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "—";
const friendlyDate = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
const chartColors = ["#07858a", "#4c78a8", "#f0ad4e", "#8b78b7", "#51a886", "#da756a", "#9aa6b2"];

function RevenueChart({ data }) {
  const values = data.map((item) => ({ label: new Date(`${item.month}T12:00:00`).toLocaleDateString("en-US", { month: "short" }), value: item.value }));
  return <div className="dash-chart" role="img" aria-label="Revenue trend for the last six months"><LineChart data={values} height={235} lineColor="#07858a" unit="$" /></div>;
}

function SummaryDonut({ data, title, colors }) {
  const rows = data.map((item, index) => ({ ...item, color: colors[index % colors.length] }));
  return <div role="img" aria-label={`${title}: ${rows.map((item) => `${item.label} ${item.value}`).join(", ")}`}><DonutChart data={rows} size={170} centerTitle={title} /></div>;
}

const Dashboard = () => {
  const [range, setRange] = useState("today");
  const [provider, setProvider] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const storedUser = useMemo(() => JSON.parse(localStorage.getItem("user") || "null"), []);
  const userName = storedUser?.name?.split(" ")[0] || localStorage.getItem("username")?.split(" ")[0] || "there";

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const result = await dashboardService.getSummary({ range, provider });
      setSummary(result);
    } catch (requestError) {
      console.error("Dashboard summary request failed", requestError);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [range, provider]);

  useEffect(() => { loadSummary(); }, [loadSummary]);

  if (loading && !summary) return <div className="dashboard-page"><LoadingPanel /></div>;
  if (error && !summary) return <div className="dashboard-page"><ErrorPanel onRetry={loadSummary} /></div>;

  const kpis = summary?.kpis || {};
  return (
    <div className="dashboard-page">
      <div className="dash-heading">
        <div><h1>Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, {userName}</h1><p>Your practice at a glance</p><div className="dash-date">{friendlyDate}</div></div>
        <div className="dash-filters">
          <label>Provider<select aria-label="Filter dashboard by provider" value={provider} onChange={(event) => setProvider(event.target.value)}><option value="">All providers</option><option>Dr. Maya Chen</option><option>Dr. Elias Rowan</option><option>Dr. Nia Patel</option></select></label>
          <label>Date range<select aria-label="Dashboard date range" value={range} onChange={(event) => setRange(event.target.value)}><option value="today">Today</option><option value="7days">7 days</option><option value="30days">30 days</option></select></label>
        </div>
      </div>
      <nav className="dash-actions" aria-label="Quick actions">
        <Link className="dash-action primary" to="/calendar"><FaCalendarPlus aria-hidden="true" /> New appointment</Link>
        <Link className="dash-action" to="/patients/new"><FaUserPlus aria-hidden="true" /> Add patient</Link>
        <Link className="dash-action" to="/billing"><FaFileInvoiceDollar aria-hidden="true" /> Create invoice</Link>
      </nav>

      {error && <div role="status" className="dash-muted">Showing the last loaded dashboard data. Refresh failed. <button type="button" onClick={loadSummary}>Try again</button></div>}
      <>
        <section className="dash-metrics" aria-label="Practice key performance indicators">
          <MetricCard label="Appointments today" value={kpis.appointmentsToday?.value} trend={kpis.appointmentsToday} icon={<FaCalendarCheck />} />
          <MetricCard label="New patients this month" value={kpis.newPatientsMonth?.value} trend={kpis.newPatientsMonth} icon={<FaUsers />} />
          <MetricCard label="Revenue this month" value={kpis.revenueMonth?.value} trend={kpis.revenueMonth} icon={<FaChartLine />} format={currency} />
          <MetricCard label="Outstanding balance" value={kpis.outstandingBalance?.value} trend={kpis.outstandingBalance} icon={<FaWallet />} format={currency} lowerIsBetter />
          <MetricCard label="No-show rate" value={`${kpis.noShowRate?.value || 0}%`} trend={kpis.noShowRate} icon={<FaUserClock />} lowerIsBetter />
        </section>

        <div className="dash-grid">
          <Panel title="Today's schedule" action={<Link to="/calendar">Open calendar →</Link>}>
            {summary.todaySchedule.length ? <div className="dash-table-wrap"><table className="dash-table"><thead><tr><th scope="col">Time</th><th scope="col">Patient</th><th scope="col">Visit</th><th scope="col">Provider</th><th scope="col">Status</th></tr></thead><tbody>{summary.todaySchedule.map((item) => <tr key={item.id}><td className="dash-time">{item.time}</td><td><PatientLink id={item.patientId}>{item.patientName}</PatientLink></td><td>{item.type}</td><td>{item.provider}</td><td><StatusBadge status={item.status} /></td></tr>)}</tbody></table></div> : <EmptyMessage>No appointments scheduled for today.</EmptyMessage>}
          </Panel>
          <Panel title="Revenue trend" action={<Link to="/reports">View reports →</Link>}><RevenueChart data={summary.revenueTrend} /></Panel>
        </div>

        <div className="dash-grid equal">
          <Panel title="Billing summary"><SummaryDonut data={summary.billingSummary} title="Invoices" colors={["#22966b", "#f0ad4e", "#da756a"]} /></Panel>
          <Panel title="Appointment status"><SummaryDonut data={summary.appointmentStatus} title="Visits" colors={chartColors} /></Panel>
        </div>

        <div className="dash-grid">
          <Panel title="Recent patients" action={<Link to="/patients">View patients →</Link>}>
            {summary.recentPatients.length ? <div className="dash-table-wrap"><table className="dash-table"><thead><tr><th scope="col">Patient</th><th scope="col">Record ID</th><th scope="col">Added</th></tr></thead><tbody>{summary.recentPatients.map((patient) => <tr key={patient.id}><td><PatientLink id={patient.id}>{patient.name}</PatientLink></td><td>BK-{String(patient.id).padStart(4, "0")}</td><td>{shortDate(patient.createdAt)}</td></tr>)}</tbody></table></div> : <EmptyMessage>No patients have been added recently.</EmptyMessage>}
          </Panel>
          <Panel title="Upcoming appointments" action={<Link to="/calendar">View calendar →</Link>}>
            {summary.upcomingAppointments.length ? <div className="dash-table-wrap"><table className="dash-table"><thead><tr><th scope="col">Date & time</th><th scope="col">Patient</th><th scope="col">Provider</th><th scope="col">Status</th></tr></thead><tbody>{summary.upcomingAppointments.map((item) => <tr key={item.id}><td>{shortDate(item.date)} · {item.time}</td><td><PatientLink id={item.patientId}>{item.patientName}</PatientLink></td><td>{item.provider}</td><td><StatusBadge status={item.status} /></td></tr>)}</tbody></table></div> : <EmptyMessage>No upcoming appointments.</EmptyMessage>}
          </Panel>
        </div>

        <div className="dash-grid equal">
          <Panel title="Alerts and tasks" action={<FaBell aria-hidden="true" className="dash-muted" />}>
            {summary.alerts.length ? <div className="dash-alerts">{summary.alerts.map((alert) => <div key={alert.id} className={`dash-alert ${alert.severity}`}><span>{alert.label}</span><strong>{alert.count}</strong></div>)}</div> : <EmptyMessage>No open alerts.</EmptyMessage>}
          </Panel>
          <Panel title="Recent activity"><div className="dash-activity">{summary.recentActivity.length ? summary.recentActivity.map((activity) => <div className="dash-activity-item" key={activity.id}><i className="dash-activity-dot" aria-hidden="true" /><div><strong>{activity.action}</strong><span>{activity.details || `${activity.entityType || "Record"} ${activity.entityId || ""}`} · {activity.createdAt ? new Date(activity.createdAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "Recently"}</span></div></div>) : <EmptyMessage>No recent activity.</EmptyMessage>}</div></Panel>
        </div>
      </>
    </div>
  );
};

export default Dashboard;
