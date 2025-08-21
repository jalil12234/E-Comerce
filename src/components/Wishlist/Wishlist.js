import React from "react";
import { useWishlist } from "./WishlistContext";
import { FaShoppingCart, FaTrash } from "react-icons/fa";
import "./wishlist.css";
import Footer from "../Footer/Footer";
import { useCart } from "../Cart/CartContext";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate(); // ✅ create navigation function

  // Add to cart + navigate
  const handleAddToCart = (item) => {
    addToCart(item); // ✅ add to cart
    navigate("/cart"); // ✅ go to cart page
  };

  return (
    <div>
      <div className="wishlist-container">
        {/* First Row */}
        <div className="wishlist-row">
          <div className="wishlist-header">
            <h2>Wishlist ({wishlist.length})</h2>
            <button className="clear-btn">Move all to Bag</button>
          </div>

          <div className="wishlist-grid">
            {wishlist.length > 0 ? (
              wishlist.map((item) => (
                <div className="wishlist-item" key={item.id}>
                  {/* Image with trash icon */}
                  <div className="image-container">
                    <img src={item.image} alt={item.name} />
                    <button
                      className="trash-btn"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>

                  {/* Product Info */}
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>

                  {/* Add to Cart button */}
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(item)} // ✅ new function
                  >
                    <FaShoppingCart style={{ marginRight: "8px" }} />
                    Add to Cart
                  </button>
                </div>
              ))
            ) : (
              <p className="empty-message">Your wishlist is empty.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
