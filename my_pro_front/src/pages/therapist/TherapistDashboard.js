// src/pages/therapist/TherapistDashboard.jsx

import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import Sidebar from "../../components/Sidebar";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import "react-big-calendar/lib/css/react-big-calendar.css";
import styles from "../../styles/TherapistDashboard.module.css";
import { jwtDecode } from "jwt-decode";

const locales = {
  "en-US": require("date-fns/locale/en-US"),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const TherapistDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState("week");

  const fetchTherapistUsername = () => {
    const token = localStorage.getItem("jwtToken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        return decoded.sub; // Ensure 'sub' is the username in your token payload
      } catch (error) {
        console.error("Invalid token:", error);
      }
    }
    return null;
  };

  useEffect(() => {
    const username = fetchTherapistUsername();
    if (!username) return;

    axiosInstance
      .get(`/appointments/therapist/username/${username}`)
      .then((res) => {
        const formatted = res.data.map((app) => {
          const patientName = app.patient?.name || "Unknown Patient";
          return {
            title: patientName,
            start: new Date(`${app.date}T${app.time}`),
            end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
            type: app.type || "consultation",
          };
        });
        setAppointments(formatted);
      })
      .catch((err) => {
        console.error("Error fetching therapist appointments by username:", err);
      });
  }, []);

  const eventStyleGetter = (event) => {
    let backgroundColor = "#c5cae9";
    if (event.type === "lab") backgroundColor = "#ef9a9a";
    else if (event.type === "follow-up") backgroundColor = "#b2dfdb";
    else if (event.type === "consultation") backgroundColor = "#d1c4e9";

    return {
      style: {
        backgroundColor,
        borderRadius: "8px",
        color: "#000",
        border: "none",
        padding: "4px",
      },
    };
  };

  const getMinTime = () => {
    const min = new Date();
    min.setHours(8, 0, 0, 0);
    return min;
  };

  const getMaxTime = () => {
    const max = new Date();
    max.setHours(20, 0, 0, 0);
    return max;
  };

  return (
    <div className={styles.therapistDashboardPage}>
      <Sidebar role="therapist" />
      <div className={styles.therapistDashboardContent}>
        <h2>Your Appointment Calendar</h2>
        <div style={{ height: "75vh", marginTop: "20px" }}>
          <Calendar
            localizer={localizer}
            events={appointments}
            startAccessor="start"
            endAccessor="end"
            view={currentView}
            onView={(view) => setCurrentView(view)}
            date={currentDate}
            onNavigate={(date) => setCurrentDate(date)}
            step={30}
            timeslots={2}
            min={getMinTime()}
            max={getMaxTime()}
            eventPropGetter={eventStyleGetter}
            formats={{
              timeGutterFormat: (date, culture, localizer) =>
                localizer.format(date, "HH:mm", culture),
              eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
                `${localizer.format(start, "HH:mm", culture)} - ${localizer.format(
                  end,
                  "HH:mm",
                  culture
                )}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default TherapistDashboard;