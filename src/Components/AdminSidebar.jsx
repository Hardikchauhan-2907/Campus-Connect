import React from 'react';
import "../css/AdminDashboard.css"
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="admin-sidebar">
      <h2>CampusConnect Admin</h2>

      <nav className="admin-nav">
        <NavLink to="/admin-dashboard">Dashboard</NavLink>
        <NavLink to="/admin-internships">Manage Internships</NavLink>
        <NavLink to="/admin-students">View Students</NavLink>
        <NavLink to="/admin-applications">Manage Applications</NavLink>
    </nav>

      <button onClick={()=>{
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }}>Logout</button>
    </div>
  )
}

export default AdminSidebar
