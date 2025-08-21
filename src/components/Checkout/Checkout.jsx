import React from "react";
import "./Checkout.css";
import { useCart } from "../Cart/CartContext";
import Footer from "../Footer/Footer";
const Checkout = () => {
  const { cartItems } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
    <div className="checkout-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        Account / My Account / Product / View Cart / <span>CheckOut</span>
      </div>

      <div className="checkout-content">
        {/* Billing Details */}
        <div className="billing-details">
          <h2>Billing Details</h2>
          <form>
            <label>First Name*</label>
            <input type="text" required />

            <label>Company Name</label>
            <input type="text" />

            <label>Street Address*</label>
            <input type="text" required />

            <label>Apartment, floor, etc. (optional)</label>
            <input type="text" />

            <label>Town/City*</label>
            <input type="text" required />

            <label>Phone Number*</label>
            <input type="text" required />

            <label>Email Address*</label>
            <input type="email" required />

            <div className="checkbox">
              <input type="checkbox" defaultChecked />
              <span>Save this information for faster check-out next time</span>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.name} />
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="price">${item.price * item.quantity}</span>
              </div>
            ))
          ) : (
            <p>Your cart is empty.</p>
          )}

          <div className="summary-line">
            <span>Subtotal:</span>
            <span>${subtotal}</span>
          </div>
          <div className="summary-line">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-line total">
            <span>Total:</span>
            <span>${subtotal}</span>
          </div>

          <div className="payment-methods">
            <label>
              <input type="radio" name="payment" /> Bank
            </label>
            <div className="cards">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
                alt="visa"
              />
              <img
                src="/Mastercard.png"
                alt="mastercard"
              />
              <img
                src="/Amex.png"
                alt="amex"
              />
            </div>


          </div>
                        <label>
              <input type="radio" name="payment" defaultChecked /> Cash on
              delivery
            </label>
          <div className="coupon">
            <input type="text" placeholder="Coupon Code" />
            <button className="apply-btn">Apply Coupon</button>
          </div>

          <button className="place-order">Place Order</button>
        </div>
      </div>
    </div>
    <Footer />
        </>
  );
};

export default Checkout;
