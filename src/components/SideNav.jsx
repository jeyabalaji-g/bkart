import { NavLink } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUserInjured,
  FaFileInvoiceDollar,
  FaChartBar,
  FaCog,
  FaClinicMedical,
  FaUserMd
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";

const SideNav = () => {
  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <MdDashboard />
    },
    {
      name: "Calendar",
      path: "/calendar",
      icon: <FaCalendarAlt />
    },
    {
      name: "Patients",
      path: "/patients",
      icon: <FaUserInjured />
    },
    { name: "Providers", path: "/providers", icon: <FaUserMd /> },
    {
      name: "Billing",
      path: "/billing",
      icon: <FaFileInvoiceDollar />
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FaChartBar />
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />
    }
  ];

  return (
    <aside className="ehr-sidenav">
      {/* Brand Header */}
      <div className="ehr-brand">
        <div className="ehr-brand-icon">
          <FaClinicMedical />
        </div>
        <div className="ehr-brand-text">
          <h2>BKart EHR</h2>
          <span>BKart System</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="ehr-nav-menu">
        <div className="ehr-nav-section-title">Clinical Management</div>

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "ehr-nav-item active" : "ehr-nav-item"
            }
          >
            <span className="ehr-nav-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* Footer practice badge */}
      <div className="ehr-nav-footer">
        <div className="ehr-nav-clinic-badge">
          <strong>Clinic Branch:</strong> BKart Demo Branch
        </div>
      </div>
    </aside>
  );
};

export default SideNav;
