import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/userstyle/login.css";
import api from "../../api/axiosConfig";

const Login = ({ onLoginSuccess, closeModal }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (loginMessage) setLoginMessage("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!formData.email.trim() || !formData.password.trim()) {
      setLoginMessage("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const { data } = await api.post("/login.php", formData);
      
      if (data.success) {
        const user = data.user;

        // Save user info
        sessionStorage.setItem("loggedInUser", JSON.stringify({
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          role: user.role || "user"
        }));

        // Also save individual items for easy access
        sessionStorage.setItem("userId", user.id);
        sessionStorage.setItem("userEmail", user.email);
        sessionStorage.setItem("firstName", user.firstname);
        sessionStorage.setItem("lastName", user.lastname);
        sessionStorage.setItem("userRole", user.role || "user");

        setLoginMessage("Login successful!");

        // Notify parent
        if (onLoginSuccess) onLoginSuccess();

        // Close modal after delay
        setTimeout(() => {
          if (closeModal) closeModal();
          navigate("/");
          // Refresh to update navbar
          window.location.reload();
        }, 1000);

      } else {
        setLoginMessage(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginMessage("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="form" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h1>Welcome Back!</h1>
          <h6>Sign in with your account</h6>
          <button className="close-btn" onClick={closeModal}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="form-content">
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                autoComplete="off"
                required
                disabled={isLoading}
              />
            </div>

            {loginMessage && (
              <div className={`message ${loginMessage.includes("successful") ? "success" : "error"}`}>
                {loginMessage}
              </div>
            )}

            <div className="form-group">
              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>
            </div>

            <p className="text-center mt-3">
              Don't have an account?{" "}
              <button
                type="button"
                className="login-link"
                onClick={() => {
                  if (closeModal) closeModal();
                  navigate("/Register");
                }}
              >
                Sign up
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;