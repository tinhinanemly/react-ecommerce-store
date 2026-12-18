import { useState, useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { cartContext } from "./context/contextCreator";

export default function HeaderNavigation() {
  const { cart } = useContext(cartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function closeMenu() { setMenuOpen(false); }

  return (
    <>
      <div className="announcement-bar">
        <p>Complimentary shipping on orders over $80</p>
        <span>·</span>
        <p>Free returns within 30 days</p>
        <span>·</span>
        <p>New arrivals every season</p>
      </div>

      <header>
        <div className="container header-inner">
          <Link to="/" className="header-logo" onClick={closeMenu}>
            Arvena
          </Link>

          <nav className="header-nav">
            <NavLink to="/products">Shop</NavLink>
            <NavLink to="/products?category=serum">Serums</NavLink>
            <NavLink to="/products?category=moisturizer">Moisturizers</NavLink>
            <NavLink to="/products?category=cleanser">Cleansers</NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/cart" className="cart-btn" aria-label="Cart">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </Link>

            <button
              className={`menu-toggle${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-nav${menuOpen ? " open" : ""}`}>
        <Link to="/products" onClick={closeMenu}>Shop All</Link>
        <Link to="/products?category=cleanser" onClick={closeMenu}>Cleansers</Link>
        <Link to="/products?category=serum" onClick={closeMenu}>Serums</Link>
        <Link to="/products?category=moisturizer" onClick={closeMenu}>Moisturizers</Link>
        <Link to="/products?category=sunscreen" onClick={closeMenu}>Sunscreens</Link>
        <Link to="/products?category=mask" onClick={closeMenu}>Masks</Link>
        <Link to="/products?category=eye care" onClick={closeMenu}>Eye Care</Link>
        <hr className="mobile-nav-divider" />
        <Link to="/cart" onClick={closeMenu}>Cart {cartCount > 0 ? `(${cartCount})` : ""}</Link>
      </nav>
    </>
  );
}
