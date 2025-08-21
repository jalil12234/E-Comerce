import React, { useRef, useState, useEffect } from 'react';
import './ProductSlider.css';
import { useWishlist } from '../Wishlist/WishlistContext.jsx';
import { useNavigate } from 'react-router-dom'; // ✅ Import useNavigate

export const products = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", price: 120, originalPrice: 160, discount: 40, rating: 4.5, reviews: 88, image: "/gamepad.png" },
  { id: 2, name: "AK-900 Wired Keyboard", price: 960, originalPrice: 1160, discount: 35, rating: 4.4, reviews: 75, image: "/keyboard.png" },
  { id: 3, name: "IPS LCD Gaming Monitor", price: 370, originalPrice: 400, discount: 30, rating: 4.4, reviews: 99, image: "/monitor.png" },
  { id: 4, name: "S-Shaped Ergonomic Office Chair", price: 45, originalPrice: 400, discount: 10, rating: 4.4, reviews: 99, image: "/chair.png" },
  { id: 5, name: "HAVIT HV-G92 Gamepad", price: 120, originalPrice: 160, discount: 40, rating: 4.5, reviews: 88, image: "/gamepad.png" },
  { id: 6, name: "AK-900 Wired Keyboard", price: 960, originalPrice: 1160, discount: 35, rating: 4.4, reviews: 75, image: "/keyboard.png" },
  { id: 7, name: "IPS LCD Gaming Monitor", price: 370, originalPrice: 400, discount: 30, rating: 4.4, reviews: 99, image: "/monitor.png" },
  { id: 8, name: "S-Shaped Ergonomic Office Chair", price: 45, originalPrice: 400, discount: 10, rating: 4.4, reviews: 99, image: "/chair.png" },
];

const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 3);

const ProductSection = () => {
  const [timeLeft, setTimeLeft] = useState({});
  const sliderRef = useRef(null);
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate(); // ✅ Now it's defined

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = targetDate - now;
    if (difference > 0) {
      setTimeLeft({
        days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0'),
      });
    } else {
      setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
    }
  };

  useEffect(() => {
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollLeft = () => sliderRef.current?.scrollBy({ left: -sliderRef.current.clientWidth, behavior: 'smooth' });
  const scrollRight = () => sliderRef.current?.scrollBy({ left: sliderRef.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="product-section">
      <div className="today">
        <img src="/Rectangle.png" alt="Today" height={'40px'} /> <p>Today's</p>
      </div>
      <div className="heading-with-timer">
        <h2>Flash Sales</h2>
        <div className="countdown">
          <div className="time-values">
            {timeLeft.days} <span>:</span> {timeLeft.hours} <span>:</span> {timeLeft.minutes} <span>:</span> {timeLeft.seconds}
          </div>
          <div className="time-labels">
            <span style={{ paddingRight: '08px' }}>Days</span>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ paddingRight: '10px' }}>Hours</span>
            &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ paddingRight: '12px' }}>Min</span>
            &nbsp;&nbsp;&nbsp;&nbsp;<span>Sec</span>
          </div>
        </div>
      </div>

      <div className="slider-controls">
        <button onClick={scrollLeft} className="arrow-btn">⬅</button>
        <button onClick={scrollRight} className="arrow-btn">➡</button>
      </div>

      <div className="product-slider" ref={sliderRef}>
        {products.map((shoe) => (
          <div className="product-card" key={shoe.id}>
            <div className="product-image">
              <img src={shoe.image} alt={shoe.name} />
              <div className="image-icons">
                <i
                  className="fas fa-heart"
                  style={{ cursor: 'pointer', color: '#black' }}
                  onClick={() => {
                    addToWishlist(shoe);
                    navigate("/wishlist"); // ✅ navigate after adding
                  }}
                ></i>
                <i className="fas fa-eye"></i>
              </div>
            </div>
            <h3>{shoe.name}</h3>
            <div className="price">
              <p>${shoe.price}</p>
              <p style={{ color: '#000000', textDecoration: 'line-through' }}>${shoe.originalPrice}</p>
            </div>
            <div className="rating">
              <span className="star">&#9733;</span>
              <span className="star">&#9733;</span>
              <span className="star">&#9733;</span>
              <span className="star">&#9733;</span>
              <span className="star inactive">&#9733;</span>
              <span className="rating-value">(4.0)</span>
            </div>
          </div>
        ))}
      </div>
      <button className="productbtn">View All Products</button>
    </div>
  );
};

export default ProductSection;
