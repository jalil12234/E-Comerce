import React, { useState } from "react";
import "./loginForm.css";

import Footer from "../Footer/Footer";

const LoginForm = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [error, setError] = useState("");

  const validateInput = (val) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/; // accepts 10-15 digits

    if (emailRegex.test(val) || phoneRegex.test(val)) {
      setError("");
    } else {
      setError("Please enter a valid email or phone number");
    }
  };

  const handleChange = (e) => {
    const val = e.target.value.trim();
    setEmailOrPhone(val);
    if (val) validateInput(val);
    else setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!error && emailOrPhone) {
      console.log("Form submitted:", { emailOrPhone });
    }
  };

  return (
    <>
      <div className="signup-container">
        {/* Left Column */}
        <div className="signup-left"></div>

        {/* Right Column */}
        <div className="signup-right">
          <h2>Log in to Exclusive</h2>
          <p>Enter your details below</p>

          <form onSubmit={handleSubmit}>
            {/* Email or Phone Field */}
            <input
              type="text"
              placeholder="Email or phone number"
              value={emailOrPhone}
              onChange={handleChange}
            />
            {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

            {/* Password Field */}
            <input type="password" placeholder="Password" />

            {/* Create Account Button */}
            <button type="submit" className="create-btn">
              Log In
            </button>

            
            {/* Login Link */}
            <p className="login-text">
             <a href="/login">Forgot Password?</a>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginForm;
