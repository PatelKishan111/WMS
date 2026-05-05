// src/routes.js
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/common/HomePage";
import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminManageReceptionist from "./pages/admin/AdminManageReceptionist";
import AddReceptionist from "./pages/admin/AddReceptionist";
import EditReceptionist from "./pages/admin/EditReceptionist";
import AdminManageTherapist from "./pages/admin/AdminManageTherapist";
import AddTherapist from "./pages/admin/AddTherapist";
import EditTherapist from "./pages/admin/EditTherapist";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import ReceptionistManagePatient from "./pages/receptionist/ReceptionistManagePatient";
import AddPatient from "./pages/receptionist/AddPatient.js";
import ViewPatient from "./pages/receptionist/ViewPatient";
import EditPatient from "./pages/receptionist/EditPatient";
import ScheduleAppointment from "./pages/receptionist/ScheduleAppointment";
import TherapistDashboard from "./pages/therapist/TherapistDashboard";
import CheckInCheckOut from "./pages/receptionist/CheckInCheckOut.js";
import Logout from "./pages/auth/Logout"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login/:moduleType" element={<Login />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/AdminManageReceptionist" element={<AdminManageReceptionist />} />
      <Route path="/admin/receptionists/add" element={<AddReceptionist />} />
      <Route path="/admin/receptionists/edit/:id" element={<EditReceptionist />} />
      <Route path="/admin/AdminManageTherapist" element={<AdminManageTherapist />}/>
      <Route path="/admin/therapists/add" element={<AddTherapist />} />
      <Route path="/admin/therapists/edit/:id" element={<EditTherapist />} />
      <Route path="/reception/dashboard" element={<ReceptionistDashboard />} />
      <Route path="/reception/ReceptionistManagePatient" element={<ReceptionistManagePatient />} />
      <Route path="/receptionist/patients/add" element={<AddPatient />} />
      <Route path="/receptionist/patients/:id" element={<ViewPatient />} />
      <Route path="/receptionist/patients/edit/:id" element={<EditPatient />} />
      <Route path="/receptionist/appointments/schedule" element={<ScheduleAppointment />} />
      <Route path="/therapist/dashboard" element={<TherapistDashboard />} />
      <Route path="/receptionist/patients/checkinout" element={<CheckInCheckOut />} />
      <Route path="/auth/logout" element={<Logout />} />
    </Routes>
  );
};

export default AppRoutes;