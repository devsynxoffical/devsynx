/**
 * Lead tracking helpers. Every GA4 lead event carries the page path, the
 * service line of that page and the campaign source of the visit.
 */
const SOURCE_KEY = "dsx_source";

/** Service line of a page, used to report leads per line: seo, marketing, ai, software or general. */
export function serviceLine(path: string): string {
  const p = path.toLowerCase();
  if (/seo/.test(p) && !p.startsWith("/blog/nextjs-seo")) return "seo";
  if (/digital-marketing|scale-with-ads/.test(p)) return "marketing";
  if (/(^|[/-])ai-|automation|chatbot|voice-ai|whatsapp|nlp-|predictive/.test(p)) return "ai";
  if (/software|app-|apps|web-|website|ecommerce|shopify|crm|erp|developers|it-company|mvp|saas|cloud|devops|api-|ui-ux|flutter|microservices|serverless|legacy|quality/.test(p)) return "software";
  return "general";
}

/** Remembers how the visit started (UTM tags, or the referring site) for this browser session. */
export function rememberSource(): void {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
      .filter((k) => q.get(k))
      .map((k) => `${k}=${q.get(k)}`)
      .join("&");
    const click = ["gclid", "fbclid"].filter((k) => q.has(k)).join(",");
    let referrer = "";
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host !== window.location.hostname) referrer = host;
    }
    const source = [utm, click, referrer && `referrer=${referrer}`].filter(Boolean).join(" | ") || "direct";
    sessionStorage.setItem(SOURCE_KEY, `${source} | landing=${window.location.pathname}`.slice(0, 400));
  } catch {
    /* storage blocked: the lead is still sent without a source */
  }
}

export function leadSource(): string {
  try {
    return sessionStorage.getItem(SOURCE_KEY) ?? "";
  } catch {
    return "";
  }
}

/** Sends a GA4 event with the shared lead parameters. */
export function track(event: string, params: Record<string, unknown> = {}): void {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  const path = window.location.pathname;
  w.gtag?.("event", event, { page: path, page_path: path, service_line: serviceLine(path), lead_source: leadSource().slice(0, 100), ...params });
}
