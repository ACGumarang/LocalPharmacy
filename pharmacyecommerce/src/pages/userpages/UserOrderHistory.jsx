import React, { useEffect, useState } from "react";
import "../../assets/userstyle/userorderhistory.css"; 
import { useNavigate } from "react-router-dom";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = sessionStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    setIsLoggedIn(true);
    fetchOrders(loggedInUser);
  }, []);

  const fetchOrders = async (username) => {
    try {
      const response = await fetch(
        `https://sheetdb.io/api/v1/61vy4gfmjolzn/search?sheet=Orders&username=${encodeURIComponent(
          username
        )}`
      );
      const data = await response.json();
      setOrders(Array.isArray(data) ? data.reverse() : []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "pending";
      case "completed":
        return "completed";
      case "cancelled":
        return "cancelled";
      default:
        return "other";
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="orders-container not-logged-in">
        <h2>Please Log In to View Your Orders</h2>
        <button onClick={() => navigate("/")}>Return Home</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="orders-container loading">
        <p>Loading your orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container empty">
        <h2>No Orders Found</h2>
        <p>
          It looks like you haven’t placed any orders yet.  
          Go ahead and explore our products!
        </p>
        <button onClick={() => navigate("/ProductCategory")}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.orderid} className="order-card">
            <div className="order-header">
              <h3>Order #{order.orderid}</h3>
              <span className={`status-badge ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <div className="order-body">
              <p><strong>Date:</strong> {order.orderdate}</p>
              <p><strong>Total:</strong> ₱{parseFloat(order.totalamt).toFixed(2)}</p>
              <p><strong>Payment:</strong> {order.paymentmethod}</p>
              <details>
                <summary>View Products</summary>
                <p className="product-list">{order.products}</p>
              </details>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
