import { useState, useEffect } from "react";
import AppointmentCard from "../components/AppointmentCard";
import DashboardCard from "./DashboardCard";
import { getAppointments } from "../components/services/appointmentService";
import { getActivities } from "../components/services/ActivityService";
import ActivityCard from "./ActivityCard";

const Dashboard = () => {
  const [appt, setAppt] = useState(null);
  const [activities, setActivities] = useState(null);

  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const storedUsername = localStorage.getItem("username");
  const userName = storedUser?.name || storedUsername || "Fictional Person 01";

  const getAppointmentData = async () => {
    try {
      const res = await getAppointments();
      setAppt(res);
    } catch (err) {
      console.warn("Could not fetch appointments:", err);
    }
  };

  const getActivityData = async () => {
    try {
      const res = await getActivities();
      setActivities(res);
    } catch (err) {
      console.warn("Could not fetch activities:", err);
    }
  };

  useEffect(() => {
    getAppointmentData();
    getActivityData();
  }, []);

  return (
    <div className="ehr-container">
      <div className="ehr-page-header">
        <div>
          <h2 className="ehr-page-title">Welcome Back, {userName} 👋</h2>
          <p className="ehr-page-subtitle">
            Here is your daily clinical operations and practice performance overview
          </p>
        </div>

        <div className="time_date" style={{ margin: 0 }}>
          <p>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </p>
        </div>
      </div>

      <div className="card1" style={{ marginBottom: "24px" }}>
        <DashboardCard />
      </div>

      <div className="card2" style={{ marginBottom: "24px" }}>
        <AppointmentCard apptData={appt} />
      </div>

      <div className="card3">
        <ActivityCard activities={activities} />
      </div>
    </div>
  );
};

export default Dashboard;
