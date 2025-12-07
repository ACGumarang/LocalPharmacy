import React, { useEffect, useState } from "react";
import "../../assets/adminstyle/latestorders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const SHEETDB_URL = "https://sheetdb.io/api/v1/61vy4gfmjolzn?sheet=Orders";

  useEffect(() => {
    fetchOrders();
  }, []);

  //  Fetch all orders
  const fetchOrders = async () => {
    try {
      const resp = await fetch(SHEETDB_URL);
      const data = await resp.json();
      const formatted = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : [];
      setOrders(formatted);
      setFilteredOrders(formatted);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  // Search filter
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = orders.filter(
      (o) =>
        o.fullname?.toLowerCase().includes(term) ||
        o.email?.toLowerCase().includes(term) ||
        o.status?.toLowerCase().includes(term)
    );
    setFilteredOrders(filtered);
  };


    const handleActionChange = async (orderid, newAction) => {
      let newStatus = "";

      if (newAction === "Mark as Processing") newStatus = "Processing";
      else if (newAction === "Mark as Completed") newStatus = "Completed";
      else if (newAction === "Cancel Order") newStatus = "Cancelled";
      else newStatus = "Pending";

      try {
        // Instant UI update
        setFilteredOrders((prev) =>
          prev.map((order) =>
            order.orderid === orderid
              ? { ...order, action: newAction, status: newStatus }
              : order
          )
        );

        await fetch(
          // Change api when needed
          `https://sheetdb.io/api/v1/61vy4gfmjolzn/orderid/${orderid}?sheet=Orders`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              data: [{ status: newStatus, action: newAction }],
            }),
          }
        );

        console.log(` Order ${orderid} updated to: ${newStatus}`);
      } catch (error) {
        console.error(" Error updating order:", error);
        alert("Failed to update order. Please try again.");
      }
    };

  return (
    <div className="latest-orders">
      <div className="col-md-9 col-lg-10 ms-md-auto px-0">
        <div className="orders-header">
          <h2>Customer Orders</h2>
          <p>Manage and update all placed orders below.</p>
        </div>

        {/* Search Bar */}
        <div className="orders-toolbar">
          <input
            type="text"
            className="search-bar"
            placeholder="Search by name, email, or status..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        {loading ? (
          <p className="no-orders">Loading orders...</p>
        ) : !Array.isArray(filteredOrders) || filteredOrders.length === 0 ? (
          <p className="no-orders">No orders found.</p>
        ) : (
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Products</th>
                  <th>Total (₱)</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order, index) => (
                  <tr key={index}>
                    <td>{order.orderid}</td>
                    <td>{order.fullname}</td>
                    <td>{order.email}</td>
                    <td>{order.phone}</td>
                    <td>{order.address}</td>
                    <td>{order.products}</td>
                    <td>{order.totalamt}</td>
                    <td>{order.paymentmethod}</td>
                    <td>{order.orderdate}</td>

                    {/* STATUS BADGE */}
                    <td>
                      <span
                        className={`status-badge ${
                          order.status === "Completed"
                            ? "status-completed"
                            : order.status === "Processing"
                            ? "status-processing"
                            : order.status === "Pending"
                            ? "status-pending"
                            : "status-cancelled"
                        }`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>

                    {/* ACTION DROPDOWN */}
                    <td>
                      <select
                        className="status-dropdown"
                        value={order.action || ""}
                        onChange={(e) =>
                          handleActionChange(order.orderid, e.target.value)
                        }
                      >
                        <option value="">Select Action</option>
                        <option value="Mark as Processing">
                          Mark as Processing
                        </option>
                        <option value="Mark as Completed">
                          Mark as Completed
                        </option>
                        <option value="Cancel Order">Cancel Order</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
