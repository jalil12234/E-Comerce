import React from 'react';
import './InfoSection.css'; // create this file

const InfoSection = () => {
  return (
    <div className="info-wrapper">
      <div className="info-container">
        <div className="info-box">
          <img src="/Services.png" alt="icon" />
          <p className="info-title">Free and Fast Delivery</p>
          <p className="info-text">Free Delivery for all Orders Over 140$</p>
        </div>
        <div className="info-box">
          <img src="/C.png" alt="icon" />
          <p className="info-title">24/7 Customer Service</p>
          <p className="info-text">Friendly 24/7 Customer Support </p>
        </div>
        <div className="info-box">
          <img src="/money.png" alt="icon" />
          <p className="info-title">Money Back Guarantee</p>
          <p className="info-text">We rerun money within 30 days</p>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
