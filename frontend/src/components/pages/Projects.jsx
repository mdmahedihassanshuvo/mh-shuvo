import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, projectStories } from "../../data/portfolio";
import ProjectArtwork from "../common/ProjectArtwork";

export function ProjectCard({ project }) {
  const story = projectStories[project.id];
  return (
    <article className={`project-card project-${project.id}`}>
      <div className="project-visual">
        <span className="project-number">PROJECT / {project.number}</span>
        <ProjectArtwork mobile={project.category === "Mobile"} />
        <span className="project-category">{project.category} project</span>
        <span className="art-caption">Concept illustration</span>
      </div>
      <div className="project-body">
        <p className="eyebrow">{project.subtitle}</p>
        <h3>{project.title}</h3>
        <p>{story.description}</p>
        <p className="project-role">{story.role}</p>
        <div className="tags">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <section
          className="project-highlights"
          aria-label={`${project.title} key contributions`}
        >
          <h4>Key contributions</h4>
          <ul>
            {story.contributions.slice(0, 3).map((item) => (
              <li key={item.title}>{item.title}</li>
            ))}
          </ul>
        </section>
        <Link
          className="text-link project-study-link"
          to={`/projects/${project.id}`}
        >
          Explore the project <span aria-hidden="true">↗</span>
        </Link>
        {project.action && (
          <a className="text-link project-study-link" href={project.action.href} target="_blank" rel="noreferrer">
            {project.action.label} <span aria-hidden="true">↗</span>
          </a>
        )}
        {!project.link && (
          <span className="private-project">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <rect x="3" y="7" width="10" height="7" rx="2" />
              <path d="M5 7V4a3 3 0 016 0v3" />
            </svg>
            Private source repository
          </span>
        )}
      </div>
    </article>
  );
}
export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const normalizeSearch = (value) => value.toLowerCase().replace(/[-–—]/g, " ");
  const searchWords = normalizeSearch(search)
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const visible = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      searchWords.every((word) =>
        normalizeSearch(
          `${p.title} ${projectStories[p.id].description} ${projectStories[p.id].audience} ${projectStories[p.id].contributions.map((item) => item.title).join(" ")} ${p.stack.join(" ")}`,
        ).includes(word),
      ),
  );
  return (
    <section className="container section page portfolio-page">
      <div className="portfolio-heading">
        <div>
          <p className="eyebrow">
            Selected work / {String(projects.length).padStart(2, "0")} projects
          </p>
          <h1>
            Selected projects.
            <br />
            <em>My work in practice.</em>
          </h1>
        </div>
        <p className="page-intro">
          Backend systems, reporting tools, and mobile applications I’ve
          contributed to at Tiger Park Limited, alongside my personal web and Flutter projects.
        </p>
      </div>
      <div className="portfolio-tools">
        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Professional", "Mobile", "Personal"].map((f) => (
            <button
              key={f}
              aria-label={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span>
                {f === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === f).length}
              </span>
            </button>
          ))}
        </div>
        <label className="project-search">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="6" />
            <path d="m15 15 5 5" />
          </svg>
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a project or technology"
          />
        </label>
      </div>
      <p className="results-caption" aria-live="polite">
        Showing {String(visible.length).padStart(2, "0")} projects{" "}
        <span>Professional projects reflect team contributions.</span>
      </p>
      {visible.length ? (
        <div
          className={`project-grid portfolio-grid ${filter === "All" && !search.trim() ? "show-featured" : ""}`}
        >
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
          {filter === "All" && !search.trim() && (
            <div className="project-invitation">
              <span className="invitation-icon" aria-hidden="true">
                ↗
              </span>
              <p className="eyebrow">The next project</p>
              <h2>
                Have a project
                <br />
                <em>in mind?</em>
              </h2>
              <Link className="text-link" to="/contact">
                Start a conversation →
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="search-empty">
          <h2>No matching projects.</h2>
          <p className="muted">
            Try another technology or explore all the work.
          </p>
          <button
            className="button"
            onClick={() => {
              setFilter("All");
              setSearch("");
            }}
          >
            Show all projects
          </button>
        </div>
      )}
    </section>
  );
}
