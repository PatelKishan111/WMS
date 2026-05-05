// // src/pages/auth/Login.js
// import { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../styles/Login.css";

// const Login = () => {
//   const { moduleType } = useParams(); // Capture physio or dental from URL
//   const navigate = useNavigate();
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const response = await axios.post("http://localhost:8080/api/auth/login", {
//         username,
//         password,
//         module: moduleType, // Pass the module type for validation
//       });

//       const { token, role } = response.data;

//       localStorage.setItem("jwtToken", token);
//       localStorage.setItem("userRole", role);

//       // Redirect based on role and module
//       if (role === "ROLE_ADMIN") navigate("/admin/dashboard");
//       else if (role === "ROLE_RECEPTIONIST") navigate("/reception/dashboard");
//       else if (role === "ROLE_EMPLOYEE") navigate("/employee/dashboard");
//       else navigate("/");
//     } catch (error) {
//       setError("Invalid username or password");
//     }
//   };

//   return (
//     <div className={`login-container ${moduleType}-bg`}>
//       <div className="login-box">
//         <h2>{moduleType.charAt(0).toUpperCase() + moduleType.slice(1)} Module Login</h2>
//         {error && <p className="error-message">{error}</p>}
//         <form onSubmit={handleLogin}>
//           <div className="form-group">
//             <label>Username</label>
//             <input
//               type="text"
//               className="form-control"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-login">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
















// src/pages/auth/Login.js
// import { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../../styles/Login.css";

// const Login = () => {
//   const { moduleType } = useParams();
//   const navigate = useNavigate();
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const response = await axios.post("http://localhost:8080/api/auth/login", {
//         username,
//         password,
//       });

//       const { token, role } = response.data;

//       // Save token and role to localStorage
//       localStorage.setItem("jwtToken", token);
//       localStorage.setItem("userRole", role);

//       // Redirect based on role
//       if (role === "ROLE_ADMIN") navigate("/admin/dashboard");
//       else if (role === "ROLE_RECEPTIONIST") navigate("/reception/dashboard");
//       else if (role === "ROLE_EMPLOYEE") navigate("/employee/dashboard");
//       else navigate("/");
      
//     } catch (error) {
//       console.error(error);
//       setError("Invalid username or password");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-box">
//       <h2>{moduleType.charAt(0).toUpperCase() + moduleType.slice(1)} Module Login</h2>
//         {error && <p className="error-message">{error}</p>}
//         <form onSubmit={handleLogin}>
//           <div className="form-group">
//             <label>Username</label>
//             <input
//               type="text"
//               className="form-control"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-login">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;



import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../../styles/Login.css"; // Import the CSS

const Login = () => {
  const { moduleType } = useParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        username,
        password,
      });

      const { token, role } = response.data;

      localStorage.setItem("jwtToken", token);
      localStorage.setItem("userRole", role);

      if (role === "ROLE_ADMIN") navigate("/admin/dashboard");
      else if (role === "ROLE_RECEPTIONIST") navigate("/reception/dashboard");
      else if (role === "ROLE_THERPAPIST") navigate("/therapist/dashboard");
      else navigate("/");

    } catch (error) {
      console.error(error);
      setError("Invalid username or password");
    }
  };

  return (
    <div className="page-container">
      <div className="overlay"></div>

      <div className="login-form-container">
        <div className="logo-container">
          <img src="/images/logo.jpeg" alt="Web Medical Solution" className="logo" />
        </div>
        <h2 className="heading">
          {moduleType.charAt(0).toUpperCase() + moduleType.slice(1)} Module Login
        </h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;