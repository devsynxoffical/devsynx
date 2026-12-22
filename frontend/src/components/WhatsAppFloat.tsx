"use client";

import { usePathname } from "next/navigation";

/** Floating WhatsApp button on every page; logs a GA4 lead event on click. */
export function WhatsAppFloat() {
  const pathname = usePathname() || "/";
  const text = fallbackText(pathname);
  const href = `https://wa.me/923029462542?text=${encodeURIComponent(text)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with DEVSYNX on WhatsApp"
      onClick={(e) => {
        // Use the same message as the page's own WhatsApp button, so each page has its own wording.
        const own = document.querySelector<HTMLAnchorElement>('main a[href^="https://wa.me/"]:not(.wa-float), .kit-hero a[href^="https://wa.me/"]');
        const ownText = own ? new URL(own.href).searchParams.get("text") : null;
        const h1 = (document.querySelector("h1")?.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 90);
        let msg = ownText;
        if (!msg && h1) {
          if (pathname.startsWith("/blog/") && pathname !== "/blog/") msg = `Hi DEVSYNX, I read your guide "${h1}" and have a question about my project.`;
          else if (pathname.startsWith("/clients/") && pathname !== "/clients/") msg = `Hi DEVSYNX, I saw your ${h1} case study and want something similar built.`;
          else if (pathname.startsWith("/portfolio/") && pathname !== "/portfolio/") msg = `Hi DEVSYNX, I looked at your ${h1} work and want to discuss my project.`;
        }
        if (msg) e.currentTarget.href = `https://wa.me/923029462542?text=${encodeURIComponent(msg)}`;
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.("event", "whatsapp_click", { page: pathname, link_text: "floating button" });
        w.gtag?.("event", "contact_click", { method: "whatsapp_float", page: pathname });
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.05.71C5.8.71.71 5.8.71 12.05c0 2 .52 3.95 1.52 5.67L.62 23.5l5.92-1.55a11.32 11.32 0 0 0 5.5 1.4h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.31-8z"/>
      </svg>
      <span className="wa-float__label">Chat on WhatsApp</span>
    </a>
  );
}

/** Natural, page-specific openers for pages without their own WhatsApp button. */
function fallbackText(pathname: string): string {
  const p = pathname.replace(/\/+$/, "/");
  const exact: Record<string, string> = {
    "/": "Hi DEVSYNX, I'd like to discuss a new project with your team.",
    "/about/": "Hi DEVSYNX, I'd like to know more about your company and how you work.",
    "/contact/": "Hi DEVSYNX, I'd like to speak with someone about a project.",
    "/services/": "Hi DEVSYNX, I'm looking for help with a project and want to know which service fits.",
    "/portfolio/": "Hi DEVSYNX, I've seen your portfolio and want to discuss something similar.",
    "/clients/": "Hi DEVSYNX, I've seen your case studies and want to discuss a project.",
    "/careers/": "Hi DEVSYNX, I have a question about working at DEVSYNX.",
    "/team/": "Hi DEVSYNX, I'd like to talk to your team about a project.",
    "/blog/": "Hi DEVSYNX, I've been reading your guides and have a question about my project.",
    "/locations/": "Hi DEVSYNX, I'd like to know if you work with businesses in my city.",
    "/tools/": "Hi DEVSYNX, I'd like a fixed quote for my project.",
  };
  if (exact[p]) return exact[p];
  if (p.startsWith("/blog/")) return "Hi DEVSYNX, I read one of your guides and have a question about my project.";
  if (p.startsWith("/clients/")) return "Hi DEVSYNX, I saw one of your case studies and want something similar built.";
  if (p.startsWith("/portfolio/")) return "Hi DEVSYNX, I liked your portfolio work and want to discuss my project.";
  return "Hi DEVSYNX, I'd like to discuss a project with your team.";
}
