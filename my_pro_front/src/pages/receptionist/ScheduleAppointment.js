// import React, { useEffect, useState } from "react";
// import axiosInstance from "../../api/axiosInstance"; // Updated import
// import Sidebar from "../../components/Sidebar";
// import { Calendar, momentLocalizer } from "react-big-calendar";
// import moment from "moment";
// import "react-big-calendar/lib/css/react-big-calendar.css";
// import "../../styles/ScheduleAppointment.css"; // Custom styles

// const localizer = momentLocalizer(moment);

// const ScheduleAppointment = () => {
//   const [patients, setPatients] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [therapists, setTherapists] = useState([]);
//   const [appointments, setAppointments] = useState([]);
//   const [selectedPatient, setSelectedPatient] = useState("");
//   const [selectedDepartment, setSelectedDepartment] = useState("");
//   const [selectedTherapist, setSelectedTherapist] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [newAppointmentData, setNewAppointmentData] = useState(null);
//   const [currentView, setCurrentView] = useState("week");
//   const [currentDate, setCurrentDate] = useState(new Date());

//   useEffect(() => {
//     axiosInstance.get("patients").then(res => setPatients(res.data));
//     axiosInstance.get("departments").then(res => setDepartments(res.data));
//   }, []);

//   useEffect(() => {
//     if (selectedDepartment) {
//       axiosInstance.get(`therapists/byDepartment/${selectedDepartment}`)
//         .then(res => setTherapists(res.data));
//     }
//   }, [selectedDepartment]);

//   useEffect(() => {
//     if (selectedTherapist) {
//       axiosInstance.get(`appointments/therapist/${selectedTherapist}`)
//         .then(res => setAppointments(res.data));
//     } else if (selectedDepartment) {
//       axiosInstance.get(`appointments/department/${selectedDepartment}`)
//         .then(res => setAppointments(res.data));
//     }
//   }, [selectedTherapist, selectedDepartment]);

//   const formatAppointments_therapist = () =>
//     appointments.map(app => ({
//       id: app.id,
//       title: patients.find(p => p.id === app.patient.id)?.name || "Appointment",
//       start: new Date(`${app.date}T${app.time}`),
//       end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
//     }));

//   const formatAppointments_department = () =>
//     appointments.map(app => ({
//       id: app.id,
//       title: `${app.therapist.name} - ${patients.find(p => p.id === app.patient.id)?.name}`,
//       start: new Date(`${app.date}T${app.time}`),
//       end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
//     }));

//   const handleSlotSelect = ({ start }) => {
//     if (!selectedPatient || !selectedTherapist) {
//       alert("Please select both patient and therapist.");
//       return;
//     }
//     const date = moment(start).format("YYYY-MM-DD");
//     const time = moment(start).format("HH:mm:ss");
//     setNewAppointmentData({
//       date,
//       time,
//       therapistId: selectedTherapist,
//       patientId: selectedPatient,
//     });
//     setShowModal(true);
//   };

//   const confirmAppointment = () => {
//     axiosInstance.post("appointments", newAppointmentData)
//       .then(() => {
//         setShowModal(false);
//         setNewAppointmentData(null);
//         alert("Appointment confirmed!");
//         if (selectedTherapist) {
//           axiosInstance.get(`appointments/therapist/${selectedTherapist}`)
//             .then(res => setAppointments(res.data));
//         }
//       })
//       .catch(() => alert("Failed to book appointment. Possible clash."));
//   };

//   const getMinTime = () => {
//     const min = new Date();
//     min.setHours(8, 0, 0);
//     return min;
//   };

//   const getMaxTime = () => {
//     const max = new Date();
//     max.setHours(20, 0, 0);
//     return max;
//   };

//   const eventStyleGetter = () => ({
//     style: {
//       backgroundColor: "#007bff",
//       color: "white",
//       borderRadius: "5px",
//       padding: "4px",
//     },
//   });

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar role="receptionist" />
//       <div className="admin-dashboard-content">
//         <h2 className="dashboard-heading">Schedule Appointment</h2>
//         <div className="appointment-form">
//           <div className="form-group">
//             <label>Patient Name:</label>
//             <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}>
//               <option value="">Select Patient</option>
//               {patients.map(p => (
//                 <option key={p.id} value={p.id}>{p.name}</option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Department:</label>
//             <select value={selectedDepartment} onChange={e => {
//               setSelectedDepartment(e.target.value);
//               setSelectedTherapist("");
//             }}>
//               <option value="">Select Department</option>
//               {departments.map(d => (
//                 <option key={d.id} value={d.id}>{d.name}</option>
//               ))}
//             </select>
//           </div>

//           {selectedDepartment && therapists.length > 0 && (
//             <div className="form-group">
//               <label>Therapist:</label>
//               <select value={selectedTherapist} onChange={e => setSelectedTherapist(e.target.value)}>
//                 <option value="">Select Therapist</option>
//                 {therapists.map(t => (
//                   <option key={t.id} value={t.id}>{t.name}</option>
//                 ))}
//               </select>
//             </div>
//           )}
//         </div>

//         {selectedDepartment && (
//           <>
//             <h3 className="dashboard-heading" style={{ marginTop: "40px" }}>
//               Appointments Calendar
//             </h3>
//             <div style={{
//               height: "75vh",
//               backgroundColor: "#fff",
//               padding: "20px",
//               borderRadius: "12px",
//               boxShadow: "0 4px 12px rgba(0, 51, 102, 0.1)"
//             }}>
//               <Calendar
//                 localizer={localizer}
//                 events={
//                   !selectedTherapist
//                     ? formatAppointments_department()
//                     : formatAppointments_therapist()
//                 }
//                 startAccessor="start"
//                 endAccessor="end"
//                 view={currentView}
//                 onView={setCurrentView}
//                 date={currentDate}
//                 onNavigate={setCurrentDate}
//                 selectable
//                 onSelectSlot={handleSlotSelect}
//                 step={30}
//                 timeslots={2}
//                 min={getMinTime()}
//                 max={getMaxTime()}
//                 eventPropGetter={eventStyleGetter}
//                 formats={{
//                   timeGutterFormat: date => moment(date).format("HH:mm"),
//                   eventTimeRangeFormat: ({ start, end }) =>
//                     `${moment(start).format("HH:mm")} - ${moment(end).format("HH:mm")}`,
//                 }}
//               />
//             </div>
//           </>
//         )}

//         {showModal && newAppointmentData && (
//           <div className="modal-overlay">
//             <div className="modal-content">
//               <h3>Confirm Appointment</h3>
//               <p><strong>Patient:</strong> {patients.find(p => p.id === Number(newAppointmentData.patientId))?.firstName}</p>
//               <p><strong>Therapist:</strong> {therapists.find(t => t.id === Number(newAppointmentData.therapistId))?.name}</p>
//               <p><strong>Date:</strong> {newAppointmentData.date}</p>
//               <p><strong>Time:</strong> {newAppointmentData.time}</p>
//               <div className="modal-actions">
//                 <button className="btn btn-success" onClick={confirmAppointment}>Confirm</button>
//                 <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ScheduleAppointment;



import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import Sidebar from "../../components/Sidebar";
import {
  Calendar,
  dateFnsLocalizer,
} from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-calendar/dist/Calendar.css";
import "../../styles/ScheduleAppointment.css";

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

const ScheduleAppointment = () => {
  const [patients, setPatients] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedTherapist, setSelectedTherapist] = useState("");

  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState("week");

  const [showModal, setShowModal] = useState(false);
  const [newAppointmentData, setNewAppointmentData] = useState(null);

  useEffect(() => {
    axiosInstance.get("/patients")
      .then(res => setPatients(res.data))
      .catch(err => console.error("Error fetching patients:", err));

    axiosInstance.get("/departments")
      .then(res => setDepartments(res.data))
      .catch(err => console.error("Error fetching departments:", err));
  }, []);

  useEffect(() => {
    if (selectedDepartment) {
      axiosInstance.get(`/therapists/department/${selectedDepartment}`)
        .then(res => setTherapists(res.data))
        .catch(err => console.error("Error fetching therapists:", err));
    } else {
      setTherapists([]);
    }
  }, [selectedDepartment]);

  // useEffect(() => {
  //   axiosInstance.get("/appointments")
  //     .then(res => setAppointments(res.data))
  //     .catch(err => console.error("Error fetching appointments:", err));
  // }, [selectedDepartment, selectedTherapist]);


  useEffect(() => {
    axiosInstance.get("/appointments")
      .then(res => {
        console.log("Fetched appointments:", res.data); // 👈 Add this
        setAppointments(res.data);
      })
      .catch(err => console.error("Error fetching appointments:", err));
  }, [selectedDepartment, selectedTherapist]);




  // const formatAppointments = () => {

  //   return appointments.filter(app => {
  //     const therapist = app?.therapist;
  //     if (!therapist) return false;

  //     const therapistDepartmentId = therapist.department?.id;

  //     if (selectedDepartment && !selectedTherapist) {
  //       return therapistDepartmentId === Number(selectedDepartment);
  //     }

  //     if (selectedDepartment && selectedTherapist) {
  //       return therapist.id === Number(selectedTherapist);
  //     }

  //     return false;
  //   }).map(app => ({
  //     title: `${app.patient?.firstName || "Unknown"} - ${app.therapist?.name || "Unknown"}`,
  //     start: new Date(`${app.date}T${app.time}`),
  //     end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
  //     type: app.type || "consultation",
  //   }));
  // };


  const formatAppointments_department = () => {
    return appointments
      .filter(app => therapists.some(t => t.id === app.therapist.id))
      .map(app => ({
        title: `${app.patient.name} - ${app.therapist.name}`,
        start: new Date(`${app.date}T${app.time}`),
        end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
        type: app.type || "consultation",
      }));
  };


  const formatAppointments_therapist = () => {
    return appointments.filter(app => {
      const therapist = app?.therapist;
      if (!therapist) return false;
  
      const therapistDepartmentId = therapist.department?.id;
  
      // If department is selected but therapist is not
      if (selectedDepartment && !selectedTherapist) {
        return therapistDepartmentId === Number(selectedDepartment);
      }
  
      // If both department and therapist are selected
      if (selectedDepartment && selectedTherapist) {
        return therapist.id === Number(selectedTherapist);
      }
  
      // Nothing selected, return nothing
      return false;
    }).map(app => ({
      title: `${app?.patient?.name || "Unknown"} - ${app?.therapist?.name || "Unknown"}`,
      start: new Date(`${app.date}T${app.time}`),
      end: new Date(new Date(`${app.date}T${app.time}`).getTime() + 30 * 60000),
      type: app.type || "consultation",
    }));
  };







  const handleSlotSelect = (slotInfo) => {
    if (!selectedPatient || !selectedTherapist || !selectedDepartment) {
      alert("Please select Patient, Department and Therapist.");
      return;
    }

    const date = slotInfo.start.toISOString().split("T")[0];
    const time = slotInfo.start.toTimeString().split(" ")[0].slice(0, 5); // HH:mm

    setNewAppointmentData({
      date,
      time,
      patientId: selectedPatient,
      therapistId: selectedTherapist,
      departmentId: selectedDepartment,
    });
    setShowModal(true);
  };

  const confirmAppointment = async () => {
    const appointment = {
      date: newAppointmentData.date,
      time: newAppointmentData.time,
      patientId: newAppointmentData.patientId.id || newAppointmentData.patientId,
      therapistId: newAppointmentData.therapistId.id || newAppointmentData.therapistId,
      departmentId: newAppointmentData.departmentId.id || newAppointmentData.departmentId,
    };

    try {
      console.log(appointment)
      const res = await axiosInstance.post("/appointments", appointment);
      alert("Appointment booked successfully.");
      setAppointments(prev => [...prev, res.data]);
      setShowModal(false);
      setNewAppointmentData(null);
    } catch (err) {
      if (err.response?.status === 409) {
        alert("Time slot already booked!");
      } else {
        alert("Failed to book appointment.");
        console.error("Error:", err);
      }
      setShowModal(false);
    }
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

  return (
    <div className="schedule-appointment-page">
      <Sidebar role="receptionist" />

      <div className="form-container">
        <h2>Schedule Appointment</h2>

        <label>Patient Name:</label>
        <select
          value={selectedPatient}
          onChange={(e) => setSelectedPatient(e.target.value)}
        >
          <option value="">Select Patient</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>{p.name || p.firstName}</option>
          ))}
        </select>

        <label>Department:</label>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          {departments.map(d => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        {selectedDepartment && therapists.length > 0 && (
          <>
            <label>Therapist:</label>
            <select
              value={selectedTherapist}
              onChange={(e) => setSelectedTherapist(e.target.value)}
            >
              <option value="">Select Therapist</option>
              {therapists.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </>
        )}

        {selectedDepartment && (
          <>
            <h3>Appointments Calendar</h3>
            <div style={{ height: "75vh", marginTop: "20px" }}>
              <Calendar
                localizer={localizer}
                events={!selectedTherapist ? formatAppointments_department() : formatAppointments_therapist()}
                startAccessor="start"
                endAccessor="end"
                view={currentView}
                onView={view => setCurrentView(view)}
                date={currentDate}
                onNavigate={date => setCurrentDate(date)}
                selectable
                onSelectSlot={handleSlotSelect}
                step={30}
                timeslots={2}
                min={getMinTime()}
                max={getMaxTime()}
                eventPropGetter={eventStyleGetter}
                formats={{
                  timeGutterFormat: (date, culture, localizer) =>
                    localizer.format(date, "HH:mm", culture),
                  eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
                    `${localizer.format(start, "HH:mm", culture)} - ${localizer.format(end, "HH:mm", culture)}`,
                }}
              />
            </div>
          </>
        )}
      </div>

      {showModal && newAppointmentData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Appointment</h3>
            <p><strong>Patient:</strong> {patients.find(p => p.id === Number(newAppointmentData.patientId))?.name}</p>
            <p><strong>Department:</strong> {departments.find(d => d.id === Number(newAppointmentData.departmentId))?.name}</p>
            <p><strong>Therapist:</strong> {therapists.find(t => t.id === Number(newAppointmentData.therapistId))?.name}</p>
            <p><strong>Date:</strong> {newAppointmentData.date}</p>
            <p><strong>Time:</strong> {newAppointmentData.time}</p>

            <div style={{ marginTop: "20px" }}>
              <button onClick={confirmAppointment}>Confirm</button>
              <button onClick={() => setShowModal(false)} style={{ marginLeft: "10px" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleAppointment;