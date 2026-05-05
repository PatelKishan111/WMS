import React, { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "../../styles/AddPatient.css";
import Sidebar from "../../components/Sidebar";

const AddPatient = () => {
  const [patient, setPatient] = useState({
    name: "",
    email: "",
    contactNumber: "",
    gender: "",
    birthDate: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient({ ...patient, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/patients", patient);
      alert("Patient added successfully!");
      navigate("/reception/ReceptionistManagePatient");
    } catch (error) {
      console.error("Error adding patient:", error);
      alert("Failed to add patient.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="receptionist" />
      <div className="admin-content">
        <h2>Add Patient</h2>

        <form className="add-patient-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="name"
                value={patient.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={patient.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Number:</label>
              <input
                type="text"
                name="contactNumber"
                value={patient.contactNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender:</label>
              <select
                name="gender"
                value={patient.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Birth Date:</label>
              <input
                type="date"
                name="birthDate"
                value={patient.birthDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Zip Code:</label>
              <input
                type="text"
                name="zipCode"
                value={patient.zipCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3>Address Details</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Address:</label>
              <input
                type="text"
                name="address"
                value={patient.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City:</label>
              <input
                type="text"
                name="city"
                value={patient.city}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>State:</label>
              <input
                type="text"
                name="state"
                value={patient.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Country:</label>
              <input
                type="text"
                name="country"
                value={patient.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Patient
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPatient;