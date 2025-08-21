import React from "react";
import "./About.css";
import Footer from '../components/Footer/Footer';
const About = () => {
  return (
    <>
    <div className="about-page">
      {/* Our Story Section */}
      <section className="our-story">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by
            a wide range of tailored marketing, data, and service solutions,
            Exclusive has over 1 million products.
          </p>
          <p>
            We believe in delivering quality and building a diverse environment
            for customers from all over the region.
          </p>
        </div>
        <div className="story-image">
          <img src="/Side.png" alt="Our Story" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-card">
          <i className="fa-solid fa-store"></i>
          <h3>10.5k</h3>
          <p>Sellers active on our site</p>
        </div>
        <div className="stat-card ">
          <i className="fa-solid fa-dollar-sign"></i>
          <h3>33k</h3>
          <p>Monthly Product Sale</p>
        </div>
        <div className="stat-card">
          <i className="fa-solid fa-users"></i>
          <h3>45.5k</h3>
          <p>Customer active on our site</p>
        </div>
        <div className="stat-card">
          <i className="fa-solid fa-chart-line"></i>
          <h3>25k</h3>
          <p>Annual gross sale in our site</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="team-member">
          <img src="/Frame 874.png" alt="Tom Cruise" />
          <h4>Tom Cruise</h4>
          <p>Founder & Chairman</p>
          <div className="social-icons">
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>
        <div className="team-member">
          <img src="/Frame 875.png" alt="Emma Watson" />
          <h4>Emma Watson</h4>
          <p>Managing Director</p>
          <div className="social-icons">
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>
        <div className="team-member">
          <img src="/Frame 876.png" alt="Will Smith" />
          <h4>Will Smith</h4>
          <p>Product Designer</p>
          <div className="social-icons">
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="service-card">
          <i className="fa-solid fa-truck"></i>
          <h5>Free and Fast Delivery</h5>
          <p>Free delivery for all orders over $50</p>
        </div>
        <div className="service-card">
          <i className="fa-solid fa-headset"></i>
          <h5>24/7 Customer Service</h5>
          <p>Friendly 24/7 customer support</p>
        </div>
        <div className="service-card">
          <i className="fa-solid fa-rotate-left"></i>
          <h5>Money Back Guarantee</h5>
          <p>We return money within 30 days</p>
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
};

export default About;
