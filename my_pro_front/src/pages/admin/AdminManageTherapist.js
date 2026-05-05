// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import "../../styles/AdminManageTherapist.css";
// import Sidebar from "../../components/Sidebar";

// const AdminManageTherapist = () => {
//   const [therapists, setTherapists] = useState([]);

//   // Fetch therapists from the backend
//   useEffect(() => {
//     const fetchTherapists = async () => {
//       try {
//         const response = await axios.get("http://localhost:8080/api/therapists");
//         setTherapists(response.data);
//       } catch (error) {
//         console.error("Error fetching therapists:", error);
//       }
//     };
//     fetchTherapists();
//   }, []);

//   // Delete therapist function
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this therapist?")) {
//       try {
//         await axios.delete(`http://localhost:8080/api/therapists/${id}`);
//         setTherapists(therapists.filter((t) => t.id !== id)); // Update without refresh
//       } catch (error) {
//         console.error("Error deleting therapist:", error);
//       }
//     }
//   };

//   return (
//     <div className="admin-container">
//       <Sidebar role="admin" /> {/* ✅ Include Sidebar */}
//       <div className="admin-content">
//         <h2>Manage Therapists</h2>

//         <Link to="/admin/therapists/add" className="btn btn-primary">
//           Add Therapist
//         </Link>

//         <table className="therapist-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {therapists.map((therapist) => (
//               <tr key={therapist.id}>
//                 <td>{therapist.id}</td>
//                 <td>{therapist.name}</td>
//                 <td>{therapist.email}</td>
//                 <td>
//                   <Link
//                     to={`/admin/therapists/edit/${therapist.id}`}
//                     className="btn btn-edit"
//                   >
//                     Edit
//                   </Link>
//                   <button
//                     className="btn btn-delete"
//                     onClick={() => handleDelete(therapist.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminManageTherapist;









import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance"; // ✅ use your custom axios instance
import "../../styles/AdminManageTherapist.css";
import Sidebar from "../../components/Sidebar";

const AdminManageTherapist = () => {
  const [therapists, setTherapists] = useState([]);

  // Fetch therapists from the backend
  useEffect(() => {
    const fetchTherapists = async () => {
      try {
        const response = await axiosInstance.get("/therapists"); // ✅ no need full URL
        setTherapists(response.data);
      } catch (error) {
        console.error("Error fetching therapists:", error);
      }
    };
    fetchTherapists();
  }, []);

  // Delete therapist function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this therapist?")) {
      try {
        await axiosInstance.delete(`therapists/${id}`); // ✅
        setTherapists(therapists.filter((t) => t.id !== id)); // Update without refresh
      } catch (error) {
        console.error("Error deleting therapist:", error);
      }
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="admin" />
      <div className="admin-content">
        <h2>Manage Therapists</h2>

        <Link to="/admin/therapists/add" className="btn btn-primary">
          Add Therapist
        </Link>

        <table className="therapist-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {therapists.map((therapist) => (
              <tr key={therapist.id}>
                <td>{therapist.id}</td>
                <td>{therapist.name}</td>
                <td>{therapist.email}</td>
                <td>
                  <Link
                    to={`/admin/therapists/edit/${therapist.id}`}
                    className="btn btn-edit"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(therapist.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminManageTherapist;