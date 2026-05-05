import React from "react";
import Sidebar from "../components/Sidebar";
import "./PhysioDashboard.css";

const PhysioDashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <h1>Welcome to PhysioCare Dashboard</h1>
        <div className="dashboard-stats">
          <div className="stat-box">
            <h2>Patients</h2>
            <p>120</p>
          </div>
          <div className="stat-box">
            <h2>Appointments</h2>
            <p>35</p>
          </div>
          <div className="stat-box">
            <h2>Staff</h2>
            <p>10</p>
          </div>
        </div>

        <div className="upcoming-appointments">
          <h2>Upcoming Appointments</h2>
          <ul>
            <li>John Doe - 10:00 AM</li>
            <li>Jane Smith - 11:30 AM</li>
            <li>Michael Brown - 1:00 PM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PhysioDashboard;
