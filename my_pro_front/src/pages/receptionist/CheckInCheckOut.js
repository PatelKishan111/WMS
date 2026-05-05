import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import Sidebar from "../../components/Sidebar";
import "../../styles/CheckInCheckOut.css"; // Create this CSS for styling

const CheckInCheckOut = () => {
  const [statuses, setStatuses] = useState([]);

  const fetchStatuses = () => {
    axiosInstance.get("/check-in/today")
      .then(res => setStatuses(res.data))
      .catch(err => console.error("Error fetching check-in statuses:", err));
  };

  useEffect(() => {
    fetchStatuses();
  }, []);

  const handleAction = (appointmentId, action) => {
    const url = `/check-in/${action}`;
    axiosInstance.post(url, { appointmentId })
      .then(() => {
        alert(`Patient ${action.replace("-", " ")} successfully.`);
        fetchStatuses(); // refresh list
      })
      .catch(err => {
        console.error(`Error on ${action}:`, err);
        alert("Operation failed.");
      });
  };

  return (
    <div className="checkin-page">
      <Sidebar role="receptionist" />
      <div className="checkin-content">
        <h2>Check-In / Check-Out</h2>
        <table className="checkin-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>No Show</th>
            </tr>
          </thead>
          <tbody>
            {statuses.map((item) => (
              <tr key={item.id}>
                <td>{item.patient.name}</td>
                <td>{item.appointment.date}</td>
                <td>{item.appointment.time}</td>
                <td>{item.status}</td>
                <td>
                  <button
                    onClick={() => handleAction(item.appointment.id, "check-in")}
                    disabled={item.status !== "PENDING"}
                  >
                    Check-In
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => handleAction(item.appointment.id, "check-out")}
                    disabled={item.status !== "CHECKED_IN"}
                  >
                    Check-Out
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => handleAction(item.appointment.id, "no-show")}
                    disabled={item.status !== "PENDING"}
                  >
                    No Show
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

export default CheckInCheckOut;