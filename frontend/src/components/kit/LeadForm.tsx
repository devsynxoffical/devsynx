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

type Variant = "default" | "seo";

export function LeadForm({ context, variant = "default", place }: { context: string; variant?: Variant; place?: string }) {
  const seo = variant === "seo";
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
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "generate_lead", {
        method: seo ? "seo_audit_form" : "lead_form",
        page: window.location.pathname,
        service: String(body.get("service") ?? ""),
      });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="kit-lead">
      <div className="container kit-lead__inner">
        <div className="kit-lead__copy">
          <span className="kit-head__tag">{seo ? "Free SEO Audit" : "Get Started"}</span>
          <h2 className="kit-lead__title">{seo ? `Get a free SEO audit${place ? ` for your ${place} business` : ""}` : "Not sure where to start?"}</h2>
          <p className="kit-lead__text">
            {seo
              ? "Send your website and the area you serve. Within one working day we reply on WhatsApp or email with the fixes that matter most, whether or not you hire us."
              : "Tell us what you need. A senior engineer replies within one working day with a clear next step."}
          </p>
          <ul className="kit-lead__list">
            {seo ? (
              <>
                <li>Which of your pages Google has indexed, and which are missing</li>
                <li>The searches you already appear for{place ? ` in ${place}` : ""}, and where you rank</li>
                <li>Your Google Maps profile compared with your nearest competitors</li>
              </>
            ) : (
              <>
                <li>A short call about your goals, users and budget</li>
                <li>A written scope with a fixed price and timeline</li>
                <li>You own the code, domain and accounts</li>
              </>
            )}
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
                  <span>{seo ? "Business name" : "Company"}</span>
                  <input name="company" maxLength={160} placeholder={seo ? "Your business" : "Company name"} />
                </label>
              </div>
              <div className="kit-lead__row">
                <label>
                  <span>{seo ? "Email" : "Email *"}</span>
                  <input name="email" type="email" required={!seo} maxLength={160} placeholder="you@company.com" />
                </label>
                <label>
                  <span>{seo ? "WhatsApp number *" : "Phone / WhatsApp"}</span>
                  <input name="phone" required={seo} maxLength={40} placeholder={seo ? "Your WhatsApp number" : "+971 / +966 / +92 ..."} />
                </label>
              </div>
              <label>
                <span>What do you need?</span>
                <select name="service" defaultValue={seo ? "SEO / digital marketing" : ""}>
                  <option value="" disabled>Choose a service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>{seo ? "Your website and what you sell *" : "Message *"}</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={5000}
                  placeholder={seo ? "e.g. www.yourbusiness.com, dental clinic, want more patients from Google" : "Tell us about your project and timeline"}
                />
              </label>
              <button type="submit" className="btn btn--primary kit-lead__submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : seo ? "Get my free SEO audit →" : "Send my request →"}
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
