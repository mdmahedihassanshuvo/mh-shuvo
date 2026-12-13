import { useState } from "react";
import "./chat.css";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);

  const endpoint =
    import.meta.env.VITE_AI_API_URL ||
    (import.meta.env.DEV ? "http://127.0.0.1:8000/api/ai/chat/" : "");

  async function send(e) {
    e.preventDefault();

    const q = question.trim();
    if (!q || busy) return;

    setQuestion("");
    setMessages((m) => [...m, { role: "You", text: q }]);
    setBusy(true);

    try {
      if (!endpoint) throw new Error("Assistant is not configured yet.");

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Assistant unavailable.");

      setMessages((m) => [
        ...m,
        { role: "ShuvoVerse AI", text: data.answer },
      ]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "Notice", text: err.message || "Please try again later." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="sv-chat">
      {open && (
        <section aria-label="ShuvoVerse AI">
          <header>
            <strong>ShuvoVerse AI</strong>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">
              Ã—
            </button>
          </header>

          <div className="sv-messages" role="log">
            <p>Explore my journey. Just ask about my skills, projects or experience.</p>
            {messages.map((m, i) => (
              <p key={i}>
                <strong>{m.role}: </strong>
                {m.text}
              </p>
            ))}
            {busy && <p>Thinkingâ€¦</p>}
          </div>

          <small>
            AI answers may be inaccurate. Do not enter private information.
          </small>

          <form onSubmit={send}>
            <input
              aria-label="Question"
              value={question}
              maxLength={1000}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about Shuvoâ€¦"
              required
            />
            <button disabled={busy || !question.trim()}>Send</button>
          </form>
        </section>
      )}

      <button
        className="sv-launch"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close AI" : "âœ¦ Ask ShuvoVerse AI"}
      </button>
    </aside>
  );
}
