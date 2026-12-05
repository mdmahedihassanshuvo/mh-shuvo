import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: light)");
    const sync = (event) => {
      let saved;
      try {
        saved = localStorage.getItem("mh-theme");
      } catch {
        /* Storage may be unavailable. */
      }
      if (!saved) {
        const next = event.matches ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        setTheme(next);
      }
    };
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#101713" : "#f5f6ef");
    try {
      localStorage.setItem("mh-theme", next);
    } catch {
      /* The toggle still works without storage. */
    }
    setTheme(next);
  }
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : (
          <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
        )}
      </svg>
    </button>
  );
}
