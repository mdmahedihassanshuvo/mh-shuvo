import { useState } from "react";
import { submitContactForm } from "../../services/api";
import { profile } from "../../data/portfolio";
const initial = { name: "", email: "", subject: "", message: "" };
export default function Contact() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const result = await submitContactForm(form);
      setStatus({ ok: true, message: result.message });
      setForm(initial);
    } catch (error) {
      setStatus({ ok: false, message: error.message });
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className="container section page">
      <p className="eyebrow">Let's connect</p>
      <h1>
        Let’s talk about
        <br />
        <em>your next project.</em>
      </h1>
      <div className="contact-grid">
        <div>
          <p className="page-intro">
            Have a web app, API, or mobile project in mind? Tell me what you're
            working on.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} ↗
          </a>
          <p className="muted">Dhaka, Bangladesh</p>
          <div className="actions">
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="text-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        {import.meta.env.MODE === "ghpages" ? (
          <section className="contact-form">
            <p className="eyebrow">Email contact</p>
            <h2>Tell me about your project.</h2>
            <p className="muted">
              For a project, role, or collaboration, email me with a short
              introduction and the details you would like to discuss.
            </p>
            <a className="button" href={`mailto:${profile.email}`}>
              Write an email <span aria-hidden="true">↗</span>
            </a>
            <p className="muted small">
              This opens your email app. Send your message there to complete
              your enquiry.
            </p>
          </section>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <h2>Send a message</h2>
            {status && (
              <p
                className={`form-status ${status.ok ? "success" : "error"}`}
                role={status.ok ? "status" : "alert"}
              >
                {status.message}
              </p>
            )}
            <fieldset disabled={loading}>
              <div className="form-row">
                {[
                  ["name", "Your name", "text", 100],
                  ["email", "Email address", "email", 254],
                ].map(([name, label, type, max]) => (
                  <label key={name}>
                    {label}
                    <input
                      autoComplete={name}
                      name={name}
                      type={type}
                      maxLength={max}
                      required
                      value={form[name]}
                      onChange={(e) =>
                        setForm({ ...form, [name]: e.target.value })
                      }
                    />
                  </label>
                ))}
              </div>
              <label>
                Subject
                <input
                  name="subject"
                  maxLength={200}
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="6"
                  maxLength={5000}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </label>
              <p className="muted small">
                Your name, email, and message are stored so I can respond to
                your enquiry.
              </p>
              <button type="submit" className="button">
                {loading ? "Sending…" : "Send message ↗"}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}
