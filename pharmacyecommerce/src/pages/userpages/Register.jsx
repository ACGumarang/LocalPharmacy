import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import "../../assets/userstyle/login.css";
import registerImg from "../../assets/images/registratrionside.png";
import Login from "../../pages/userpages/Login.jsx";

export default function Register() {
  const sheetdbUrl ="https://sheetdb.io/api/v1/61vy4gfmjolzn?sheet=Users";
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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
  });

        const navigate = useNavigate();

      useEffect(() => {
        const loggedInUser = sessionStorage.getItem("loggedInUser");
        if (loggedInUser) {
          navigate("/");
        }
      }, [navigate]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleRegister = async (e) => {
  e.preventDefault();

  const {
    firstname,
    lastname,
    email,
    phone,
    address,
    dob,
    password,
    passwordConfirmation,
  } = formData;

  if (!firstname || !lastname || !email || !password) {
    setRegisterMessage("Please fill out all required fields.");
    return;
  }

  if (password !== passwordConfirmation) {
    setRegisterMessage("Passwords do not match.");
    return;
  }

  if (password.length < 6) {
    setRegisterMessage("Password must be at least 6 characters long.");
    return;
  }

  try {
    const existingRes = await fetch(sheetdbUrl);
    const existingUsers = await existingRes.json();

    const emailExists = existingUsers.some(
      (user) => user.email?.toLowerCase() === email.toLowerCase()
    );
    const phoneExists = existingUsers.some((user) => user.phone === phone);

    if (emailExists || phoneExists) {
      setRegisterMessage("This email or phone number is already registered.");
      return;
    }

    // Add username as email
    const username = email;

    const res = await fetch(sheetdbUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [
          {
            username,
            firstname,
            lastname,
            email,
            phone,
            address,
            dob,
            password,
            role: "user",
          },
        ],
      }),
    });

   if (res.ok) {
  setRegisterMessage("Registered successfully!");
  setTimeout(() => {
    setRegisterMessage(""); 
    setShowLogin(true);     
  }, 1500);
    }else {
      setRegisterMessage("Failed to register. Please try again.");
    }
  } catch (err) {
    console.error("Registration error:", err);
    setRegisterMessage("Something went wrong. Please try again later.");
  }
};

  return (
    <>
      <div className="container">
        <div className="row py-5 mt-4 align-items-center">
          {/* --- Left Side --- */}
          <div className="col-md-5 pr-lg-5 mb-5 mb-md-0">
            <img
              src={registerImg}
              alt="Register illustration"
              className="img-fluid mb-3 d-none d-md-block"
            />
            <h1>Create Your Pharmacy Account</h1>
            <p className="font-italic text-muted mb-2">
              Join our online pharmacy to enjoy faster prescriptions, refills,
              and home delivery of your medications.
            </p>
            <p className="font-italic text-muted mb-2">
              Track your orders, save your medical details, and receive
              personalized recommendations from licensed pharmacists.
            </p>
            <p className="font-italic text-muted">
              Your health, privacy, and safety are our top priorities.
            </p>
          </div>

          {/* --- Registration Form --- */}
          <div className="col-md-7 col-lg-6 ml-auto">
            <form onSubmit={handleRegister}>
              <div className="row">
                {/* First & Last Name */}
                <div className="col-lg-6 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-user text-muted"></i>
                    </span>
                    <input
                      type="text"
                      name="firstname"
                      placeholder="First Name"
                      value={formData.firstname}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                <div className="col-lg-6 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-user text-muted"></i>
                    </span>
                    <input
                      type="text"
                      name="lastname"
                      placeholder="Last Name"
                      value={formData.lastname}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="col-lg-12 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-envelope text-muted"></i>
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="col-lg-12 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-phone text-muted"></i>
                    </span>
                    <select
                      name="countryCode"
                      style={{ maxWidth: "90px" }}
                      className="form-select border-start-0 border-end-0 text-muted"
                      onChange={handleChange}
                    >
                      <option value="+63">+63</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+61">+61</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="col-lg-12 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-home text-muted"></i>
                    </span>
                    <input
                      type="text"
                      name="address"
                      placeholder="Complete Address"
                      value={formData.address}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Birthday */}
                <div className="col-lg-12 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-calendar text-muted"></i>
                    </span>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="col-lg-6 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-lock text-muted"></i>
                    </span>
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="col-lg-6 mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="fa fa-lock text-muted"></i>
                    </span>
                    <input
                      type="password"
                      name="passwordConfirmation"
                      placeholder="Confirm Password"
                      value={formData.passwordConfirmation}
                      onChange={handleChange}
                      className="form-control border-start-0 shadow-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="form-group col-lg-12 mx-auto mb-0">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block py-2 w-100"
                  >
                    <span className="fw-bold">Sign up</span>
                  </button>
                  {registerMessage && (
                    <p className="text-center mt-2 text-muted">{registerMessage}</p>
                  )}
                </div>

                {/* Already Registered */}
                  <div className="text-center w-100 mt-3">
                    <p className="text-muted fw-semibold">
                      Already have an account?
                      <button
                        type="button"
                        className="login-link ms-2"
                        onClick={() => setShowLogin(true)}
                      >
                        Login here
                      </button>
                    </p>
                  </div>

              </div>
            </form>
          </div>
        </div>
      </div>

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
