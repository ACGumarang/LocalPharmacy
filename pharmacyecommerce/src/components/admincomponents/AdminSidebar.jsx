import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/adminstyle/addashboard.css";

function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    sessionStorage.removeItem("loggedInAdmin");
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  // Close sidebar when navigating
  const navigateTo = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <div className="admin-sidebar-wrapper">
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      ></div>

      <div
        className={`sidebar-toggle-btn ${isOpen ? "open" : ""}`}
        onClick={toggleSidebar}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`} id="sidebar">
        <h1>Admin</h1>

        <div className="list-group rounded-0">
          {/* Dashboard */}
          <button
            className="list-group-item list-group-item-action active border-0 d-flex align-items-center"
            onClick={() => navigateTo("/admin/dashboard")}
          >
            <span className="bi bi-border-all"></span>
            <span className="ml-2">Dashboard</span>
          </button>

          {/* Products */}
          <button
            className="list-group-item list-group-item-action border-0 d-flex align-items-center"
            onClick={() => navigateTo("/admin/products")}
          >
            <span className="bi bi-archive"></span>
            <span className="ml-2">Manage Inventory</span>
          </button>

          {/* Verify Prescription */}
          <button
            className="list-group-item list-group-item-action border-0 d-flex align-items-center"
            onClick={() => navigateTo("/admin/prescription")}
          >
            <span className="bi bi-file-medical"></span>
            <span className="ml-2">Verify Prescription</span>
          </button>

          <hr />

          {/* Sales Section */}
          <button
            className="list-group-item list-group-item-action border-0 d-flex justify-content-between align-items-center"
            data-bs-toggle="collapse"
            data-bs-target="#sale-collapse"
          >
            <div>
              <span className="bi bi-cart-dash"></span>
              <span className="ml-2">Sales</span>
            </div>
            <span className="bi bi-chevron-down small"></span>
          </button>

          <div className="collapse" id="sale-collapse" data-bs-parent="#sidebar">
            <div className="list-group">
              <button
                className="list-group-item list-group-item-action border-0 d-flex align-items-center"
                onClick={() => navigateTo("/admin/orders")}
              >
                <span className="bi bi-receipt"></span>
                <span className="ml-2">Manage Orders</span>
              </button>

              <button
                className="list-group-item list-group-item-action border-0 d-flex align-items-center"
                onClick={() => navigateTo("/admin/users")}
              >
                <span className="bi bi-people"></span>
                <span className="ml-2">View Users</span>
              </button>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="logout">
          <button
            onClick={handleLogout}
            className="list-group-item list-group-item-action border-0 ps-5 bg-transparent text-start"
          >
            <i className="bi bi-box-arrow-right"></i>
            <span style={{ marginLeft: "8px" }}>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;
