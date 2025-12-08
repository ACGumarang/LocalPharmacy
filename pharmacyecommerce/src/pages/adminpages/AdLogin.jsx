import React, { useState } from "react";
import "../../assets/adminstyle/adlogin.css";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosConfig"; // Use the same axios config

function AdminLogin() {
  const navigate = useNavigate();
  const [loginMessage, setLoginMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    adminuser: "",
    adminpass: ""
  });

 const handleLogin = async (e) => {
  e.preventDefault();

  // Validation
  if (!formData.adminuser.trim() || !formData.adminpass.trim()) {
    setLoginMessage("Please enter both username and password");
    return;
  }

  setIsLoading(true);
  setLoginMessage("");

  try {
    // Call PHP backend
    const { data } = await api.post("/admin_login.php", formData);

    if (data.success) {
      // Clear any existing user session
      sessionStorage.removeItem("loggedInUser");
      sessionStorage.removeItem("userId");
      sessionStorage.removeItem("userEmail");
      
      // Set admin session - UPDATE THESE LINES:
      sessionStorage.setItem("loggedInAdmin", JSON.stringify(data.admin));
      sessionStorage.setItem("adminId", data.admin.id);
      sessionStorage.setItem("adminUsername", data.admin.username);
      sessionStorage.setItem("isAdmin", "true");
      
      console.log("Admin login successful, redirecting...");
      
      // REPLACE THIS LINE:
      // navigate("/admin/dashboard", { replace: true });
      
      // WITH THIS:
      window.location.href = "/admin/dashboard";
      
    } else {
      setLoginMessage(data.message || "Invalid credentials");
    }
  } catch (error) {
    console.error("Login error:", error);
    
    if (error.response) {
      // Server responded with error
      setLoginMessage(error.response.data?.message || "Server error");
    } else if (error.request) {
      // No response received
      setLoginMessage("Cannot connect to server. Check if backend is running.");
    } else {
      // Other errors
      setLoginMessage("Something went wrong. Please try again.");
    }
  } finally {
    setIsLoading(false);
  }
};
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (loginMessage) setLoginMessage("");
  };

  return (
    <div className="admin-login-container">
      <form id="login-form" onSubmit={handleLogin}>
        <h1>Admin</h1>
       

        <div className="input email">
          <input
            type="text"
            name="adminuser"
            placeholder=" "
            value={formData.adminuser}
            onChange={handleInputChange}
            disabled={isLoading}
          />
          <label>Admin Username</label>
        </div>

        <div className="input password">
          <input
            type="password"
            name="adminpass"
            placeholder=" "
            value={formData.adminpass}
            onChange={handleInputChange}
            disabled={isLoading}
          />
          <label>Password</label>
        </div>

        <button type="submit" disabled={isLoading}>
          <span>
            {isLoading ? (
              <>
                <span className="spinner"></span> Logging in...
              </>
            ) : "Login"}
          </span>
        </button>



        {loginMessage && (
          <div className={`login-message ${loginMessage.includes("successful") ? "success" : "error"}`}>
            {loginMessage}
          </div>
        )}
      </form>
    </div>
  );
}

export default AdminLogin;
