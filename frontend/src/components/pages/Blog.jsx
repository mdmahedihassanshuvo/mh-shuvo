import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

export default function Blog() {
  const { slug } = useParams();
  const [result, setResult] = useState({ loading: true, posts: [] });
  const [retry, setRetry] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  useEffect(() => {
    const controller = new AbortController();
    setResult({ loading: true, posts: [] });
    const timer = setTimeout(() => controller.abort(), 12000);
    const staticSite = import.meta.env.MODE === "ghpages";
    fetch(
      staticSite
        ? `${import.meta.env.BASE_URL}blog.json`
        : slug
          ? `/api/blog/${encodeURIComponent(slug)}/`
          : "/api/blog/",
      {
        signal: controller.signal,
      },
    )
      .then(async (response) => {
        if (response.status === 404 && slug) return { missing: true };
        if (!response.ok) throw Error();
        const data = await response.json();
        if (staticSite && slug)
          return (
            data.posts.find((post) => post.slug === slug) || { missing: true }
          );
        return data;
      })
      .then((data) => {
        if (!controller.signal.aborted)
          setResult({ loading: false, posts: [], ...data });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult({ loading: false, error: true, posts: [] });
      })
      .finally(() => clearTimeout(timer));
    const timeout = setTimeout(() => {
      setResult((previous) =>
        previous.loading
          ? { loading: false, error: true, posts: [] }
          : previous,
      );
    }, 12500);
    return () => {
      controller.abort();
      clearTimeout(timer);
      clearTimeout(timeout);
    };
  }, [slug, retry]);
  if (slug && result.missing) return <NotFound />;
  if (slug && !result.loading && !result.error)
    return (
      <article className="container section page article blog-article">
        <Link className="text-link" to="/blog">
          ← Back to blog
        </Link>
        <p className="eyebrow">
          {result.category} /{" "}
          {new Date(result.created_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        <h1>{result.title}</h1>
        <p className="page-intro">{result.excerpt}</p>
        <div className="article-body">
          {result.body?.split(/\n\s*\n/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    );
  const posts = result.posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.title} ${p.excerpt}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section className="container section page blog-page">
      <div className="blog-heading">
        <div>
          <p className="eyebrow">
            <span className="status-dot" /> The blog / MH Shuvo
          </p>
          <h1>
            Software, experience,
            <br />
            <em>and what I’m learning.</em>
          </h1>
          <p className="page-intro">
            Articles about backend development, web applications, and mobile
            projects, drawing on my work and ongoing learning.
          </p>
        </div>
        <div className="journal-art" aria-hidden="true">
          <span className="journal-orbit" />
          <div className="journal-paper">
            <span className="paper-tag">MH / BLOG</span>
            <span className="paper-symbol">
              Aa<span>✳</span>
            </span>
            <span className="paper-line" />
            <span className="paper-line short" />
            <span className="paper-bottom">THOUGHTS → WORDS</span>
          </div>
          <span className="journal-dot" />
        </div>
      </div>
      <div className="journal-toolbar">
        <div>
          <span className="eyebrow">Latest articles</span>
          <span className="post-count">{result.posts.length} published</span>
        </div>
        {result.posts.length > 0 && (
          <>
            <label className="project-search">
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles"
              />
            </label>
            <label className="sr-only" htmlFor="blog-category">
              Article category
            </label>
            <select
              id="blog-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["All", ...new Set(result.posts.map((p) => p.category))].map(
                (c) => (
                  <option key={c}>{c}</option>
                ),
              )}
            </select>
          </>
        )}
      </div>
      {result.loading ? (
        <div className="blog-empty" role="status">
          <div className="blog-skeleton" />
          <p className="muted">Loading articles…</p>
        </div>
      ) : result.error ? (
        <div className="blog-empty">
          <p className="eyebrow">A brief interruption</p>
          <h2>The blog couldn't load.</h2>
          <p className="muted">Please try again in a moment.</p>
          <button className="button" onClick={() => setRetry(retry + 1)}>
            Try again
          </button>
        </div>
      ) : posts.length ? (
        <div className="blog-posts">
          {posts.map((post) => (
            <Link
              className="blog-post-card"
              key={post.slug}
              to={`/blog/${post.slug}`}
            >
              <p className="eyebrow">{post.category}</p>
              <h2>{post.title}</h2>
              <p className="muted">{post.excerpt}</p>
              <span className="text-link">Read article ↗</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="blog-empty">
          <div className="empty-quill" aria-hidden="true">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
            >
              <path d="M12 35l5-14L33 5l10 10-16 16-15 4Zm5-14 10 10M12 35l-3 4m8-4h22M30 8l10 10" />
              <path d="m17 30 14-14" />
            </svg>
          </div>
          <p className="eyebrow">
            {result.posts.length
              ? "Keep exploring"
              : "Articles will appear here"}
          </p>
          <h2>
            {result.posts.length
              ? "No articles match your search."
              : "No articles published yet."}
          </h2>
          <p className="muted">
            {result.posts.length
              ? "Try a different search or category."
              : "I’ll use this space to share practical lessons from my projects and what I’m learning about software development."}
          </p>
          <Link className="text-link" to="/projects">
            Explore my work while you're here ↗
          </Link>
          <span className="empty-edition" aria-hidden="true">
            MH / BLOG
          </span>
        </div>
      )}
      <div className="journal-bottom">
        <span>Backend development · Web applications · Mobile</span>
        <span className="muted">Experiences and learning from my work.</span>
      </div>
    </section>
  );
}
