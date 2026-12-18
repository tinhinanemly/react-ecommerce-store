import { Link } from "react-router-dom";

const collections = [
  {
    slug: "serum",
    label: "Serums",
    headline: "Targeted Treatments",
    bg: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "moisturizer",
    label: "Moisturizers",
    headline: "Deep Hydration",
    bg: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "cleanser",
    label: "Cleansers",
    headline: "Ritual Cleansing",
    bg: "https://images.unsplash.com/photo-1556228453-5bc7e8de0b6e?auto=format&fit=crop&w=800&q=80",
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
