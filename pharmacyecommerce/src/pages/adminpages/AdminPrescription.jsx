import React from "react";
import "../../assets/adminstyle/addashboard.css"; 

function PrescriptionAdmin() {
  // Sample dummy data (static) for UI only
  const prescriptions = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      file_url: "#",
      status: "Pending",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      file_url: "#",
      status: "Approved",
    },
    {
      id: 3,
      name: "Mark Cruz",
      email: "mark@example.com",
      file_url: "#",
      status: "Rejected",
    },
  ];

  return (
    <div className="admin-dashboard">
      {/* Overlay */}
      <div id="sidebar-overlay" className="overlay w-100 vh-100 position-fixed d-none"></div>

      {/* Main Section */}
      <div className="col-md-9 col-lg-10 ms-md-auto px-0">
        <main className="p-4 min-vh-100">
          {/* Header Section */}
          <section className="mb-4">
            <h2 className="fw-bold">Prescription Management</h2>
            <p className="text-muted">Review, approve, or reject uploaded prescriptions.</p>
          </section>

          {/* Dashboard Summary Cards */}
          <section className="row mb-4">
            <div className="col-md-6 col-lg-4">
              <article className="p-4 rounded shadow-sm border-left mb-4 bg-white">
                <div className="d-flex align-items-center">
                  <span className="bi bi-clock-history h5 me-2"></span>
                  <h5>Pending: 1</h5>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="p-4 rounded shadow-sm border-left mb-4 bg-white">
                <div className="d-flex align-items-center">
                  <span className="bi bi-check-circle h5 me-2 text-success"></span>
                  <h5>Approved: 1</h5>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="p-4 rounded shadow-sm border-left mb-4 bg-white">
                <div className="d-flex align-items-center">
                  <span className="bi bi-x-circle h5 me-2 text-danger"></span>
                  <h5>Rejected: 1</h5>
                </div>
              </article>
            </div>
          </section>

          {/* Prescription Table */}
          <section className="mt-4">
            <div className="table-responsive bg-white p-3 rounded shadow-sm">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Patient Name</th>
                    <th>Email</th>
                    <th>Prescription File</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {prescriptions.map((pres) => (
                    <tr key={pres.id}>
                      <td>{pres.id}</td>
                      <td>{pres.name}</td>
                      <td>{pres.email}</td>
                      <td>
                        <a
                          href={pres.file_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary"
                        >
                          View File
                        </a>
                      </td>
                      <td>
                        <span
                          className={`badge px-3 py-2 ${
                            pres.status === "Approved"
                              ? "bg-success"
                              : pres.status === "Rejected"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {pres.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-success btn-sm me-2">
                          Approve
                        </button>
                        <button className="btn btn-danger btn-sm me-2">
                          Reject
                        </button>
                        <button className="btn btn-secondary btn-sm">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default PrescriptionAdmin;
