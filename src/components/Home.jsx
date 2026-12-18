import { Link } from "react-router-dom";
import { useContext } from "react";
import { productContext } from "./context/contextCreator";
import ProductCategories from "./ProductCategories";
import Newsletter from "./form";

const BRAND_STORY_IMG =
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80";
const EDITORIAL_IMG =
  "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80";

function StarRating({ rate }) {
  return (
    <div className="star-row" aria-label={`${rate} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="star" style={{ opacity: n <= Math.round(rate) ? 1 : 0.25 }}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const { products } = useContext(productContext);
  const bestsellers = products.filter((p) => p.badge === "Bestseller").slice(0, 4);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-inner">
          <span className="eyebrow">Arvena — Luxury Skincare</span>
          <h1 className="hero-title">
            The ritual of<br />
            <em>beautiful skin.</em>
          </h1>
          <p className="hero-subtitle">
            Scientifically formulated. Beautifully effective. Each Arvena formula
            is crafted for skin that deserves more than ordinary care.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">
              Explore the Collection
            </Link>
            <a href="#story" className="btn-secondary">
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS ──────────────────────────────── */}
      <ProductCategories />

      {/* ── BESTSELLERS ──────────────────────────────── */}
      <section className="bestsellers">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Most Loved</span>
              <h2>Bestselling Formulas</h2>
            </div>
            <Link to="/products" className="btn-secondary">
              View All
            </Link>
          </div>

          <div className="products-grid">
            {bestsellers.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="product-card"
              >
                <div className="product-card-image-wrap">
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                  <img src={product.image} alt={product.title} loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
                </div>
                <div className="product-card-body">
                  <span className="product-card-category">{product.category}</span>
                  <p className="product-card-title">{product.title}</p>
                  <p className="product-card-price">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND STORY ──────────────────────────────── */}
      <section className="brand-story" id="story">
        <div className="container">
          <div className="brand-story-grid">
            <div className="brand-story-image">
              <img src={BRAND_STORY_IMG} alt="Arvena skincare ritual" loading="lazy"
                onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
            </div>
            <div className="brand-story-content">
              <span className="eyebrow">Our Philosophy</span>
              <h2>
                Born from a belief that beautiful skin<br />
                <em>is a ritual, not a routine.</em>
              </h2>
              <p>
                Arvena was founded on a singular conviction: that effective skincare
                should feel like a daily act of self-devotion. Each formula is the result
                of years of research, guided by the belief that the finest ingredients —
                thoughtfully combined — can transform not just the skin, but the
                relationship you have with it.
              </p>
              <p>
                We work with dermatologists, biochemists, and sustainability experts
                to create formulas that are as responsible as they are effective.
                No compromise. No filler. Only what your skin truly needs.
              </p>
              <Link to="/products" className="btn-primary">
                Discover Arvena
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── INGREDIENTS ──────────────────────────────── */}
      <section className="ingredients">
        <div className="container">
          <div className="ingredients-header">
            <span className="eyebrow">The Science</span>
            <h2>Formulated Around What Works</h2>
          </div>
          <div className="ingredients-grid">
            <div className="ingredient-item">
              <div className="ingredient-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <p className="ingredient-name">Hyaluronic Acid</p>
              <p className="ingredient-desc">
                Triple-weight molecules deliver deep, multi-layer hydration that
                plumps and smooths from within — instantly and over time.
              </p>
            </div>
            <div className="ingredient-item">
              <div className="ingredient-icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/>
                  <line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/>
                  <line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              </div>
              <p className="ingredient-name">Vitamin C Complex</p>
              <p className="ingredient-desc">
                Clinically proven brightening and antioxidant protection. Stabilized
                derivatives ensure maximum efficacy and minimal oxidation.
              </p>
            </div>
            <div className="ingredient-item">
              <div className="ingredient-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <p className="ingredient-name">Ceramide Complex</p>
              <p className="ingredient-desc">
                Barrier restoration that protects and locks in every layer of moisture —
                reducing sensitivity, strengthening resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDITORIAL BANNER ─────────────────────────── */}
      <section className="editorial-banner">
        <div className="container">
          <div className="editorial-banner-inner">
            <div className="editorial-banner-content">
              <span className="eyebrow">New Season</span>
              <h2>
                Discover your<br />
                <em>skin ritual.</em>
              </h2>
              <p>
                Not sure where to start? Every Arvena order over $100 includes a
                complimentary skincare consultation — a personalized recommendation
                from our team of specialists, tailored to your skin type and concerns.
              </p>
              <Link to="/products" className="btn-primary">
                Shop New Arrivals
              </Link>
            </div>
            <div className="editorial-banner-image">
              <img src={EDITORIAL_IMG} alt="Arvena skincare editorial" loading="lazy"
                onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────── */}
      <Newsletter />
    </>
  );
}
