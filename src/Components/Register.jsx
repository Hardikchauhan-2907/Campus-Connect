import "../css/Register.css";
import React from "react";
import { useNavigate } from "react-router-dom";


const Register = ({
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  message,
  loading,
  handleRegister,
  switchToLogin
}) => {
    const navigate = useNavigate();
  return (
    <div className="register-container">
      <div className="register-card">

        <h1>CampusConnect</h1>
        <p className="subtitle">
          Your college career platform
        </p>

        <h2>Create Account</h2>
        <p className="description">
          Register as a student
        </p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        {message && <p className="message">{message}</p>}

        <p className="footer">
          Already have an account?{" "}
          <span onClick={()=>navigate("/login")}>Login</span>
        </p>

      </div>
    </div>
  );
};

export default Register;
