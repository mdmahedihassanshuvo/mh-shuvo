import { Link } from "react-router-dom";
import { profile, skills } from "../../data/portfolio";
export default function About() {
  return (
    <section className="container section page">
      <p className="eyebrow">About MH Shuvo</p>
      <h1>
        Jr. Software Engineer.
        <br />
        <em>Learning through practice.</em>
      </h1>
      <p className="page-intro">
        I’m {profile.name}, a Jr. Software Engineer at Tiger Park Limited. My
        primary focus is backend development with Python, Django, and
        PostgreSQL, alongside web and Flutter applications. I’m also pursuing a
        B.Sc. in Computer Science and Engineering at Bangladesh University of
        Business & Technology (BUBT).
      </p>
      <div className="about-grid">
        <div>
          <h2>Experience</h2>
          <div className="timeline">
            <article>
              <p className="eyebrow">February 2025 — Present</p>
              <h3>Jr. Software Engineer</h3>
              <a
                href="https://tiger-park.com/en/"
                target="_blank"
                rel="noreferrer"
              >
                Tiger Park Limited ↗
              </a>
              <p>
                I develop and maintain backend services and REST APIs for
                project, contract, budget, and billing workflows. My work also
                includes operational reporting and Flutter integrations.
              </p>
            </article>
            <article>
              <p className="eyebrow">September 10, 2024 — January 2025</p>
              <h3>Jr. Software Engineering Intern</h3>
              <p>Tiger Park Limited</p>
              <p>
                Gained hands-on experience contributing to software development
                within a professional engineering team before moving into a
                permanent Jr. Software Engineer role.
              </p>
            </article>
          </div>
        </div>
        <div>
          <h2>Education</h2>
          <div className="timeline">
            <article>
              <p className="eyebrow">October 2023 — March 2027 (expected)</p>
              <h3>B.Sc. in Computer Science & Engineering</h3>
              <p>Bangladesh University of Business & Technology (BUBT)</p>
            </article>
            <article>
              <h3>Diploma in Engineering</h3>
              <p>Computer Technology</p>
            </article>
          </div>
          <p className="muted">
            I’m continuing to develop my skills in software architecture,
            testing, Docker, and deployment.
          </p>
        </div>
      </div>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Current learning</p>
          <h2>Exploring applied AI by building.</h2>
        </div>
      </div>
      <p className="page-intro">
        I’m learning to add generative AI to web apps through ShuvoVerse AI,
        this portfolio’s assistant. I’ve practiced connecting Gemini through a
        Django API, retrieving relevant public facts with lightweight RAG,
        shaping concise multilingual responses, and deploying the service with
        secure environment variables. Next, I’m exploring semantic search,
        answer evaluation, and conversation context.
      </p>
      <div className="section-heading">
        <div>
          <p className="eyebrow">My toolkit</p>
          <h2>Technologies I work with.</h2>
        </div>
      </div>
      <div className="skill-groups skill-grid">
        {Object.entries(skills).map(([area, items]) => (
          <div key={area}>
            <h3>{area}</h3>
            <p>{items.join(" — ")}</p>
          </div>
        ))}
      </div>
      <div className="actions">
        <a
          className="button"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
        >
          Download CV ↗
        </a>
        <Link className="text-link" to="/contact">
          Start a conversation →
        </Link>
      </div>
    </section>
  );
}
