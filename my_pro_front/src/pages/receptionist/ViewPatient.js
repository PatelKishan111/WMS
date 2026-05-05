// src/pages/receptionist/ViewPatient.js

import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useParams } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "../../styles/ViewPatient.css";

const ViewPatient = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axiosInstance.get(`/patients/${id}`);
        setPatient(response.data);
      } catch (error) {
        console.error("Error fetching patient:", error);
        alert("Failed to load patient details.");
      }
    };
    fetchPatient();
  }, [id]);

  if (!patient) {
    return (
      <div className="view-patient-page">
        <Sidebar role="receptionist" />
        <div className="view-container">
          <h2>Loading patient details...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="view-patient-page">
      <Sidebar role="receptionist" />
      <div className="view-container">
        <h2>Patient Details</h2>
        <div className="patient-details">
          <p><strong>Full Name:</strong> {patient.firstName} {patient.lastName}</p>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Phone:</strong> {patient.phone}</p>
          <p><strong>Address:</strong> {patient.address}, {patient.city}, {patient.state}, {patient.zip}, {patient.country}</p>
          <p><strong>Gender:</strong> {patient.gender}</p>
          <p><strong>Birth Date:</strong> {patient.birthDate}</p>
          <p><strong>Check-In Status:</strong> {patient.checkedIn ? "Checked In" : "Checked Out"}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewPatient;