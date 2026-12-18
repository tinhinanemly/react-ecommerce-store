import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productContext, cartContext } from "./context/contextCreator";

function StarRating({ rate }) {
  return (
    <div className="star-row" aria-label={`Rated ${rate} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="star" style={{ opacity: n <= Math.round(rate) ? 1 : 0.25 }}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ProductDetails() {
  const { products } = useContext(productContext);
  const { cart, dispatch } = useContext(cartContext);
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  const [count, setCount]           = useState(1);
  const [selectedVolume, setVolume] = useState(null);

  if (!product) {
    return (
      <div className="not-found-page container">
        <h1>Product Not Found</h1>
        <p>This product doesn't exist or is no longer available.</p>
        <Link to="/products" className="btn-primary" style={{ marginTop: "1.5rem" }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const activeVolume = selectedVolume ?? product.volumes[0];

  function addToCart() {
    const existing = cart.find(
      (item) => item.id === product.id && item.size === activeVolume
    );
    if (existing) {
      for (let i = 0; i < count; i++) {
        dispatch({ type: "INCREASE", payload: { productId: product.id, size: activeVolume } });
      }
    } else {
      dispatch({
        type: "ADD",
        payload: { ...product, quantity: count, size: activeVolume },
      });
    }
  }

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <>
      <article className="product-detail">
        <div className="container">
          {/* breadcrumb */}
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/products">Shop</Link>
            <span>›</span>
            <Link to={`/products?category=${product.category}`}
              style={{ textTransform: "capitalize" }}>
              {product.category}
            </Link>
            <span>›</span>
            <span style={{ color: "var(--espresso)" }}>{product.title}</span>
          </nav>

          <div className="detail-grid">
            {/* gallery */}
            <div className="detail-gallery">
              <div className="detail-main-image">
                <img src={product.image} alt={product.title}
                  onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
              </div>
            </div>

            {/* info */}
            <div className="detail-info">
              <span className="eyebrow">{product.category}</span>

              {product.badge && (
                <span className="product-badge" style={{ marginBottom: "0.75rem", display: "inline-block" }}>
                  {product.badge}
                </span>
              )}

              <h1 className="detail-title">{product.title}</h1>

              <div className="detail-rating">
                <StarRating rate={product.rating.rate} />
                <span className="detail-rating-count">
                  {product.rating.rate} · {product.rating.count} reviews
                </span>
              </div>

              <p className="detail-price">${product.price.toFixed(2)}</p>

              <p className="detail-description">{product.description}</p>

              {/* Volume selector */}
              <div className="detail-field">
                <div className="detail-field-label">
                  <span>Volume</span>
                  <span className="selected-vol">{activeVolume} selected</span>
                </div>
                <div className="volume-options">
                  {product.volumes.map((vol) => (
                    <button
                      key={vol}
                      className={`vol-btn${activeVolume === vol ? " selected" : ""}`}
                      onClick={() => setVolume(vol)}
                    >
                      {vol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="detail-qty-row">
                <div className="stepper">
                  <button
                    disabled={count === 1}
                    onClick={() => setCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="count">{count}</span>
                  <button
                    onClick={() => setCount((c) => c + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="detail-stock">In stock · Ships in 2–4 days</span>
              </div>

              {/* Actions */}
              <div className="detail-actions">
                <button className="btn-primary" onClick={addToCart}>
                  Add to Cart
                </button>
                <Link
                  to="/cart"
                  className="btn-secondary"
                  onClick={addToCart}
                >
                  Buy Now
                </Link>
              </div>

              {/* Assurances */}
              <div className="detail-assurances">
                <span>Free returns within 30 days</span>
                <span>Free shipping over $80</span>
                <span>Dermatologist tested</span>
              </div>

              {/* Accordions */}
              <div className="accordion">
                <details open>
                  <summary>Benefits</summary>
                  <div className="accordion-body">
                    <ul>
                      {product.benefits.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </details>

                <details>
                  <summary>Key Ingredients</summary>
                  <div className="accordion-body">
                    <ul>
                      {product.ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                </details>

                <details>
                  <summary>How to Use</summary>
                  <p className="accordion-body">
                    Apply a small amount to clean, dry skin. Use morning and/or evening
                    as directed. Always follow with SPF during the day. Patch test
                    recommended for sensitive skin. Store in a cool, dry place away from
                    direct sunlight.
                  </p>
                </details>

                <details>
                  <summary>Shipping & Returns</summary>
                  <p className="accordion-body">
                    Orders placed before 2 pm ship the same business day. Free standard
                    shipping on orders over $80. Free returns within 30 days — print a
                    return label from your order confirmation email.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related products */}
      {related.length > 0 && (
        <section className="related-section">
          <div className="container">
            <h2>You May Also Like</h2>
            <div className="products-grid">
              {related.map((p) => (
                <Link key={p.id} to={`/products/${p.id}`} className="product-card">
                  <div className="product-card-image-wrap">
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                    <img src={p.image} alt={p.title} loading="lazy"
                      onError={(e) => { e.target.onerror = null; e.target.style.visibility = "hidden"; }} />
                  </div>
                  <div className="product-card-body">
                    <span className="product-card-category">{p.category}</span>
                    <p className="product-card-title">{p.title}</p>
                    <p className="product-card-price">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
