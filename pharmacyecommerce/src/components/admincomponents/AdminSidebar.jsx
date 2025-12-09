import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/adminstyle/adsidebar.css";

function AdminSidebar({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    sessionStorage.removeItem("loggedInAdmin");
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "/";
  };

  const navigateTo = (path) => {
    navigate(path);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <div className="admin-container">
      {/* Overlay for mobile only */}
      <div
        className={`sidebar-overlay ${isOpen && window.innerWidth < 768 ? "active" : ""}`}
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isOpen ? "open" : "collapsed"}`}>
        {/* Toggle button - visible on all screens */}
        <div className="sidebar-toggle-btn" onClick={toggleSidebar}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* Sidebar header */}
        <div className="sidebar-header">
          <h1>{isOpen ? "Admin Panel" : " "}</h1>
        </div>

        {/* Sidebar menu */}
        <div className="sidebar-menu">
          <div className="list-group rounded-0">
            {/* Dashboard */}
            <button
              className="list-group-item list-group-item-action border-0 d-flex align-items-center"
              onClick={() => navigateTo("/admin/dashboard")}
            >
              <span className="bi bi-border-all"></span>
              {isOpen && <span className="ml-2">Dashboard</span>}
            </button>

            {/* Products */}
            <button
              className="list-group-item list-group-item-action border-0 d-flex align-items-center"
              onClick={() => navigateTo("/admin/products")}
            >
              <span className="bi bi-archive"></span>
              {isOpen && <span className="ml-2">Manage Inventory</span>}
            </button>

            {/* Verify Prescription */}
            <button
              className="list-group-item list-group-item-action border-0 d-flex align-items-center"
              onClick={() => navigateTo("/admin/prescription")}
            >
              <span className="bi bi-file-medical"></span>
              {isOpen && <span className="ml-2">Verify Prescription</span>}
            </button>

            {isOpen && <hr className="my-2" />}

            {/* Sales Section */}
            <div className="sales-section">
              {isOpen ? (
                <>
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

                  <div className="collapse" id="sale-collapse">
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
                </>
              ) : (
                // Collapsed sales icon
                <button
                  className="list-group-item list-group-item-action border-0 d-flex align-items-center"
                  onClick={() => navigateTo("/admin/orders")}
                  title="Sales"
                >
                  <span className="bi bi-cart-dash"></span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Logout button */}
        <div className="sidebar-footer">
          <button
            onClick={handleLogout}
            className="list-group-item list-group-item-action border-0 d-flex align-items-center"
            title={isOpen ? "" : "Logout"}
          >
            <i className="bi bi-box-arrow-right"></i>
            {isOpen && <span style={{ marginLeft: "8px" }}>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="admin-main-content">
        {children}
      </main>
    </div>
  );
}

export default AdminSidebar;