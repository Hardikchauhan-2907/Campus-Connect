import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import "./App.css";
import API_URL from "./confg/api.js";

import Login from "./Components/Login.jsx";
import Register from "./Components/Register.jsx";
import StudentDashboard from "./Pages/StudentDashboard.jsx";
import ProtectedRoutes from "./Components/ProtectedRoutes.jsx";
import BrowseInternship from "./Pages/BrowseInternship.jsx";
import Application_success from "./Pages/Application_success.jsx";
import MyApplications from "./Pages/MyApplications.jsx";
import SavedInternship from "./Pages/SavedInternship.jsx";
import MyProfile from "./Pages/MyProfile.jsx";
import AdminDashboard from "./Pages/AdminDashboard.jsx";
import ManageInternship from "./Pages/ManageInternship.jsx";
import AddInternship from "./Pages/AddInternship.jsx";
import EditInternship from "./Pages/EditInternship.jsx";
import ViewStudents from "./Pages/ViewStudents.jsx";
import ManageApplications from "./Pages/ManageApplications.jsx";

function App() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // LOGIN API
  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "student") {
        navigate("/dashboard");
      } else if (data.user.role === "admin") {
        navigate("/admin-dashboard");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // REGISTER API
  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setName("");
      setEmail("");
      setPassword("");

      navigate("/login");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // SWITCH BETWEEN LOGIN AND REGISTER
  const switchToRegister = () => {
    navigate("/register");
    setMessage("");
  };

  const switchToLogin = () => {
    navigate("/login");
    setMessage("");
  };

  const handleLogOut = () => {
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route
          path="/login"
          element={
            <Login
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              message={message}
              loading={loading}
              handleLogin={handleLogin}
              switchToRegister={switchToRegister}
            />
          }
        />

        <Route
          path="/register"
          element={
            <Register
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              message={message}
              loading={loading}
              handleRegister={handleRegister}
              switchToLogin={switchToLogin}
            />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <StudentDashboard handleLogOut={handleLogOut} />
            </ProtectedRoutes>
          }
        />

        <Route path="/internships" element={<BrowseInternship />} />

        <Route path="/application-success" element={<Application_success />} />

        <Route path="/applications" element={<MyApplications />} />

        <Route path="/saved" element={<SavedInternship />} />

        <Route path="/profile" element={<MyProfile />} />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoutes>
          }
        />

        <Route path="/admin-internships" element={<ProtectedRoutes allowedRoles={["admin"]}>
              <ManageInternship />
            </ProtectedRoutes>} />

        <Route path="/add-internship" element={<ProtectedRoutes allowedRoles={["admin"]}>
              <AddInternship />
            </ProtectedRoutes>} />

        <Route
          path="/edit-internship/:id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <EditInternship />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin-students"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <ViewStudents />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin-applications"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <ManageApplications />
            </ProtectedRoutes>
          }
        />
      </Routes>
    </>
  );
}

export default App;
