// src/pages/admin/Logout.js
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();
  const hasLoggedOut = useRef(false); // ✅ Prevent multiple executions

  useEffect(() => {
    if (!hasLoggedOut.current) {
      hasLoggedOut.current = true; // ✅ Mark as executed

      // ✅ Clear stored user data (e.g., JWT token)
      localStorage.removeItem("token");

      // ✅ Redirect to login page
      navigate("/login/physio");
    }
  }, [navigate]);

  return (
    <div className="logout-container">
      <h2>Logging Out...</h2>
    </div>
  );
};

export default Logout;