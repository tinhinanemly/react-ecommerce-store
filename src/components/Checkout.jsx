import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { cartContext } from "./context/contextCreator";

const PAYMENT_OPTIONS = [
  { id: "card",   label: "Credit / Debit Card",  tag: "Visa · Mastercard · Amex" },
  { id: "paypal", label: "PayPal",                tag: "Secure" },
  { id: "apple",  label: "Apple Pay",             tag: "Quick checkout" },
  { id: "cod",    label: "Cash on Delivery",      tag: "On arrival" },
];

export default function Checkout() {
  const { cart, dispatch } = useContext(cartContext);
  const [isPlaced, setIsPlaced] = useState(false);

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", address: "", city: "",
    country: "", zip: "", paymentMethod: "",
  });
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping  = subtotal >= 80 ? 0 : 8;
  const total     = subtotal + shipping;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const e = {};
    if (!form.firstName.trim())   e.firstName   = "Required";
    if (!form.lastName.trim())    e.lastName    = "Required";
    if (!form.email.trim())       e.email       = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                  e.email       = "Enter a valid email";
    if (!form.phone.trim())       e.phone       = "Required";
    if (!form.address.trim())     e.address     = "Required";
    if (!form.city.trim())        e.city        = "Required";
    if (!form.country.trim())     e.country     = "Required";
    if (!form.paymentMethod)      e.paymentMethod = "Please select a payment method";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePlaceOrder() {
    if (!validate()) return;
    setIsPlaced(true);
    dispatch({ type: "CLEAR" });
  }

  if (isPlaced) {
    return (
      <div className="order-placed">
        <h2>Order Placed Successfully</h2>
        <p>
          Thank you for your order. A confirmation has been sent to{" "}
          <strong>{form.email}</strong>.
        </p>
        <Link to="/products" className="btn-primary" style={{ marginTop: "1rem" }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty-state">
            <h2>Your cart is empty.</h2>
            <p>Add products to your cart before checking out.</p>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-layout">
          {/* Form */}
          <div>
            <p className="checkout-section-title">Shipping Information</p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input id="firstName" name="firstName" type="text"
                  placeholder="Isabelle" value={form.firstName} onChange={handleChange} />
                {errors.firstName && <span className="field-error">{errors.firstName}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input id="lastName" name="lastName" type="text"
                  placeholder="Moreau" value={form.lastName} onChange={handleChange} />
                {errors.lastName && <span className="field-error">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email"
                  placeholder="hello@arvena.com" value={form.email} onChange={handleChange} />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel"
                  placeholder="+1 234 567 8900" value={form.phone} onChange={handleChange} />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full">
                <label htmlFor="address">Street Address</label>
                <input id="address" name="address" type="text"
                  placeholder="12 Rue de la Paix" value={form.address} onChange={handleChange} />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input id="city" name="city" type="text"
                  placeholder="Paris" value={form.city} onChange={handleChange} />
                {errors.city && <span className="field-error">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="country">Country</label>
                <input id="country" name="country" type="text"
                  placeholder="France" value={form.country} onChange={handleChange} />
                {errors.country && <span className="field-error">{errors.country}</span>}
              </div>
            </div>

            {/* Payment */}
            <div className="payment-section">
              <p className="checkout-section-title">Payment Method</p>
              <div className="payment-options">
                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`payment-option${form.paymentMethod === opt.id ? " selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id}
                      checked={form.paymentMethod === opt.id}
                      onChange={handleChange}
                    />
                    <span>{opt.label}</span>
                    <span className="payment-option-tag">{opt.tag}</span>
                  </label>
                ))}
              </div>
              {errors.paymentMethod && (
                <span className="field-error" style={{ marginTop: "0.5rem", display: "block" }}>
                  {errors.paymentMethod}
                </span>
              )}
            </div>

            <button
              className="btn-primary"
              type="button"
              onClick={handlePlaceOrder}
              style={{ marginTop: "2rem", width: "100%", justifyContent: "center" }}
            >
              Place Order · ${total.toFixed(2)}
            </button>
          </div>

          {/* Summary */}
          <div className="checkout-summary">
            <p className="order-summary-title">Order Summary</p>

            <div className="checkout-summary-items">
              {cart.map((item) => (
                <div key={`${item.id}-${item.size}`} className="checkout-summary-item">
                  <div className="checkout-summary-item-img">
                    <img src={item.image} alt={item.title}
                      onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
                  </div>
                  <div className="checkout-summary-item-info">
                    <p className="checkout-summary-item-name">{item.title}</p>
                    <p className="checkout-summary-item-vol">
                      {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="checkout-summary-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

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
          </div>
        </div>
      </div>
    </section>
  );
}
