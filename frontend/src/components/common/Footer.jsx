import { Link } from "react-router-dom";
import { profile } from "../../data/portfolio";
import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" to="/">
            <Logo />
          </Link>
          <p>Jr. Software Engineer at Tiger Park Limited.</p>
          <p className="muted">
            Backend systems, web applications & Flutter apps.
          </p>
        </div>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
        <div>
          <p className="eyebrow">Start a conversation</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="muted">Dhaka, Bangladesh</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MH Shuvo</span>
        <Link to="/contact">Get in touch →</Link>
      </div>
    </footer>
  );
}
