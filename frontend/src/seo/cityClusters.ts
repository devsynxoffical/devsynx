/**
 * Internal links between DEVSYNX's own city pages, built from the pages that
 * actually exist in src/app. Used to link sibling services in the same city
 * with descriptive anchors (e.g. "digital marketing agency in Karachi") and to
 * link parent service pages down to their city pages.
 * Pakistan and Gulf only (see GROWTH_PLAN rule 10).
 */
import fs from "node:fs";
import path from "node:path";

export type CityLink = { href: string; label: string };

const CITIES: Record<string, string> = {
  lahore: "Lahore", karachi: "Karachi", islamabad: "Islamabad", rawalpindi: "Rawalpindi",
  faisalabad: "Faisalabad", multan: "Multan", peshawar: "Peshawar", gujranwala: "Gujranwala",
  sialkot: "Sialkot", hyderabad: "Hyderabad", bahawalpur: "Bahawalpur", sargodha: "Sargodha",
  gujrat: "Gujrat", abbottabad: "Abbottabad", pakistan: "Pakistan",
  dubai: "Dubai", "abu-dhabi": "Abu Dhabi", sharjah: "Sharjah", uae: "the UAE", riyadh: "Riyadh",
  jeddah: "Jeddah", "saudi-arabia": "Saudi Arabia", doha: "Doha", qatar: "Qatar", kuwait: "Kuwait",
  oman: "Oman", bahrain: "Bahrain",
};

// Order = display order. "{c}" is the city slug, "{C}" the city name.
const SERVICES: { slug: string; label: string }[] = [
  { slug: "software-house-{c}", label: "Software house in {C}" },
  { slug: "software-development-company-{c}", label: "Software development company in {C}" },
  { slug: "it-company-{c}", label: "IT company in {C}" },
  { slug: "web-development-{c}", label: "Website development company in {C}" },
  { slug: "web-design-company-{c}", label: "Web design company in {C}" },
  { slug: "ecommerce-website-development-{c}", label: "E-commerce website development in {C}" },
  { slug: "app-development-company-{c}", label: "App development company in {C}" },
  { slug: "seo-services-{c}", label: "SEO services in {C}" },
  { slug: "seo-agency-{c}", label: "SEO agency in {C}" },
  { slug: "digital-marketing-agency-{c}", label: "Digital marketing agency in {C}" },
];

const APP_DIR = path.join(process.cwd(), "src", "app");
const exists = (slug: string) => fs.existsSync(path.join(APP_DIR, slug, "page.tsx"));

function parse(slug: string): { service: number; city: string } | null {
  for (let i = 0; i < SERVICES.length; i++) {
    const prefix = SERVICES[i].slug.replace("{c}", "");
    if (slug.startsWith(prefix)) {
      const city = slug.slice(prefix.length);
      if (CITIES[city]) return { service: i, city };
    }
  }
  return null;
}

function link(service: number, city: string): CityLink | null {
  const s = SERVICES[service];
  const slug = s.slug.replace("{c}", city);
  if (!exists(slug)) return null;
  return { href: `/${slug}/`, label: s.label.replace("{C}", CITIES[city]) };
}

/** Other DEVSYNX services in the same city as this page. */
export function sameCityServices(slug: string): { city: string; links: CityLink[] } | null {
  const p = parse(slug);
  if (!p) return null;
  const links = SERVICES.map((_, i) => (i === p.service ? null : link(i, p.city))).filter(
    (l): l is CityLink => Boolean(l),
  );
  return links.length ? { city: CITIES[p.city], links } : null;
}

/** All city pages for one service pattern, e.g. "seo-services-{c}". */
export function cityPagesFor(...patterns: string[]): CityLink[] {
  const out: CityLink[] = [];
  for (const pattern of patterns) {
    const i = SERVICES.findIndex((s) => s.slug === pattern);
    if (i < 0) continue;
    for (const city of Object.keys(CITIES)) {
      const l = link(i, city);
      if (l) out.push(l);
    }
  }
  return out;
}
