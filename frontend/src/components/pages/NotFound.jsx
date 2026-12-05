import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="container section page">
      <p className="eyebrow">404 / Page not found</p>
      <h1>
        Page <em>not found.</em>
      </h1>
      <p className="page-intro">
        This page doesn't exist. Let's get you back to the portfolio.
      </p>
      <Link className="button" to="/">
        Back to home →
      </Link>
    </section>
  );
}
