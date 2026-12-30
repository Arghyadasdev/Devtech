"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle, ChevronDown } from "lucide-react";

const projectTypes = [
  "Software Development",
  "Web Development",
  "Mobile Development",
  "Cloud Solutions",
  "AI & ML",
  "DevOps",
  "IT Consulting",
  "Other",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", projectType: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("https://formsubmit.co/ajax/arghya.dasdev@devtech.live", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || "(not provided)",
          company: form.company || "(not provided)",
          projectType: form.projectType || "(not specified)",
          message: form.message,
          _subject: `New project inquiry from ${form.name}`,
        }),
      });
      // FormSubmit can answer 200 with success "false", such as before the
      // address is activated. Treat that as a failure, not a sent message.
      const result = await res.json();
      if (!res.ok || String(result.success) !== "true") throw new Error("Request failed");
      setSent(true);
    } catch {
      setError("Couldn't send — please email arghya.dasdev@devtech.live directly instead.");
    } finally {
      setSending(false);
    }
  };

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [key]: e.target.value });

  return (
    <section id="contact" className="section tone-light">
      <div className="container split">
        <div>
          <h2 className="title">Start a conversation</h2>
          <p className="lead">Tell us about your project. We respond within 24 hours.</p>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href="mailto:arghya.dasdev@devtech.live">arghya.dasdev@devtech.live</a>
            </li>
            <li>
              <span>Website</span>
              <a href="https://devtech.live">devtech.live</a>
            </li>
          </ul>
        </div>

        {sent ? (
          <div className="form" role="status">
            <div className="wide" style={{ padding: "48px 0", textAlign: "center" }}>
              <CheckCircle size={44} style={{ color: "var(--violet)", margin: "0 auto 20px" }} />
              <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>Message sent</h3>
              <p style={{ margin: "8px 0 28px", color: "var(--muted)" }}>We&apos;ll respond within 24 hours.</p>
              <button type="button" onClick={() => setSent(false)} className="btn-outline">
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <div>
              <label htmlFor="contact-name">Name *</label>
              <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Jane Smith" className="field" value={form.name} onChange={set("name")} />
            </div>
            <div>
              <label htmlFor="contact-email">Email *</label>
              <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className="field" value={form.email} onChange={set("email")} />
            </div>
            <div>
              <label htmlFor="contact-phone">Phone</label>
              <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 XXXXXXXXXX" className="field" value={form.phone} onChange={set("phone")} />
            </div>
            <div>
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" name="company" type="text" autoComplete="organization" placeholder="Acme Corp" className="field" value={form.company} onChange={set("company")} />
            </div>
            <div className="wide">
              <label htmlFor="contact-project-type">Project type</label>
              <div className="select">
                <select id="contact-project-type" name="projectType" className="field" value={form.projectType} onChange={set("projectType")}>
                  <option value="">Select a type</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
            </div>
            <div className="wide">
              <label htmlFor="contact-message">Message *</label>
              <textarea id="contact-message" name="message" required rows={5} placeholder="What are you building, and when do you need it?" className="field" value={form.message} onChange={set("message")} />
            </div>
            {error && <div className="wide form-error" role="alert">{error}</div>}
            <button type="submit" className="btn-violet wide" disabled={sending}>
              {sending ? "Sending…" : "Send message"} <ArrowRight size={17} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
