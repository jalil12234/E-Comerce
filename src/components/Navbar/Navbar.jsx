import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaRegUser,
  FaBox,
  FaTimesCircle,
  FaStar,
  FaSignOutAlt,
  FaBars, // hamburger icon
  FaTimes, // close icon
} from "react-icons/fa";
import "./Navbar.css";
import { useWishlist } from "../Wishlist/WishlistContext"; 
import { useCart } from "../Cart/CartContext";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // state for mobile menu
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Ensure fallback to empty array if undefined
  const { cartItems = [] } = useCart() || {};
  const { wishlist = [] } = useWishlist() || {};

  const handletooWishlist = () => {
    navigate("/wishlist");
  };

  const handletooCart = () => {
    navigate("/cart");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="navbar">
      {/* Left - Logo */}
      <div className="navbar-left">
        <h2 className="logo">Exclusive</h2>
      </div>

      {/* Hamburger Icon (Mobile Only) */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Center - Links */}
      <div className={`navbar-center ${menuOpen ? "active" : ""}`}>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : "")}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Signup
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right - Icons */}
      <div className="navbar-right">
        <div className="search-container">
          <input type="text" placeholder="What are you looking for?" />
          <FaSearch />
        </div>

        {/* Wishlist */}
        <Link to="/wishlist" className="wishlist-icon">
          <FaHeart onClick={handletooWishlist} className="heart" />
          {wishlist.length > 0 && (
            <span className="wishlist-count">{wishlist.length}</span>
          )}
        </Link>

        {/* Cart */}
        <div className="cart-icon-wrapper">
          <FaShoppingCart onClick={handletooCart} className="cart-icon" />
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </div>

        {/* User Dropdown */}
        <div className="user-dropdown" ref={dropdownRef}>
          <FaUser className="user-icon" onClick={() => setDropdownOpen(!dropdownOpen)} />
          {dropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-item"><FaRegUser /> Manage My Account</div>
              <div className="dropdown-item"><FaBox /> My Order</div>
              <div className="dropdown-item"><FaTimesCircle /> My Cancellations</div>
              <div className="dropdown-item"><FaStar /> My Reviews</div>
              <div className="dropdown-item"><FaSignOutAlt /> Logout</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
