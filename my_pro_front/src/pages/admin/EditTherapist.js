import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance"; // using your centralized axios instance
import Sidebar from "../../components/Sidebar";

const EditTherapist = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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

  useEffect(() => {
    const fetchTherapist = async () => {
      try {
        const response = await axiosInstance.get(`/therapists/${id}`);
        const therapistData = response.data;
        setTherapist({
          ...therapistData,
          departmentId: therapistData.department
            ? therapistData.department.id
            : therapistData.departmentId || "",
        });
      } catch (error) {
        console.error("Error fetching therapist:", error);
        alert("Failed to fetch therapist details.");
      }
    };

    const fetchDepartments = async () => {
      try {
        const response = await axiosInstance.get("/departments");
        setDepartments(response.data);
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };

    fetchTherapist();
    fetchDepartments();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTherapist({ ...therapist, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: therapist.name,
        email: therapist.email,
        contactNumber: therapist.contactNumber,
        username: therapist.username,
        gender: therapist.gender,
        birthDate: therapist.birthDate,
        address: therapist.address,
        city: therapist.city,
        state: therapist.state,
        country: therapist.country,
        zipCode: therapist.zipCode,
        departmentId: therapist.departmentId,
      };

      if (therapist.password) {
        payload.password = therapist.password;
      }

      await axiosInstance.put(`/therapists/${id}`, payload);
      alert("Therapist updated successfully!");
      navigate("/admin/AdminManageTherapist");
    } catch (error) {
      console.error("Error updating therapist:", error);
      alert("Failed to update therapist.");
    }
  };

  return (
    <div className="admin-container">
      <Sidebar role="admin" />
      <div className="admin-content">
        <h2>Edit Therapist</h2>

        <form className="edit-therapist-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={therapist.name}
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
                value={therapist.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Number:</label>
              <input
                type="text"
                name="contactNumber"
                value={therapist.contactNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3>Account Details</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Username:</label>
              <input
                type="text"
                name="username"
                value={therapist.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password (Leave blank to keep existing password):</label>
              <input
                type="password"
                name="password"
                value={therapist.password}
                onChange={handleChange}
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
                value={therapist.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City:</label>
              <input
                type="text"
                name="city"
                value={therapist.city}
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
                value={therapist.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Zip Code:</label>
              <input
                type="text"
                name="zipCode"
                value={therapist.zipCode}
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
                value={therapist.country}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender:</label>
              <select
                name="gender"
                value={therapist.gender}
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
                value={therapist.birthDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h3>Department</h3>
          <div className="form-group">
            <label>Select Department</label>
            <select
              name="departmentId"
              value={therapist.departmentId}
              onChange={handleChange}
              required
            >
              <option value="">Select a department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Update Therapist
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditTherapist;