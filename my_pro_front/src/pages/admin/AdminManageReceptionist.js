// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import "../../styles/AdminManageReceptionist.css";
// import Sidebar from "../../components/Sidebar";

// const AdminManageReceptionist = () => {
//   const [receptionists, setReceptionists] = useState([]);

//   // Fetch receptionists from the backend
//   useEffect(() => {
//     const fetchReceptionists = async () => {
//       try {
//         const response = await axios.get("http://localhost:8080/api/receptionists");
//         console(response.data)
//         setReceptionists(response.data);
//       } catch (error) {
//         console.error("Error fetching receptionists:", error);
//       }
//     };
//     fetchReceptionists();
//   }, []);

//   // Delete receptionist function
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this receptionist?")) {
//       try {
//         await axios.delete(`http://localhost:8080/api/receptionists/${id}`);
//         setReceptionists(receptionists.filter((r) => r.id !== id)); // Update without refresh
//       } catch (error) {
//         console.error("Error deleting receptionist:", error);
//       }
//     }
//   };

//   return (
//     <div className="admin-container">
//       <Sidebar role="admin" /> {/* ✅ Include Sidebar */}
//       <div className="admin-content">
//         <h2>Manage Receptionists</h2>

//         <Link to="/admin/receptionists/add" className="btn btn-primary">
//           Add Receptionist
//         </Link>

//         <table className="receptionist-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {receptionists.map((receptionist) => (
//               <tr key={receptionist.id}>
//                 <td>{receptionist.id}</td>
//                 <td>{receptionist.name}</td>
//                 <td>{receptionist.email}</td>
//                 <td>
//                   <Link
//                     to={`/admin/receptionists/edit/${receptionist.id}`}
//                     className="btn btn-edit"
//                   >
//                     Edit
//                   </Link>
//                   <button
//                     className="btn btn-delete"
//                     onClick={() => handleDelete(receptionist.id)}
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

// export default AdminManageReceptionist;






















import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance"; // ✅ import your custom instance
import "../../styles/AdminManageReceptionist.css";
import Sidebar from "../../components/Sidebar";

const AdminManageReceptionist = () => {
  const [receptionists, setReceptionists] = useState([]);

  // Fetch receptionists from the backend
  useEffect(() => {
    const fetchReceptionists = async () => {
      try {
        const response = await axiosInstance.get("/receptionists"); // ✅ use instance
        console.log(response.data); // fixed: console.log instead of console(response.data)
        setReceptionists(response.data);
      } catch (error) {
        console.error("Error fetching receptionists:", error);
      }
    };
    fetchReceptionists();
  }, []);

  // Delete receptionist function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this receptionist?")) {
      try {
        await axiosInstance.delete(`/receptionists/${id}`); // ✅ use instance
        setReceptionists(receptionists.filter((r) => r.id !== id)); // Update without refresh
      } catch (error) {
        console.error("Error deleting receptionist:", error);
      }
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="admin" />
      <div className="admin-content">
        <h2>Manage Receptionists</h2>

        <Link to="/admin/receptionists/add" className="btn btn-primary">
          Add Receptionist
        </Link>

        <table className="receptionist-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {receptionists.map((receptionist) => (
              <tr key={receptionist.id}>
                <td>{receptionist.id}</td>
                <td>{receptionist.name}</td>
                <td>{receptionist.email}</td>
                <td>
                  <Link
                    to={`/admin/receptionists/edit/${receptionist.id}`}
                    className="btn btn-edit"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(receptionist.id)}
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

export default AdminManageReceptionist;