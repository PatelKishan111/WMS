// src/pages/EditPatient.js

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance"; // using your centralized axios instance
import Sidebar from "../../components/Sidebar";

const EditPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    gender: "",
    birthDate: "",
  });

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axiosInstance.get(`/patients/${id}`);
        setPatient(response.data);
      } catch (error) {
        console.error("Error fetching patient:", error);
        alert("Failed to fetch patient details.");
      }
    };

    fetchPatient();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient({ ...patient, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.put(`/patients/${id}`, patient);
      alert("Patient updated successfully!");
      navigate("/reception/ReceptionistManagePatients");
    } catch (error) {
      console.error("Error updating patient:", error);
      alert("Failed to update patient.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="receptionist" />
      <div className="admin-content">
        <h2>Edit Patient</h2>

        <form className="add-patient-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name:</label>
              <input
                type="text"
                name="firstName"
                value={patient.name}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-row">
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

            <div className="form-group">
              <label>Phone:</label>
              <input
                type="text"
                name="phone"
                value={patient.contactnumber}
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
              <label>ZIP Code:</label>
              <input
                type="text"
                name="zip"
                value={patient.zip_code}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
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

            <div className="form-group">
              <label>Gender:</label>
              <select
                name="gender"
                value={patient.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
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
          </div>

          <button type="submit" className="btn btn-primary">
            Update Patient
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPatient;