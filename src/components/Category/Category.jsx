import React, { useRef } from 'react';
import './Category.css';

export const products = [
  { id: 1, image: "/Category-Phone.png" },
  { id: 2, image: "/Category-Comp.png" },
  { id: 3, image: "/Category-Watch.png" },
  { id: 4, image: "/Category-hp.png" },
  { id: 5, image: "/Category-Game.png" },
  { id: 6, image: "/Category-Phone.png" },
  { id: 7, image: "/Category-Comp.png" },
  { id: 8, image: "/Category-hp.png" },
];

const Category = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -sliderRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: sliderRef.current.clientWidth, behavior: 'smooth' });
    }
  };

  return (
    <div className="product-section">
      <div className="today">
        <img src="/Rectangle.png" alt="Today" height="40px" />
        <p>Categories</p>
      </div>

      <div className="heading-with-timer">
        <h2>Browse By Category</h2>
      </div>

      <div className="slider-controls">
        <button onClick={scrollLeft} className="arrow-btn">⬅</button>
        <button onClick={scrollRight} className="arrow-btn">➡</button>
      </div>

      <div className="product-slider" ref={sliderRef}>
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={`Category ${item.id}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
