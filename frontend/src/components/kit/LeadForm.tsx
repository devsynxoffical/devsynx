"use client";

import { useState, type FormEvent } from "react";

const SERVICES = [
  "Website",
  "Online store",
  "Mobile app",
  "Custom software / web app",
  "AI automation or chatbot",
  "SEO / digital marketing",
  "Other",
];

export function LeadForm({ context }: { context: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const body = new FormData(e.currentTarget);
    body.set("started", String(startedAt));
    body.set("page", typeof window !== "undefined" ? window.location.href : context);
    try {
      const res = await fetch("/contact-submit.php", { method: "POST", body });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error("send failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="kit-lead">
      <div className="container kit-lead__inner">
        <div className="kit-lead__copy">
          <span className="kit-head__tag">Get Started</span>
          <h2 className="kit-lead__title">Not sure where to start?</h2>
          <p className="kit-lead__text">
            Tell us what you need. A senior engineer replies within one working day with a clear next step.
          </p>
          <ul className="kit-lead__list">
            <li>A short call about your goals, users and budget</li>
            <li>A written scope with a fixed price and timeline</li>
            <li>You own the code, domain and accounts</li>
          </ul>
        </div>
        <form className="kit-lead__form" onSubmit={onSubmit}>
          {status === "sent" ? (
            <div className="kit-lead__done">
              <h3>Thank you, we have your message.</h3>
              <p>We will reply within one working day. For a faster answer, message us on WhatsApp.</p>
            </div>
          ) : (
            <>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="kit-hp" />
              <div className="kit-lead__row">
                <label>
                  <span>Name *</span>
                  <input name="name" required maxLength={120} placeholder="Your name" />
                </label>
                <label>
                  <span>Company</span>
                  <input name="company" maxLength={160} placeholder="Company name" />
                </label>
              </div>
              <div className="kit-lead__row">
                <label>
                  <span>Email *</span>
                  <input name="email" type="email" required maxLength={160} placeholder="you@company.com" />
                </label>
                <label>
                  <span>Phone / WhatsApp</span>
                  <input name="phone" maxLength={40} placeholder="+971 / +966 / +92 ..." />
                </label>
              </div>
              <label>
                <span>What do you need?</span>
                <select name="service" defaultValue="">
                  <option value="" disabled>Choose a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Message *</span>
                <textarea name="message" required rows={4} maxLength={5000} placeholder="Tell us about your project and timeline" />
              </label>
              <button type="submit" className="btn btn--primary kit-lead__submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send my request →"}
              </button>
              {status === "error" ? (
                <p className="kit-lead__error">Sorry, that did not send. Please email info@devsynx.com or message us on WhatsApp.</p>
              ) : null}
            </>
          )}
        </form>
      </div>
    </section>
  );
}
