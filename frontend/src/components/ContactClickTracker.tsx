"use client";

import { useEffect } from "react";
import { rememberSource, track } from "@/lib/track";

/**
 * Sends GA4 events for contact intent anywhere on the site:
 * - whatsapp_click / phone_click / email_click (+ contact_click with a method)
 *   when a WhatsApp, phone or email link is clicked;
 * - cta_click when a link to the contact page is clicked.
 * These are interactions, not confirmed enquiries: "generate_lead" is sent
 * only when the contact form is actually submitted (see app/contact/page.tsx),
 * so it can be marked as the key event in GA4.
 * The floating WhatsApp button tracks itself and is skipped here.
 */
export function ContactClickTracker() {
  useEffect(() => {
    rememberSource();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.classList.contains("wa-float")) return;
      const href = a.getAttribute("href") ?? "";
      let method = "";
      if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) method = "whatsapp";
      else if (href.startsWith("tel:")) method = "phone";
      else if (href.startsWith("mailto:")) method = "email";
      const label = (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
      if (!method) {
        if (/^\/contact\/?(\?|#|$)/.test(href) || href.startsWith("https://devsynx.com/contact")) {
          track("cta_click", { link_text: label });
        }
        return;
      }
      track(`${method}_click`, { link_text: label });
      track("contact_click", { method, link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
