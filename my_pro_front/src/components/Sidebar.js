// import React from "react";
// import { Link } from "react-router-dom";
// import "../styles/Sidebar.css";

// const Sidebar = ({ role }) => {
//   const menuItems = {
//     admin: [
//       { path: "/admin/dashboard", label: "Dashboard" },
//       { path: "/admin/AdminManageReceptionist", label: "Manage Receptionists" },
//       { path: "/admin/AdminManageTherapist", label: "Manage Therapists" },
//       { path: "/admin/reports", label: "Reports" },
//     ],
//     receptionist: [
//       { path: "/reception/dashboard", label: "Dashboard" },
//       { path: "/receptionist/appointments/schedule", label: "Schedule Appointments" },
//       { path: "/reception/ReceptionistManagePatients", label: "Manage Patients" },
//       { path: "/receptionist/patients/checkinout", label: "Check-in/Check-out" },
//     ],
//     employee: [
//       { path: "/employee/dashboard", label: "Dashboard" },
//       { path: "/employee/appointments", label: "View Appointments" },
//       { path: "/employee/sessions", label: "Update Sessions" },
//     ],
//   };

//   return (
//     <>
//       {/* Top Header */}
//       <div className="top-header">
//         <div className="header-content">
//           <span className="project-title">WEB MEDICAL SOLUTION</span>
//           <img src="/images/logo.jpeg" alt="Logo" className="logo" />
//         </div>
//       </div>

//       {/* Sidebar */}
//       <div className="sidebar">
//         <ul>
//           {menuItems[role]?.map((item) => (
//             <li key={item.path}>
//               <Link to={item.path}>{item.label}</Link>
//             </li>
//           ))}
//         </ul>
//         <div className="logout-container">
//           <Link to="/auth/logout" className="logout-button">Logout</Link>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sidebar;


import React from "react";
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

const Sidebar = ({ role }) => {
  const menuItems = {
    admin: [
      { path: "/admin/dashboard", label: "Dashboard" },
      { path: "/admin/AdminManageReceptionist", label: "Manage Receptionists" },
      { path: "/admin/AdminManageTherapist", label: "Manage Therapists" },
    ],
    receptionist: [
      { path: "/reception/dashboard", label: "Dashboard" },
      { path: "/receptionist/appointments/schedule", label: "Schedule Appointments" },
      { path: "/reception/ReceptionistManagePatient", label: "Manage Patients" },
      { path: "/receptionist/patients/checkinout", label: "Check-in/Check-out" },
    ],
    Therapist: [
      { path: "/therapist/dashboard", label: "Dashboard" },
      { path: "/Therapist/appointments", label: "View Appointments" },
      { path: "/Therapist/sessions", label: "Update Sessions" },
    ],
  };

  return (
    <>
      {/* Top Header */}
      <div className="top-header">
        <div className="header-content">
          <span className="project-title">WEB MEDICAL SOLUTION</span>
          <img src="/images/logo.jpeg" alt="Logo" className="logo" />
        </div>
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          {menuItems[role]?.map((item) => (
            <li key={item.path}>
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <div className="logout-container">
          <Link to="/auth/logout" className="logout-button">
            Logout
          </Link>
        </div>
      </div>
    </>
  );
};

export default Sidebar;