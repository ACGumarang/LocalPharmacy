import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../assets/userstyle/navbar.css";
import Login from "../../pages/userpages/Login.jsx";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = sessionStorage.getItem("loggedInUser");
    setIsLoggedIn(!!loggedInUser);
  }, []);

  useEffect(() => {
  // Update cart badge when cart changes
  const updateCartCount = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(existingCart.length);
  };

  updateCartCount(); 

  
  window.addEventListener("cartUpdated", updateCartCount);

  //kapag may multiple tab na nakabukas ung user
  window.addEventListener("storage", updateCartCount);

  return () => {
    window.removeEventListener("cartUpdated", updateCartCount);
    window.removeEventListener("storage", updateCartCount);
  };
  }, []);


  const handleLogout = () => {
    sessionStorage.removeItem("loggedInUser");
    setIsLoggedIn(false);
    navigate("/");
  };

 
  const userDropdownItems = isLoggedIn ? (
    <>
      <li><Link className="dropdown-item" to="/OrderHistory">My Orders</Link></li>
      <li><hr className="dropdown-divider" /></li>
      <li>
        <button className="dropdown-item text-danger" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  ) : (
    <>
      <li>
        <button className="dropdown-item" onClick={() => setShowLogin(true)}>
          Log In
        </button>
      </li>
      <li><Link className="dropdown-item" to="/Register">Register</Link></li>
      <li><hr className="dropdown-divider" /></li>
      <li><Link className="dropdown-item" to="/AdminLogin">Admin</Link></li>
    </>
  );

  return (
    <>
      <nav className="navbar navbar-expand-lg custom-nav sticky-top">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link className="navbar-brand custom-navbar-brand" to="/">
            La Louresa Farmacia
          </Link>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  <span className="d-inline d-lg-none"><i className="uil uil-estate"></i></span>
                  Home
                </Link>
              </li>

              <li className="nav-item dropdown">
                <Link className="nav-link " to="/ProductCategory" role="button"  aria-expanded="false">
                  <span className="d-inline d-lg-none"><i className="uil uil-prescription-bottle"></i></span>
                  Products
                </Link>
            
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="https://docs.google.com/forms/d/e/1FAIpQLSdy83wZy3N7WPwfxTlObBNakKqOJSAXbWD2RMzpveXQzMaM1w/viewform?usp=dialog">
                  <i className="uil uil-file-medical"></i>
                  <span className="d-inline d-lg-none">Prescription</span>
                </Link>
              </li>

              <li className="nav-item position-relative">
                <Link className="nav-link cart-link" to="/CartPage">
                  <i className="uil uil-shopping-bag"></i>
                  <span className="d-inline d-lg-none">Cart</span>

                  {/* Cart Counter Badge */}
                  {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>
              </li>


               {isLoggedIn && (
                  <li className="nav-item d-flex align-items-center mx-2 text-white d-none d-lg-flex">
                    
                    <span>Welcome back, {sessionStorage.getItem("firstName")}!</span>
                  </li>
                )}



              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="uil uil-user"></i>
                  <span className="d-inline d-lg-none">User</span>
                </Link>
                <ul className="dropdown-menu dropdown-menu-end">
                  {userDropdownItems}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
 {showLogin && (
  <>
    {/* render modal directly */}
    <Login
      onLoginSuccess={() => setIsLoggedIn(true)}
      closeModal={() => setShowLogin(false)}
    />
    <div
      className="modal-backdrop fade show"
      onClick={() => setShowLogin(false)}
    ></div>
  </>
)}


    </>
  );
}

export default Navbar;
