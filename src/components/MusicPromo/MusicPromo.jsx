import React from 'react';
import './MusicPromo.css';

const MusicPromo = () => {
  return (
    <div className="music-promo">
      <div className="promo-text">
        <p className="category">Categories</p>
        <h1 className="headline">Enhance Your<br />Music Experience</h1>

        <div className="timer">
          <div className="time-box">
            <span className="time-value">23</span>
            <span className="time-label">Hours</span>
          </div>
          <div className="time-box">
            <span className="time-value">05</span>
            <span className="time-label">Days</span>
          </div>
          <div className="time-box">
            <span className="time-value">59</span>
            <span className="time-label">Minutes</span>
          </div>
          <div className="time-box">
            <span className="time-value">35</span>
            <span className="time-label">Seconds</span>
          </div>
        </div>

        <button className="buy-btn">Buy Now!</button>
      </div>

      <div className="promo-image">
        <img src="/speaker2.png" alt="JBL Speaker" />
      </div>
    </div>
  );
};

export default MusicPromo;
