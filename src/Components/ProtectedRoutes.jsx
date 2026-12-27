import React from "react";
import { Route, Router, Navigate, useNavigate } from "react-router-dom";

const ProtectedRoutes = ({ children, allowedRoles }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  if (!token || !user) {
    return <Navigate to="/login" replace />;
}
  if (!allowedRoles.includes(user.role)) {
    return (
      <Navigate
        to={user.role === "student" ? "/dashboard" : "/admin-dashboard"}
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoutes;
