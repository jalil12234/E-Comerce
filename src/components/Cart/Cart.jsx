import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Cart.css";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom"; 
const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const navigate= useNavigate();
  function ToCheckout(){
    navigate("/Checkout")
  }
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
    <div className="cart-page">
      <div className="breadcrumb">
        <Link to="/" className="breadcrumb-home">Home</Link> / <span>Cart</span>
      </div>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td className="product-cell">
                    <img src={item.image} alt={item.name} className="product-img" />
                    {item.name}
                  </td>
                  <td>${item.price}</td>
                  <td>
                    <select
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button onClick={() => removeFromCart(item.id)}>X</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-buttons">
            <Link to="/" className="btn-outline">Return To Shop</Link>
            <button className="btn-outline">Update Cart</button>
          </div>

          <div className="cart-bottom">
            <div className="coupon-section">
              <input type="text" placeholder="Coupon Code" />
              <button className="btn-red">Apply Coupon</button>
            </div>

            <div className="cart-total">
              <h3>Cart Total</h3>
              <p>Subtotal: <span>${subtotal}</span></p>
              <p>Shipping: <span>Free</span></p>
              <p>Total: <span>${subtotal}</span></p>
              <button className="btn" onClick={ToCheckout}>Proceed to checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
    <Footer />
    </>
  );
};

export default Cart;
