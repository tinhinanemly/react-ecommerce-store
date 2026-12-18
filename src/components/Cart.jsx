import { useContext } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "./context/contextCreator";

export default function Cart() {
  const { cart, dispatch } = useContext(cartContext);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping  = subtotal >= 80 ? 0 : 8;
  const total     = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty-state">
            <h2>Your cart is empty.</h2>
            <p>Discover our skincare rituals and find your perfect formula.</p>
            <Link to="/products" className="btn-primary">
              Shop the Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="cart-page">
      <div className="container">
        <h1>Your Cart</h1>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={`${item.id}-${item.size}`}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title}
                    onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
                </div>
                <div className="cart-item-body">
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-volume">{item.size}</p>

                  <div className="cart-item-controls">
                    <div className="stepper">
                      <button
                        disabled={item.quantity === 1}
                        onClick={() =>
                          dispatch({
                            type: "DECREASE",
                            payload: { productId: item.id, size: item.size },
                          })
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="count">{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch({
                            type: "INCREASE",
                            payload: { productId: item.id, size: item.size },
                          })
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <span className="cart-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>

                    <button
                      className="cart-item-remove"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE",
                          payload: { productId: item.id, size: item.size },
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="order-summary">
            <p className="order-summary-title">Order Summary</p>

            {cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="summary-row">
                <span>
                  {item.title} · {item.size} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <hr className="summary-divider" />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>

            <hr className="summary-divider" />

            <div className="summary-total">
              <span className="summary-total-label">Total</span>
              <span className="summary-total-amount">${total.toFixed(2)}</span>
            </div>

            {subtotal < 80 && (
              <p style={{ fontSize: "0.75rem", color: "var(--taupe)", marginBottom: "1rem", textAlign: "center" }}>
                Add ${(80 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}

            <div className="summary-actions">
              <Link to="/checkout" className="btn-primary">
                Proceed to Checkout
              </Link>
              <Link to="/products" className="btn-secondary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
