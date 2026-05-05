// src/pages/admin/AddReceptionist.jsx

import React, { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "../../styles/AddReceptionist.css";
import Sidebar from "../../components/Sidebar";

const AddReceptionist = () => {
  const [receptionist, setReceptionist] = useState({
    name: "",
    email: "",
    contactNumber: "",
    username: "",
    password: "",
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
    setReceptionist({ ...receptionist, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/receptionists", {
        ...receptionist,
        role: "receptionist",
      });
      navigate("/admin/AdminManageReceptionist");
    } catch (error) {
      console.error("Error adding receptionist:", error);
      alert("Failed to add receptionist.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="admin" />
      <div className="admin-content">
        <h2>Add Receptionist</h2>

        <form className="add-receptionist-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={receptionist.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={receptionist.email}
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
                value={receptionist.contactNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender:</label>
              <select
                name="gender"
                value={receptionist.gender}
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
                value={receptionist.birthDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Username:</label>
              <input
                type="text"
                name="username"
                value={receptionist.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={receptionist.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Zip Code:</label>
              <input
                type="text"
                name="zipCode"
                value={receptionist.zipCode}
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
                value={receptionist.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City:</label>
              <input
                type="text"
                name="city"
                value={receptionist.city}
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
                value={receptionist.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Country:</label>
              <input
                type="text"
                name="country"
                value={receptionist.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Receptionist
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddReceptionist;