import { Link } from "react-router-dom";

export const Panel = ({ title, action, children, className = "" }) => (
  <section className={`dash-panel ${className}`} aria-label={title}>
    <header className="dash-panel-header"><h2>{title}</h2>{action}</header>
    {children}
  </section>
);

export const MetricCard = ({ label, value, trend, icon, format = (item) => item, lowerIsBetter = false }) => (
  <article className="dash-metric">
    <div className="dash-metric-top"><span>{label}</span><span className="dash-metric-icon" aria-hidden="true">{icon}</span></div>
    <strong>{format(value)}</strong>
    <span className={`dash-trend ${trend?.direction ? ((trend.direction === "down") === lowerIsBetter ? "up" : "down") : "flat"}`} aria-label={`${trend?.direction || "no"} ${trend?.changePct ?? 0} percent compared with previous period`}>
      {trend?.direction === "up" ? "↑" : trend?.direction === "down" ? "↓" : "→"} {trend?.changePct ?? 0}% <span>vs previous period</span>
    </span>
  </article>
);

export const StatusBadge = ({ status }) => (
  <span className={`dash-status dash-status-${String(status).toLowerCase().replace(/[^a-z]+/g, "-")}`}>{status}</span>
);

export const PatientLink = ({ id, children }) => <Link to={`/patient/details/${id}`}>{children}</Link>;

export const EmptyMessage = ({ children = "No records to show." }) => <p className="dash-empty">{children}</p>;

export const LoadingPanel = () => <div className="dash-state" role="status" aria-live="polite">Loading dashboard overview…</div>;

export const ErrorPanel = ({ onRetry }) => (
  <div className="dash-state dash-error" role="alert">
    <p>We couldn’t load the dashboard. Check your connection and try again.</p>
    <button type="button" onClick={onRetry}>Try again</button>
  </div>
);
