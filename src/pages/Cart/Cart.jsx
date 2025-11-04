import React from "react";
import "./Cart.css";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

const Cart = ({ cartItems, setCartItems }) => {
  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  // Group duplicate items and count quantity
  const groupedItems = cartItems.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  // Update quantity
  const updateQuantity = (productId, change) => {
    const newCart = [...cartItems];
    if (change > 0) {
      // Add one more of this product
      const product = cartItems.find((item) => item.id === productId);
      newCart.push(product);
    } else {
      // Remove one of this product
      const index = newCart.findIndex((item) => item.id === productId);
      if (index !== -1) {
        newCart.splice(index, 1);
      }
    }
    setCartItems(newCart);
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h2 className="cart-title">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          // Empty cart state
          <div className="empty-cart">
            <ShoppingBag className="empty-cart-icon" />
            <h3>Your cart is empty</h3>
            <p>Add some beautiful products to get started!</p>
          </div>
        ) : (
          <div className="cart-content">
            {/* Cart Items List */}
            <div className="cart-items">
              {groupedItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-category">{item.category}</p>
                    <p className="cart-item-price">${item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="quantity-btn"
                      disabled={item.quantity === 1}
                    >
                      <Minus className="quantity-icon" />
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="quantity-btn"
                    >
                      <Plus className="quantity-icon" />
                    </button>
                  </div>

                  {/* Item subtotal */}
                  <div className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => {
                      // Remove all instances of this product
                      const newCart = cartItems.filter(
                        (cartItem) => cartItem.id !== item.id
                      );
                      setCartItems(newCart);
                    }}
                    className="remove-btn"
                  >
                    <Trash2 className="remove-icon" />
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <h3 className="summary-title">Order Summary</h3>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${calculateTotal()}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>$5.00</span>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <span>${(calculateTotal() * 0.08).toFixed(2)}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row summary-total">
                <span>Total</span>
                <span>
                  $
                  {(
                    parseFloat(calculateTotal()) +
                    5 +
                    parseFloat(calculateTotal()) * 0.08
                  ).toFixed(2)}
                </span>
              </div>

              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
