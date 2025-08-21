import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Footer from '../components/Footer/Footer';
const Contact = () => {
  return (
    <>
    <div className="contact-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span> <span>/</span> <span className="active">Contact</span>
      </div>

      <div className="contact-content">
        {/* Left Side */}
        <div className="contact-info">
          {/* Call to Us */}
          <div className="info-card">
            <div className="icons">
              <FaPhoneAlt />
            </div>
            <div>
              <h3>Call To Us</h3>
              <p>We are available 24/7, 7 days a week.</p>
              <p>Phone: +8801611112222</p>
            </div>
          </div>

          <hr />

          {/* Write to Us */}
          <div className="info-card">
            <div className="icons">
              <FaEnvelope />
            </div>
            <div>
              <h3>Write To Us</h3>
              <p>Fill out our form and we will contact you within 24 hours.</p>
              <p>
                Emails: <a href="mailto:customer@exclusive.com">customer@exclusive.com</a>
              </p>
              <p>
                Emails: <a href="mailto:support@exclusive.com">support@exclusive.com</a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Your Name *" />
            <input type="email" placeholder="Your Email *" />
            <input type="text" placeholder="Your Phone *" />
          </div>
          <textarea placeholder="Your Message"></textarea>
          <button className="send-btn">Send Message</button>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default Contact;
