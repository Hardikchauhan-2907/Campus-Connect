import React from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../confg/api";
const Login = ({
  email,
  setEmail,
  password,
  setPassword,
  message,
  loading,
  handleLogin,
  switchToRegister,
}) => {
  const navigate = useNavigate();
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>CampusConnect</h1>
        <p className="subtitle">Your college career platform</p>

        <h2>Welcome Back!</h2>
        <p className="description">Login to your student account</p>

        <form onSubmit={handleLogin}>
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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="footer">
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
