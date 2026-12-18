import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-logo">Arvena</Link>
            <p className="footer-tagline">
              Scientifically formulated skincare for the ritual of beautiful skin. Crafted with intention. Worn with confidence.
            </p>
          </div>

          <div>
            <p className="footer-col-title">Collections</p>
            <div className="footer-links">
              <Link to="/products?category=cleanser">Cleansers</Link>
              <Link to="/products?category=serum">Serums</Link>
              <Link to="/products?category=moisturizer">Moisturizers</Link>
              <Link to="/products?category=sunscreen">Sunscreens</Link>
              <Link to="/products?category=mask">Masks</Link>
              <Link to="/products?category=eye care">Eye Care</Link>
            </div>
          </div>

          <div>
            <p className="footer-col-title">Company</p>
            <div className="footer-links">
              <Link to="/">Our Story</Link>
              <Link to="/">Ingredients</Link>
              <Link to="/">Sustainability</Link>
              <Link to="/">Press</Link>
              <Link to="/">Careers</Link>
            </div>
          </div>

          <div>
            <p className="footer-col-title">Support</p>
            <div className="footer-links">
              <Link to="/">Skincare Consultation</Link>
              <Link to="/">Shipping & Returns</Link>
              <Link to="/">FAQ</Link>
              <Link to="/">Contact Us</Link>
              <Link to="/">Privacy Policy</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Arvena. All rights reserved.
          </p>
          <p className="footer-attribution">
            Built on{" "}
            <a
              href="https://github.com/muhdabbasworks/react-ecommerce-store"
              target="_blank"
              rel="noopener noreferrer"
              style={{ opacity: 1 }}
            >
              react-ecommerce-store
            </a>{" "}
            by Muhammad Abbas · MIT License
          </p>
        </div>
      </div>
    </footer>
  );
}
