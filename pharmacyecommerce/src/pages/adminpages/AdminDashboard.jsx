import React from "react";
import "../../assets/adminstyle/addashboard.css";
import LatestOrders from "./LatestOrders";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
     
      <div className="admin-main-content">
        <main className="dashboard-main p-4">
          {/* Welcome Section */}
          <div className="jumbotron mb-4 shadow-sm">
            <h1 className="display-4 fw-bold">Welcome Back, Admin!</h1>
            <p className="lead">Here’s an overview of your pharmacy performance today.</p>
          </div>

          {/* Dashboard Cards */}
          <section className="row g-4">
            <div className="col-md-4">
              <div className="dashboard-stat-card">
                <div className="icon-wrapper bg-light-pink">
                  <i className="bi bi-box"></i>
                </div>
                <div>
                  <h5>Products</h5>
                  <h2>11</h2>
                  <p>Active items in inventory</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="dashboard-stat-card">
                <div className="icon-wrapper bg-light-blue">
                  <i className="bi bi-person"></i>
                </div>
                <div>
                  <h5>Customers</h5>
                  <h2>3</h2>
                  <p>Registered users</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="dashboard-stat-card">
                <div className="icon-wrapper bg-light-green">
                  <i className="bi bi-prescription2"></i>
                </div>
                <div>
                  <h5>Verified Prescriptions</h5>
                  <h2>0</h2>
                  <p>Processed this month</p>
                </div>
              </div>
            </div>
          </section>

          {/* Latest Orders */}
          <section className="mt-5">
            <LatestOrders />
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
