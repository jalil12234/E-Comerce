import React from 'react';
import './FeaturedSection.css';

const FeaturedSection = () => {
  return (
    <div className="featured-container">
       <div className="today">
        <img src="/Rectangle.png" alt="Today" height="40px" />
        <p>Featured</p>
      </div>
      <h3 className="sub-heading">New Arrival</h3>

      <div className="content-row">
        {/* Left Column */}
        <div className="left-column">
          <div className="background-card">
        <div className="overlay-text">PlayStation 5</div>
          <div className="text">Black and White version of the ps5 <br /> coming out on Sale</div>
         <div className="desc">Shop Now </div>
          
          </div>
        </div>

        {/* Right Column */}
        <div className="right-column">
          {/* Top Full Block */}
          <div className="top-block">
            <img src="/woman.png" alt="Top Product" />
         <div className="overlay-text2">Women's Collections</div>
          <div className="text2">Featured women's collection that <br />gave you another vibe</div>
         <div className="desc2">Shop Now </div>
          </div>

          {/* Bottom Two Blocks */}
          <div className="bottom-blocks">
            <div className="small-block">
              <img src="/frame 686.png" alt="Product 1" />
               <div className="overlay-text3">Speakers</div>
          <div className="text3">Amazon Wireless Speakers</div>
         <div className="desc3">Shop Now </div>
          
            </div>
            <div className="small-block">
              <img src="/frame 687.png" alt="Product 2" />
                <div className="overlay-text3">Perfume</div>
          <div className="text3">GUCCI INTENSE OUD EDP</div>
         <div className="desc3">Shop Now </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
