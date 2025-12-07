import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const LatestOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const SHEETDB_URL = "https://sheetdb.io/api/v1/61vy4gfmjolzn?sheet=Orders";

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); 
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch(SHEETDB_URL);
      const data = await res.json();
      const formatted = Array.isArray(data) ? data : data?.data || [];

      // Exclude completed orders and get last 5 recent ones
      const latest = formatted
        .filter((o) => o.status !== "Completed")
        .slice(-5)
        .reverse();

      setOrders(latest);
    } catch (error) {
      console.error("Error fetching latest orders:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-4 bg-white p-4 rounded shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Latest Orders</h5>
        <Link to="/admin/orders" className="btn btn-sm btn-outline-primary">
          View All
        </Link>
      </div>

      {loading ? (
        <p>Loading latest orders...</p>
      ) : orders.length === 0 ? (
        <p>No recent pending or processing orders.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total (₱)</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, index) => (
                <tr key={index}>
                  <td>{o.orderid}</td>
                  <td>{o.fullname}</td>
                  <td>{o.totalamt}</td>
                  <td>{o.paymentmethod}</td>
                  <td>
                    <span
                      className={`badge ${
                        o.status === "Completed"
                          ? "bg-success"
                          : o.status === "Processing"
                          ? "bg-warning text-dark"
                          : o.status === "Pending"
                          ? "bg-secondary"
                          : "bg-danger"
                      }`}
                    >
                      {o.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default LatestOrders;
