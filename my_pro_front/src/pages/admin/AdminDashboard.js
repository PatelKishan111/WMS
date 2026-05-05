// // src/pages/admin/AdminDashboard.js
// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import axios from "axios";
// import styles from "../../styles/AdminDashboard.module.css";

// const AdminDashboard = () => {
//   const [stats, setStats] = useState({
//     receptionists: 0,
//     therapists: 0,
//     patients: 0,
//   });

//   useEffect(() => {
//     const fetchCounts = async () => {
//       try {
//         const [receptionistRes, therapistRes, patientRes] = await Promise.all([
//           axios.get("http://localhost:8080/api/receptionists/count"),
//           axios.get("http://localhost:8080/api/therapists/count"),
//           axios.get("http://localhost:8080/api/patients/count"),
//         ]);

//         setStats({
//           receptionists: receptionistRes.data,
//           therapists: therapistRes.data,
//           patients: patientRes.data,
//         });
//       } catch (error) {
//         console.error("Error fetching stats:", error);
//       }
//     };

//     fetchCounts();
//   }, []);

//   return (
//     <div className={styles.adminDashboardPage}>
//       <Sidebar role="admin" />

//       <div className={styles.adminDashboardContent}>
//         <h1 className={styles.dashboardHeading}>Welcome to Admin Dashboard</h1>

//         <div className={styles.dashboardStats}>
//           <div className={`${styles.statCard} ${styles.receptionist}`}>
//             <h2>Receptionists</h2>
//             <p>{stats.receptionists}</p>
//           </div>
//           <div className={`${styles.statCard} ${styles.therapist}`}>
//             <h2>Therapists</h2>
//             <p>{stats.therapists}</p>
//           </div>
//           <div className={`${styles.statCard} ${styles.patient}`}>
//             <h2>Patients</h2>
//             <p>{stats.patients}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;










// import axiosInstance from "../../api/axiosInstance";

// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import styles from "../../styles/AdminDashboard.module.css";

// const AdminDashboard = () => {
//   const [stats, setStats] = useState({
//     receptionists: 0,
//     therapists: 0,
//     patients: 0,
//   });

//   useEffect(() => {
//     const fetchCounts = async () => {
//       try {
//         const receptionistRes = await axiosInstance.get("/receptionists/count");
//         const therapistRes = await axiosInstance.get("/therapists/count");
//         const patientRes = await axiosInstance.get("/patients/count");


//         setStats({
//           receptionists: receptionistRes.data,
//           therapists: therapistRes.data,
//           patients: patientRes.data,
//         });
//       } catch (error) {
//         console.error("Error fetching stats:", error);
//       }
//     };

//     fetchCounts();
//   }, []);

//   return (
//     <div className={styles.adminDashboardPage}>
//       <Sidebar role="admin" />

//       <div className={styles.adminDashboardContent}>
//         <h1 className={styles.dashboardHeading}>Welcome to Admin Dashboard</h1>

//         <div className={styles.dashboardStats}>
//           <div className={`${styles.statCard} ${styles.receptionist}`}>
//             <h2>Receptionists</h2>
//             <p>{stats.receptionists}</p>
//           </div>
//           <div className={`${styles.statCard} ${styles.therapist}`}>
//             <h2>Therapists</h2>
//             <p>{stats.therapists}</p>
//           </div>
//           <div className={`${styles.statCard} ${styles.patient}`}>
//             <h2>Patients</h2>
//             <p>{stats.patients}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;




import axiosInstance from "../../api/axiosInstance";

import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import styles from "../../styles/AdminDashboard.module.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    receptionists: 0,
    therapists: 0,
    patients: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const receptionistRes = await axiosInstance.get("/receptionists/count");
        const therapistRes = await axiosInstance.get("/therapists/count");
        const patientRes = await axiosInstance.get("/patients/count");

        setStats({
          receptionists: receptionistRes.data,
          therapists: therapistRes.data,
          patients: patientRes.data,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className={styles.adminDashboardPage}>
      <Sidebar role="admin" />

      <div className={styles.adminDashboardContent}>
        <h1 className={styles.dashboardHeading}>Welcome to Admin Dashboard</h1>

        <div className={styles.dashboardStats}>
          <div className={`${styles.statCard} ${styles.receptionist}`}>
            <h2>Receptionists</h2>
            <p>{stats.receptionists}</p>
          </div>
          <div className={`${styles.statCard} ${styles.therapist}`}>
            <h2>Therapists</h2>
            <p>{stats.therapists}</p>
          </div>
          <div className={`${styles.statCard} ${styles.patient}`}>
            <h2>Patients</h2>
            <p>{stats.patients}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;