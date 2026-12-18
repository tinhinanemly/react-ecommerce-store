import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { productContext } from "./context/contextCreator";

const CATEGORIES = [
  { slug: "",           label: "All Products" },
  { slug: "cleanser",   label: "Cleansers" },
  { slug: "serum",      label: "Serums" },
  { slug: "moisturizer",label: "Moisturizers" },
  { slug: "sunscreen",  label: "Sunscreens" },
  { slug: "mask",       label: "Masks" },
  { slug: "eye care",   label: "Eye Care" },
];

export default function ProductSection() {
  const { products } = useContext(productContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch]   = useState("");
  const [sort, setSort]       = useState("featured");

  const category = searchParams.get("category") || "";

  function setCategory(slug) {
    if (slug) setSearchParams({ category: slug });
    else setSearchParams({});
  }

  let visible = products;

  if (category) {
    visible = visible.filter((p) => p.category === category);
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    visible = visible.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (sort === "price-asc")  visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") visible = [...visible].sort((a, b) => b.price - a.price);
  if (sort === "rating")     visible = [...visible].sort((a, b) => b.rating.rate - a.rating.rate);

  const categoryLabel = CATEGORIES.find((c) => c.slug === category)?.label || "All Products";

  return (
    <section className="shop-page">
      <div className="shop-header">
        <div className="container">
          <span className="eyebrow">Arvena — Shop</span>
          <h1>{categoryLabel}</h1>
          <p>{visible.length} product{visible.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="container">
        <div className="shop-controls">
          <div className="shop-filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                className={`filter-btn${category === cat.slug ? " active" : ""}`}
                onClick={() => setCategory(cat.slug)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="shop-right-controls">
            <div className="search-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                className="search-input"
                type="search"
                placeholder="Search products…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="products-grid">
            <div className="no-results">
              <h3>No products found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          </div>
        ) : (
          <div className="products-grid">
            {visible.map((product) => (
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
        )}
      </div>
    </section>
  );
}
