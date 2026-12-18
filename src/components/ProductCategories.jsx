import { Link } from "react-router-dom";

const collections = [
  {
    slug: "serum",
    label: "Serums",
    headline: "Targeted Treatments",
    bg: "/images/products/05-vitamin-c-serum.jpg",
  },
  {
    slug: "moisturizer",
    label: "Moisturizers",
    headline: "Deep Hydration",
    bg: "/images/products/10-velvet-day-cream.jpg",
  },
  {
    slug: "cleanser",
    label: "Cleansers",
    headline: "Ritual Cleansing",
    bg: "/images/products/01-micellar-cleansing-water.jpg",
  },
];

export default function ProductCategories() {
  return (
    <section className="collections">
      <div className="container">
        <div className="collections-header">
          <span className="eyebrow">Explore by Category</span>
          <h2>Shop the Collections</h2>
        </div>

        <div className="collections-grid">
          {collections.map((col) => (
            <Link
              key={col.slug}
              to={`/products?category=${col.slug}`}
              className="collection-card"
            >
              <div
                className="collection-card-bg"
                style={{ backgroundImage: `url(${col.bg})` }}
              />
              <div className="collection-card-overlay" />
              <div className="collection-card-body">
                <span className="eyebrow">{col.label}</span>
                <h3>{col.headline}</h3>
                <span className="collection-card-link">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
