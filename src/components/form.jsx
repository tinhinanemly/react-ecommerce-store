import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-inner">
          <span className="eyebrow">Join the Ritual</span>
          <h2>Skincare wisdom, delivered.</h2>
          <p>
            Subscribe for expert skincare guidance, early access to new formulas, and
            exclusive offers — once a month, never more.
          </p>

          {submitted ? (
            <p className="newsletter-success">
              Thank you for joining. Your first message arrives soon.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
