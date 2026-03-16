import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./admin.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // Clears role and login status
    navigate("/login");
  };

  return (
    <div className="admin-container">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="logo">NutriRoute</h2>
          <span className="badge bg-danger">ADMIN</span>
        </div>

        <ul className="menu">
          <li>
            <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "active-link" : ""}>
              <i className="bi bi-speedometer2"></i> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/users" className={({ isActive }) => isActive ? "active-link" : ""}>
              Users
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/orders" className={({ isActive }) => isActive ? "active-link" : ""}>
              Orders
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/analytics" className={({ isActive }) => isActive ? "active-link" : ""}>
              Analytics
            </NavLink>
          </li>
          <li className="mt-auto">
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm w-100 mt-4">
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* RIGHT CONTENT */}
      <div className="content">
        <header className="content-header p-3 shadow-sm bg-white mb-4">
          <h4>Admin Management Area</h4>
        </header>
        <div className="container-fluid">
          <Outlet /> 
        </div>
      </div>
    </div>
  );
}