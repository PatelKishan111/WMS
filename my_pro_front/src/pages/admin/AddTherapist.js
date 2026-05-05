import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import "../../styles/AddReceptionist.css";
import Sidebar from "../../components/Sidebar";

const AddTherapist = () => {
  const [therapist, setTherapist] = useState({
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
    departmentId: "",
  });

  const [departments, setDepartments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance.get("/departments").then((res) => {
      setDepartments(res.data);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTherapist({ ...therapist, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/therapists", therapist);
      navigate("/admin/AdminManageTherapist");
    } catch (error) {
      console.error("Error adding therapist:", error);
      alert("Failed to add therapist.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="admin" />
      <div className="admin-content">
        <h2>Add Therapist</h2>

        <form className="add-receptionist-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name:</label>
              <input type="text" name="name" value={therapist.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input type="email" name="email" value={therapist.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Number:</label>
              <input type="text" name="contactNumber" value={therapist.contactNumber} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Gender:</label>
              <select name="gender" value={therapist.gender} onChange={handleChange} required>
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
              <input type="date" name="birthDate" value={therapist.birthDate} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Username:</label>
              <input type="text" name="username" value={therapist.username} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password:</label>
              <input type="password" name="password" value={therapist.password} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Zip Code:</label>
              <input type="text" name="zipCode" value={therapist.zipCode} onChange={handleChange} required />
            </div>
          </div>

          <h3>Address Details</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Address:</label>
              <input type="text" name="address" value={therapist.address} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>City:</label>
              <input type="text" name="city" value={therapist.city} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>State:</label>
              <input type="text" name="state" value={therapist.state} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Country:</label>
              <input type="text" name="country" value={therapist.country} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department:</label>
              <select name="departmentId" value={therapist.departmentId} onChange={handleChange} required>
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Therapist
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTherapist;