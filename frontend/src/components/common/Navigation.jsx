import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../../data/portfolio";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <header className="site-header">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <nav className="container nav" aria-label="Main navigation">
        <Link className="brand" to="/">
          <Logo />
        </Link>
        <div className="nav-controls">
          <ThemeToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <div id="main-menu" className={`nav-links ${open ? "is-open" : ""}`}>
          {[
            ["/about", "About"],
            ["/projects", "Portfolio"],
            ["/blog", "Blog"],
            ["/contact", "Contact"],
          ].map(([to, label]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
          <a
            className="button button-small"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            Download CV <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
