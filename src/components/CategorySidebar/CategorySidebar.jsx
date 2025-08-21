import React, { useState } from 'react';
import './CategorySidebar.css';
import AutoSlider from '../AutoSlider/AutoSlider';

const CategorySidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (category) => {
    setOpenDropdown(openDropdown === category ? null : category);
  };

  return (
    <div className="category-container">
      <div className="category-left">
        <ul>
          <li>
            <div className="category-title" onClick={() => toggleDropdown("women")}>
              <span className="icon">
                {openDropdown === "women" ? (
                  <i className="fa-solid fa-chevron-down"></i>
                ) : (
                  <i className="fa-solid fa-chevron-right"></i>
                )}
              </span>
              Women’s Fashion
            </div>
            <ul className={`dropdown ${openDropdown === "women" ? "show" : ""}`}>
              <li>Shoes</li>
              <li>Purses</li>
              <li>Accessories</li>
            </ul>
          </li>

          <li>
            <div className="category-title" onClick={() => toggleDropdown("men")}>
              <span className="icon">
                {openDropdown === "men" ? (
                  <i className="fa-solid fa-chevron-down"></i>
                ) : (
                  <i className="fa-solid fa-chevron-right"></i>
                )}
              </span>
              Men’s Fashion
            </div>
            <ul className={`dropdown ${openDropdown === "men" ? "show" : ""}`}>
              <li>Shoes</li>
              <li>Watches</li>
              <li>Wallets</li>
            </ul>
          </li>

          <li>Electronics</li>
          <li>Home & Lifestyle</li>
          <li>Medicine</li>
          <li>Sports & Outdoor</li>
          <li>Baby’s & Toys</li>
          <li>Groceries & Pets</li>
          <li>Health & Beauty</li>
        </ul>
      </div>

      <div className="category-right">
        <AutoSlider />
      </div>
    </div>
  );
};

export default CategorySidebar;
