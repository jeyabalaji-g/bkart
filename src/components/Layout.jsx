import { Outlet } from "react-router-dom";
import TopNav from "./TopNav";
import SideNav from "./SideNav";
import "../styles/ehr-theme.css";
import "../styles/navigation.css";

const Layout = () => {
  return (
    <div className="ehr-layout-wrapper">
      <SideNav />
      <div className="ehr-main-area">
        <TopNav />
        <main className="ehr-content-viewport">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
