import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance"; // ✅ Use axiosInstance
import "../../styles/ReceptionistManagePatient.css"; // ✅ Separate CSS
import Sidebar from "../../components/Sidebar";

const ReceptionistManagePatients = () => {
  const [patients, setPatients] = useState([]);

  // Fetch patients
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axiosInstance.get("/patients");
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };
    fetchPatients();
  }, []);

  // Delete patient
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      try {
        await axiosInstance.delete(`/patients/${id}`);
        setPatients(patients.filter((patient) => patient.id !== id));
      } catch (error) {
        console.error("Error deleting patient:", error);
      }
    }
  };

 

  return (
    <div className="receptionist-container">
      <Sidebar role="receptionist" />
      <div className="receptionist-content">
        <h2>Manage Patients</h2>

        <Link to="/receptionist/patients/add" className="btn btn-primary">
          Add Patient
        </Link>

        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Check-In Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.email}</td>
                <td>{patient.checkedIn ? "Checked In" : "Checked Out"}</td>
                <td>
                  <Link
                    to={`/receptionist/patients/${patient.id}`}
                    className="btn btn-view"
                  >
                    View
                  </Link>
                  <Link
                    to={`/receptionist/patients/edit/${patient.id}`}
                    className="btn btn-edit"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(patient.id)}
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

export default ReceptionistManagePatients;