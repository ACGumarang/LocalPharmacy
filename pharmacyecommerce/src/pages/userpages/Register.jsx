import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosConfig";
import "../../assets/userstyle/login.css";
import registerImg from "../../assets/images/registratrionside.png";
import Login from "../../pages/userpages/Login.jsx";

export default function Register() {
  const [showLogin, setShowLogin] = useState(false);
  const [registerMessage, setRegisterMessage] = useState("");
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    password: "",
    passwordConfirmation: "",
    countryCode: "+63",
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("loggedInUser")) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.firstname || !formData.lastname || !formData.email || !formData.password) {
      setRegisterMessage("Please fill out all required fields.");
      return;
    }
    if (formData.password !== formData.passwordConfirmation) {
      setRegisterMessage("Passwords do not match.");
      return;
    }
    if (formData.password.length < 6) {
      setRegisterMessage("Password must be at least 6 characters.");
      return;
    }

    try {
      // Use Axios instead of fetch
      const { data } = await api.post("/register.php", formData);

      if (!data.success) {
        setRegisterMessage(data.message || "Registration failed.");
        return;
      }

      setRegisterMessage("Registered successfully!");

      // Optionally auto-login or show login modal
      setTimeout(() => {
        setRegisterMessage("");
        setShowLogin(true);
      }, 1500);
    } catch (err) {
      console.error("Registration error:", err);
      setRegisterMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="container">
      <div className="row py-5 mt-4 align-items-center">
        {/* Left side image */}
        <div className="col-md-5 pr-lg-5 mb-5 mb-md-0">
          <img src={registerImg} alt="Register illustration" className="img-fluid mb-3 d-none d-md-block" />
          <h1>Create Your Pharmacy Account</h1>
          <p className="font-italic text-muted mb-2">
            Join our online pharmacy for faster prescriptions, refills, and home delivery.
          </p>
        </div>

        {/* Registration Form */}
        <div className="col-md-7 col-lg-6 ml-auto">
          <form onSubmit={handleRegister}>
            <div className="row">
              <div className="col-lg-6 mb-4">
                <input type="text" name="firstname" placeholder="First Name" value={formData.firstname} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-6 mb-4">
                <input type="text" name="lastname" placeholder="Last Name" value={formData.lastname} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-12 mb-4">
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-12 mb-4">
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-12 mb-4">
                <input type="text" name="address" placeholder="Complete Address" value={formData.address} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-12 mb-4">
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-6 mb-4">
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-lg-6 mb-4">
                <input type="password" name="passwordConfirmation" placeholder="Confirm Password" value={formData.passwordConfirmation} onChange={handleChange} className="form-control" />
              </div>

              <div className="col-lg-12 mb-4">
                <button type="submit" className="btn btn-primary w-100">Sign Up</button>
                {registerMessage && <p className="text-center mt-2">{registerMessage}</p>}
              </div>

              <div className="text-center w-100">
                <p>
                  Already have an account?{" "}
                  <button type="button" className="login-link" onClick={() => setShowLogin(true)}>
                    Login here
                  </button>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <>
          <Login onLoginSuccess={() => {}} closeModal={() => setShowLogin(false)} />
          <div className="modal-backdrop fade show" onClick={() => setShowLogin(false)}></div>
        </>
      )}
    </div>
  );
}
