import React from "react";
import "./SignupForm.css";
import { FcGoogle } from "react-icons/fc";
import Footer from "../Footer/Footer";
const SignUpSection = () => {
  return (
    <>
    <div className="signup-container">
      {/* Left Column */}
      <div className="signup-left"></div>

      {/* Right Column */}
      <div className="signup-right">
        <h2>Create an Account</h2>
        <p>Enter your details below</p>

        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Phone Number" />
          <input type="password" placeholder="Password" />

          <button type="submit" className="create-btn">Create Account</button>
          <button type="button" className="google-btn">
  <FcGoogle style={{ marginRight: "8px", fontSize: "20px" }} />
  Sign up with Google
</button>


          <p className="login-text">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default SignUpSection;
