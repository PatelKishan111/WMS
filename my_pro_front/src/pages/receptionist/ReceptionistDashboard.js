// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import "../../styles/ReceptionistDashboard.css"; // reuse admin styles
// import axios from "axios";

// const ReceptionistDashboard = () => {
//   const [stats, setStats] = useState({
//     todaysAppointments: 0,
//     checkedInPatients: 0,
//   });

//   const [upcomingAppointments, setUpcomingAppointments] = useState([]);

//   useEffect(() => {
//     const fetchReceptionistStats = async () => {
//       try {
//         const [appointmentsRes, checkedInRes, upcomingRes] = await Promise.all([
//           axios.get("http://localhost:8080/api/appointments/today/count"),
//           axios.get("http://localhost:8080/api/checkins/today/count"),
//           axios.get("http://localhost:8080/api/appointments/upcoming"),
//         ]);

//         setStats({
//           todaysAppointments: appointmentsRes.data,
//           checkedInPatients: checkedInRes.data,
//         });

//         setUpcomingAppointments(upcomingRes.data);
//       } catch (error) {
//         console.error("Error fetching receptionist stats:", error);
//       }
//     };

//     fetchReceptionistStats();
//   }, []);

//   return (
//     <div className="admin-dashboard-page">
//       <Sidebar role="receptionist" />

//       <div className="admin-dashboard-content">
//         <h1 className="dashboard-heading">Welcome to Receptionist Dashboard</h1>

//         {/* Stat Cards */}
//         <div className="dashboard-stats">
//           <div className="stat-card appointments">
//             <h2>Today's Appointments</h2>
//             <p>{stats.todaysAppointments}</p>
//           </div>
//           <div className="stat-card checkedin">
//             <h2>Checked-in Patients</h2>
//             <p>{stats.checkedInPatients}</p>
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <div className="quick-actions-section">
//           <h2>Quick Actions</h2>
//           <ul className="quick-actions">
//             <li>🗕️ Schedule Appointments</li>
//             <li>📁 Manage Patient Records</li>
//             <li>✅ Check-in / Check-out Patients</li>
//           </ul>
//         </div>

//         {/* Upcoming Appointments */}
//         <div className="upcoming-appointments-section">
//           <h2>Upcoming Appointments</h2>
//           <ul className="upcoming-list">
//             {upcomingAppointments.length > 0 ? (
//               upcomingAppointments.map((appt, index) => (
//                 <li key={index}>
//                   {appt.patientName} - {appt.time}
//                 </li>
//               ))
//             ) : (
//               <li>No upcoming appointments</li>
//             )}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReceptionistDashboard;















import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import "../../styles/ReceptionistDashboard.css"; // reuse admin styles
import axiosInstance from "../../api/axiosInstance"; // ✅ Use axiosInstance

const ReceptionistDashboard = () => {
  const [stats, setStats] = useState({
    todaysAppointments: 0,
    checkedInPatients: 0,
  });


  useEffect(() => {
    const fetchReceptionistStats = async () => {
      try {
        const [appointmentsRes, checkedInRes] = await Promise.all([
          axiosInstance.get("/appointments/today/count"),
          axiosInstance.get("/check-in/today/count"),
        ]);

        console.log(axiosInstance.get("/appointments/today/count"))

        setStats({
          todaysAppointments: appointmentsRes.data,
          checkedInPatients: checkedInRes.data,
        });

      } catch (error) {
        console.error("Error fetching receptionist stats:", error);
      }
    };

    fetchReceptionistStats();
  }, []);

  return (
    <div className="admin-dashboard-page">
      <Sidebar role="receptionist" />

      <div className="admin-dashboard-content">
        <h1 className="dashboard-heading">Welcome to Receptionist Dashboard</h1>

        {/* Stat Cards */}
        <div className="dashboard-stats">
          <div className="stat-card appointments">
            <h2>Today's Appointments</h2>
            <p>{stats.todaysAppointments}</p>
          </div>
          <div className="stat-card checkedin">
            <h2>Checked-in Patients</h2>
            <p>{stats.checkedInPatients}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;