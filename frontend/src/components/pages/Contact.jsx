import { useState } from "react";
import emailjs from "@emailjs/browser";
import { submitContactForm } from "../../services/api";
import { profile } from "../../data/portfolio";

const emailJsConfig = {
  serviceId: "service_sr934cj",
  templateId: "template_25935qw",
  publicKey: "l-nXrfQwXOcYIDetb",
};

const initial = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      if (import.meta.env.MODE === "ghpages") {
        await emailjs.send(
          emailJsConfig.serviceId,
          emailJsConfig.templateId,
          {
            ...form,
            title: form.subject,
            time: new Date().toLocaleString(),
          },
          { publicKey: emailJsConfig.publicKey },
        );
        setStatus({
          ok: true,
          message:
            "Thanks! Your message has been sent. I'll get back to you soon.",
        });
      } else {
        const result = await submitContactForm(form);
        setStatus({ ok: true, message: result.message });
      }
      setForm(initial);
    } catch (error) {
      setStatus({
        ok: false,
        message:
          error.text || error.message || "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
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
              ].map(([name, label, type, maxLength]) => (
                <label key={name}>
                  {label}
                  <input
                    autoComplete={name}
                    name={name}
                    type={type}
                    maxLength={maxLength}
                    required
                    value={form[name]}
                    onChange={updateField}
                  />
                </label>
              ))}
            </div>
            <label>
              Subject
              <input
                name="subject"
                maxLength="200"
                required
                value={form.subject}
                onChange={updateField}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="6"
                maxLength="5000"
                required
                value={form.message}
                onChange={updateField}
              />
            </label>
            <p className="muted small">
              Your details and message will be sent by email so I can respond to
              your enquiry.
            </p>
            <button type="submit" className="button">
              {loading ? "Sending…" : "Send message ↗"}
            </button>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
