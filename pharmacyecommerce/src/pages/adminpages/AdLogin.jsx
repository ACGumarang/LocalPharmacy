import React, { useState } from "react";
import "../../assets/adminstyle/adlogin.css";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();
  const [loginMessage, setLoginMessage] = useState("");
  const [adminuser, setUsername] = useState("");
  const [adminpass, setPassword] = useState("");

  const sheetdbUrl = "https://sheetdb.io/api/v1/61vy4gfmjolzn";

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${sheetdbUrl}/search?sheet=Admins&adminuser=${adminuser}&adminpass=${adminpass}`
      );
      const data = await response.json();

      console.log("Fetched data:", data);

      if (Array.isArray(data) && data.length > 0) {
        sessionStorage.removeItem("loggedInUser"); // remove user session
        sessionStorage.setItem("loggedInAdmin", adminuser); // new key for admin

        console.log(" Admin login success, redirecting...");
        navigate("/admin/dashboard", { replace: true });


      } else {
        setLoginMessage("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setLoginMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <form id="login-form" onSubmit={handleLogin}>
      <h1>Admin</h1>

      <div className="input email">
        <input
          type="text"
          placeholder=" "
          value={adminuser}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label>Admin</label>
      </div>

      <div className="input password">
        <input
          type="password"
          placeholder=" "
          value={adminpass}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label>Password</label>
      </div>

      <button type="submit">
        <span>Login</span>
      </button>

      {loginMessage && <p className="login-message">{loginMessage}</p>}
    </form>
  );
}

export default AdminLogin;
