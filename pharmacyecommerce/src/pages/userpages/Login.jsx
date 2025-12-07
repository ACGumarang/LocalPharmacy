import React, { useState } from "react";
import "../../assets/userstyle/login.css";

const Login = ({ onLoginSuccess, closeModal }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `https://sheetdb.io/api/v1/61vy4gfmjolzn/search?sheet=Users&username=${username}&password=${password}`
      );
      const data = await response.json();

      if (data.length > 0) {
        const user = data[0]; 

        // Save all user info for later use
        sessionStorage.setItem("loggedInUser", user.username);
        sessionStorage.setItem("firstName", user.firstname);
        sessionStorage.setItem("lastName", user.lastname);
        sessionStorage.setItem("email", user.email);
        sessionStorage.setItem("address", user.address);
        sessionStorage.setItem("phone", user.phone);
        sessionStorage.removeItem("loggedInAdmin");

        // Notify Navbar
        if (onLoginSuccess) onLoginSuccess();
        if (closeModal) closeModal();
      } else {
        setLoginMessage("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setLoginMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="form" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h1>Welcome Back!</h1>
          <h6>Sign in with your account</h6>
           <button className="close-btn" onClick={closeModal}>
            <i className="fa-solid fa-xmark"></i></button>
        </div>

        <div className="form-content">
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username/Email</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <i className="fa-solid fa-user icon"></i>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <i
                className={`fa-solid ${
                  showPassword ? "fa-eye" : "fa-eye-slash"
                } icon password-toggle`}
                onClick={togglePassword}
              ></i>
            </div>

            {loginMessage && (
              <p className="error-message text-danger mt-2">{loginMessage}</p>
            )}

            <div className="form-group">
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </div>

            <p className="signup-text text-center mt-3">
              Don’t have an account?{" "}
              <a href="/Register" className="login-link">
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
