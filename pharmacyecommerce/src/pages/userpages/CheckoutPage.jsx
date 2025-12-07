import React, { useState, useEffect } from "react";
import "../../assets/userstyle/checkout.css";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    phone: "",
    paymentMethod: "Cash on Delivery",
  });

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const totalPrice = storedCart.reduce(
      (sum, item) => sum + parseFloat(item.price || 0) * (item.quantity || 1),
      0
    );
    setTotal(totalPrice);

    const loggedInUser = sessionStorage.getItem("loggedInUser");
    if (loggedInUser) {
      setIsLoggedIn(true);
      fetchUserInfo(loggedInUser);
    }
  }, []);


  const fetchUserInfo = async (username) => {
  setIsLoadingUser(true);
  console.log("Fetching user info for:", username);

  try {
    const response = await fetch(
      `https://sheetdb.io/api/v1/61vy4gfmjolzn/search?sheet=Users&username=${encodeURIComponent(username)}`
    );
    const data = await response.json();
    console.log("Fetched data:", data);

    if (Array.isArray(data) && data.length > 0) {
      const user = data[0];
      setFormData({
        fullName: `${user.firstname || ""} ${user.lastname || ""}`.trim(),
        email: user.email || "",
        address: user.address || "",
        phone: user.phone || "",
        paymentMethod: "Cash on Delivery",
      });
    } else {
      console.warn("No matching user found for:", username);
    }
  } catch (error) {
    console.error("Error fetching user info:", error);
  } finally {
    setIsLoadingUser(false);
  }
};


 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 
 const handleCheckout = async (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    alert(" Your cart is empty!");
    return;
  }

  const loggedInUser = sessionStorage.getItem("loggedInUser");
  const orderType = loggedInUser ? "registered" : "guest";
  const orderId = "ORD-" + Date.now();

  const orderData = {
    orderid: orderId,
    username: loggedInUser || "guest",
    fullname: formData.fullName || "",
    email: formData.email || "",
    address: formData.address || "",
    phone: formData.phone || "",
    paymentmethod: formData.paymentMethod,
    products: cart
      .map((item) => `${item.name} (x${item.quantity || 1})`)
      .join(", "),
    totalamt: total.toFixed(2),
    orderdate: new Date().toLocaleString(),
    status: "Pending",
    type: orderType,
  };

  try {
    const response = await fetch(
      "https://sheetdb.io/api/v1/61vy4gfmjolzn?sheet=Orders",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [orderData] }),
      }
    );

    const result = await response.json();
    console.log("SheetDB response:", result);

    if (response.ok || result.created === 1) {
      alert(" Order successfully submitted!");
      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("storage"));
      navigate("/");
    } else {
      console.error(" Error submitting order:", result);
      alert("There was an error submitting your order.");
    }
  } catch (error) {
    console.error(" Fetch error:", error);
    alert("There was an error submitting your order.");
  }
};



  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <div className="checkout-content">
        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="checkout-img"
                  />
                  <div>
                    <p>{item.name}</p>
                    <p>
                      ₱{parseFloat(item.price).toFixed(2)} ×{" "}
                      {item.quantity || 1}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <h3>Total: ₱{total.toFixed(2)}</h3>
        </div>

        {/* Checkout Form */}
        <form className="checkout-form" onSubmit={handleCheckout}>
          {isLoadingUser ? (
            <p>Loading your information...</p>
          ) : (
            <>
              {!isLoggedIn && (
                <p className="text-muted mb-3">
                  You’re not logged in. Please fill in your details below.
                </p>
              )}

              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <label>Payment Method</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="Credit Card">Credit Card</option>
                <option value="GCash">GCash</option>
              </select>

              <button type="submit" className="checkout-btn mt-3">
                Place Order
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
