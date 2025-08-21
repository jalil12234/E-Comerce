import React, { useState, useEffect } from 'react';
import './AutoSlider.css';

const slides = [
  {
    id: 1,
    title: "Summer Collection",
    description: "Discover the latest trends in fashion.",
    image: "/slide1.jpg"
  },
  {
    id: 2,
    title: "Electronics Sale",
    description: "Up to 50% off on gadgets and more.",
    image: "/slide2.png"
  },
  {
    id: 3,
    title: "Home Essentials",
    description: "Decor, furniture, and more at great prices.",
    image: "/slide3.jpg"
  }
];

const AutoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <div className="slide" key={slides[currentSlide].id}>
        <div className="slide-text">
          <h2>{slides[currentSlide].title}</h2>
          <p>{slides[currentSlide].description}</p>
        </div>
        <div className="slide-image">
          <img src={slides[currentSlide].image} alt="Slide" />
        </div>
      </div>

      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={currentSlide === index ? "dot active" : "dot"}
            onClick={() => setCurrentSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default AutoSlider;
