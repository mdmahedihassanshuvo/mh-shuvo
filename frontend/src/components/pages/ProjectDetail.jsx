import { Link, useParams } from "react-router-dom";
import { projects, projectStories } from "../../data/portfolio";
import ProjectArtwork from "../common/ProjectArtwork";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.id === slug);
  if (index < 0) return <NotFound />;
  const project = projects[index];
  const story = projectStories[slug];
  const next = projects[(index + 1) % projects.length];
  return (
    <article
      className={`container section page case-study project-${project.id}`}
    >
      <Link to="/projects" className="text-link case-back">
        ← All projects
      </Link>
      <header className="case-header">
        <div>
          <p className="eyebrow">
            {project.category} / Project {project.number}
          </p>
          <h1>
            {project.title}
            <span className="case-title-dot">.</span>
          </h1>
          <p className="case-subtitle">{project.subtitle}</p>
        </div>
        <p className="page-intro">{story.description}</p>
      </header>
      <div className="case-facts">
        <div>
          <p className="eyebrow">My role</p>
          <p>{story.role}</p>
        </div>
        <div>
          <p className="eyebrow">Who it's for</p>
          <p>{story.audience}</p>
        </div>
        <div>
          <p className="eyebrow">Technologies</p>
          <div className="tags">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
      {project.video ? (
        <figure className="case-demo" aria-label="Project walkthrough video">
          <video
            className="case-demo-video"
            controls
            playsInline
            preload="metadata"
            poster={import.meta.env.BASE_URL + project.video.poster}
            aria-label={project.video.title}
          >
            <source
              src={import.meta.env.BASE_URL + project.video.src}
              type="video/mp4"
            />
            Your browser does not support embedded video.{" "}
            <a href={import.meta.env.BASE_URL + project.video.src}>
              Open the demo MP4
            </a>
          </video>
          <figcaption className="case-demo-caption">
            <div>
              <strong>{project.video.title}</strong>
              <p>{project.video.caption}</p>
            </div>
            <div className="case-demo-meta">
              <span>{project.video.duration} · Full HD</span>
              <a className="text-link" href={import.meta.env.BASE_URL + project.video.src} target="_blank" rel="noreferrer">
                Open video ↗
              </a>
            </div>
          </figcaption>
        </figure>
      ) : (
        <div className="case-visual project-visual">
          <ProjectArtwork mobile={project.category === "Mobile"} />
          <div className="case-visual-caption">
            <span>{project.title} / Work areas</span>
            <small>Concept illustration</small>
          </div>
        </div>
      )}
      <div className="case-workflow" aria-label="Project work areas">
        {story.workflow.map((step, i) => (
          <div key={step}>
            <span className="workflow-index">0{i + 1}</span>
            <span>{step}</span>
            {i < story.workflow.length - 1 && (
              <span className="workflow-arrow" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
      <section className="case-section">
        <div>
          <p className="eyebrow">01 / The context</p>
          <h2>Project overview.</h2>
        </div>
        <p className="case-prose">{story.challenge}</p>
      </section>
      <section className="case-section">
        <div>
          <p className="eyebrow">02 / My contribution</p>
          <h2>
            My <em>contribution.</em>
          </h2>
        </div>
        <div className="case-contributions">
          {story.contributions.map((item, i) => (
            <section key={item.title}>
              <span className="contribution-number">0{i + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </section>
          ))}
        </div>
      </section>
      <section className="case-section case-value">
        <div>
          <p className="eyebrow">03 / Why it matters</p>
          <h2>Why these features matter.</h2>
        </div>
        <p className="case-prose">{story.value}</p>
      </section>
      {story.supporting?.length > 0 && (
        <section className="case-supporting">
          <h2>Additional contributions</h2>
          <div>
            {story.supporting.map((item) => (
              <section key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </section>
            ))}
          </div>
        </section>
      )}
      <section className="case-evidence">
        <div>
          <h2>Project scope & references</h2>
          <p>{story.scope}</p>
        </div>
        <div className="case-source-links">
          {story.evidence.map((source) => (
            <a
              className="text-link"
              key={source.href}
              href={source.href}
              target="_blank"
              rel="noreferrer"
            >
              {source.label} ↗
            </a>
          ))}
          {project.category === "Personal" && project.link && (
            <a
              className="text-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Explore the repository ↗
            </a>
          )}
          {!story.evidence.length && (
            <p className="muted">Private source repository</p>
          )}
        </div>
      </section>
      <nav className="case-next" aria-label="Project navigation">
        <Link className="text-link" to="/projects">
          ← Back to portfolio
        </Link>
        <Link to={`/projects/${next.id}`}>
          <span className="eyebrow">Next project</span>
          <strong>{next.title} ↗</strong>
        </Link>
      </nav>
    </article>
  );
}
