import { Link } from "react-router-dom";
import portrait from "../../../../backend/media/images/person/my.png";
import { projects, skills } from "../../data/portfolio";
import { ProjectCard } from "./Projects";
export default function Home() {
  return (
    <>
      <section className="container hero">
        <div>
          <p className="eyebrow">
            <span className="status-dot" /> Dhaka, Bangladesh · Backend, web &
            mobile
          </p>
          <h1>
            I'm MH Shuvo.
            <br />
            <em>Jr. Software Engineer.</em>
          </h1>
          <p className="hero-intro">
            I’m a Jr. Software Engineer at Tiger Park Limited, focused on Python,
            Django, and PostgreSQL. My work includes business applications,
            public-sector workflows, and Flutter mobile apps.
          </p>
          <div className="actions">
            <Link to="/projects" className="button">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/contact" className="text-link">
              Let's talk →
            </Link>
          </div>
          <div className="hero-caption">
            <span>
              Currently at <strong>Tiger Park Limited</strong>
            </span>
            <span>Python / Django / Flutter</span>
          </div>
        </div>
        <div className="portrait-panel">
          <span className="portrait-label">MD MAHEDI HASSAN SHUVO</span>
          <img
            src={portrait}
            alt="Md Mahedi Hassan Shuvo"
            className="portrait"
            fetchpriority="high"
          />
          <div className="portrait-note">
            <span>MH Shuvo</span>
            <small>Jr. Software Engineer</small>
          </div>
          <span className="portrait-cross" aria-hidden="true">
            ↗
          </span>
        </div>
      </section>
      <section className="skills-strip">
        <div className="container">
          {[
            "Python",
            "Django",
            "PostgreSQL",
            "React",
            "Flutter",
            "REST APIs",
          ].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2>
              Projects from my
              <br />
              professional work.
            </h2>
          </div>
          <Link className="text-link" to="/projects">
            All projects →
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section className="container section expertise">
        <div>
          <p className="eyebrow">02 / How I contribute</p>
          <h2>
            Backend development.
            <br />
            <em>Web & mobile experience.</em>
          </h2>
          <p className="muted">
            I work with APIs, databases, web interfaces, and Flutter
            applications. My experience spans project management, reporting,
            billing, and field operations.
          </p>
          <Link className="text-link" to="/about">
            More about me →
          </Link>
        </div>
        <div className="skill-groups">
          {Object.entries(skills)
            .slice(0, 4)
            .map(([area, items]) => (
              <div key={area}>
                <h3>{area}</h3>
                <p>{items.join(" — ")}</p>
              </div>
            ))}
        </div>
      </section>
      <section className="container cta">
        <p className="eyebrow">Projects & collaboration</p>
        <h2>Let’s discuss your project.</h2>
        <Link to="/contact" className="button">
          Get in touch →
        </Link>
      </section>
    </>
  );
}
