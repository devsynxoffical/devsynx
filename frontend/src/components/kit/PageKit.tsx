import Link from "next/link";
import type { ReactNode } from "react";
import { techLogos } from "@/components/TechLogos";
import { blogPosts } from "@/seo/blogPosts";
import { clientProjects } from "@/data/clients";
import { Glyph } from "@/components/kit/Glyph";

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

const IMAGE_RULES: [RegExp, string][] = [
  [/abu-dhabi/, "abu-dhabi"],
  [/dubai|sharjah|ajman|uae|middle-east/, "dubai"],
  [/jeddah/, "jeddah"],
  [/riyadh|saudi|dammam|khobar/, "riyadh"],
  [/doha|qatar/, "doha"],
  [/kuwait/, "kuwait"],
  [/oman|muscat/, "muscat"],
  [/bahrain|manama/, "manama"],
  [/karachi/, "karachi"],
  [/islamabad|rawalpindi/, "islamabad"],
  [/mobile|app-development|flutter|react-native|pwa|progressive-web/, "mobile-app"],
  [/ecommerce|e-commerce|shopify|store/, "ecommerce"],
  [/seo|marketing|ads/, "marketing"],
  [/ai-|ai$|automation|chatbot|voice|nlp|predictive|machine/, "ai-dashboard"],
  [/cloud|devops|serverless|microservices|security|cyber/, "cloud"],
  [/web|website|design|ui-ux/, "website"],
];

/** Picks the generated hero image that best matches a page slug or path. */
export function heroImageFor(key: string): string {
  const k = key.toLowerCase();
  for (const [re, img] of IMAGE_RULES) if (re.test(k)) return `/images/hero/${img}.webp`;
  return "/images/hero/dev-desk.webp";
}

/* ------------------------------------------------------------------ */
/* Hero with background image                                          */
/* ------------------------------------------------------------------ */

export function ImageHero({
  image,
  badge,
  title,
  subtitle,
  actions,
  children,
}: {
  image: string;
  badge?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="kit-hero">
      <div className="kit-hero__media" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
      <div className="kit-hero__shade" aria-hidden="true" />
      <div className="container kit-hero__inner">
        {badge ? <div className="kit-eyebrow">{badge}</div> : null}
        <h1 className="kit-hero__title">{title}</h1>
        {subtitle ? <p className="kit-hero__subtitle">{subtitle}</p> : null}
        {actions ? <div className="kit-hero__actions">{actions}</div> : null}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Number cards (verified figures only)                                */
/* ------------------------------------------------------------------ */

const countryCount = 10;

export type Stat = { value: string; label: string };

/** Owner-confirmed project count (Dec 2026) plus figures checkable on this website. */
export const VERIFIED_STATS: Stat[] = [
  { value: "500+", label: "Projects delivered" },
  { value: `${countryCount}+`, label: "Countries with client projects" },
  { value: "100%", label: "Code & account ownership" },
  { value: "48 hrs", label: "Fixed-price proposal" },
];

export function StatsBand({ stats = VERIFIED_STATS }: { stats?: Stat[] }) {
  return (
    <section className="kit-stats" aria-label="DEVSYNX in numbers">
      <div className="container">
        <div className="kit-stats__grid">
          {stats.map((s) => (
            <div className="kit-stat" key={s.label}>
              <span className="kit-stat__value">{s.value}</span>
              <span className="kit-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section header                                                      */
/* ------------------------------------------------------------------ */

export function SectionHead({ tag, title, desc, align = "left" }: { tag: string; title: ReactNode; desc?: ReactNode; align?: "left" | "center" }) {
  return (
    <div className={`kit-head kit-head--${align}`}>
      <span className="kit-head__tag">{tag}</span>
      <h2 className="kit-head__title">{title}</h2>
      {desc ? <p className="kit-head__desc">{desc}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Brands we have built for (real client logos)                        */
/* ------------------------------------------------------------------ */

const CLIENT_LOGOS: { file: string; name: string; id: string }[] = [
  { file: "qualifiedleadx", name: "Qualified Leads X", id: "qualified-leads-x" },
  { file: "quickdoctor", name: "QuickDoctor Ireland", id: "quickdoctor-ie" },
  { file: "roofingsystem", name: "Roofing Systems Co", id: "roofing-systems" },
  { file: "contractorlead", name: "Contractor Leads", id: "contractor-leads" },
  { file: "sigmasmarttech", name: "Sigma Smart Tech", id: "sigma-smart-tech" },
  { file: "suuvo", name: "Suuvo", id: "suuvo" },
  { file: "saviored", name: "SavioRed", id: "saviored" },
  { file: "rankmore", name: "Rankmora", id: "rankmora" },
  { file: "eggproduce", name: "Egg Produce", id: "egg-produce" },
  { file: "Spicify", name: "Spicify", id: "spicify-app" },
  { file: "sevenfigurestudio", name: "Seven Figure Studio", id: "seven-figure-studio" },
  { file: "ballchart", name: "BallChart", id: "ballchart" },
];

export function ClientLogoWall({ title = "Projects we have shipped" }: { title?: string }) {
  const logos = CLIENT_LOGOS.filter((l) => clientProjects.some((p) => p.id === l.id)).slice(0, 8);
  return (
    <section className="kit-section">
      <div className="container">
        <div className="kit-head-row">
          <SectionHead tag="Selected Clients" title={title} />
          <Link href="/clients/" className="kit-pill">All case studies →</Link>
        </div>
        <div className="kit-logos">
          {logos.map((l) => (
            <Link href={`/clients/${l.id}/`} className="kit-logo" key={l.id} title={`${l.name} case study`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/clients/${l.file}.webp`} alt={`${l.name} website`} loading="lazy" width={480} height={300} />
              <span className="kit-logo__name">{l.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Technologies we build with                                          */
/* ------------------------------------------------------------------ */

export function TechStackStrip() {
  return (
    <section className="kit-section kit-section--alt">
      <div className="container">
        <SectionHead tag="Technology" title="Platforms and tools we build with" />
        <div className="kit-tech">
          {techLogos.map((t) => (
            <div className="kit-tech__item" key={t.name}>
              {t.icon}
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Image + text split                                                  */
/* ------------------------------------------------------------------ */

export function SplitImage({
  image,
  alt,
  tag,
  title,
  children,
  reverse = false,
}: {
  image: string;
  alt: string;
  tag: string;
  title: ReactNode;
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="kit-section">
      <div className={`container kit-split${reverse ? " kit-split--reverse" : ""}`}>
        <div className="kit-split__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} loading="lazy" width={1344} height={752} />
        </div>
        <div className="kit-split__body">
          <SectionHead tag={tag} title={title} />
          <div className="kit-split__text">{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Card grid                                                           */
/* ------------------------------------------------------------------ */

export type KitCard = { icon?: ReactNode; title: string; text: string; href?: string; linkLabel?: string };

export function CardGrid({ tag, title, desc, cards, alt = false }: { tag: string; title: ReactNode; desc?: ReactNode; cards: KitCard[]; alt?: boolean }) {
  return (
    <section className={`kit-section${alt ? " kit-section--alt" : ""}`}>
      <div className="container">
        <SectionHead tag={tag} title={title} desc={desc} />
        <div className="kit-cards">
          {cards.map((c) => (
            <div className="kit-card" key={c.title}>
              {c.icon ? <div className="kit-card__icon">{typeof c.icon === "string" ? <Glyph value={c.icon} /> : c.icon}</div> : null}
              <h3 className="kit-card__title">{c.title}</h3>
              <p className="kit-card__text">{c.text}</p>
              {c.href ? (
                <Link href={c.href} className="kit-card__link">
                  {c.linkLabel ?? "Learn more"} →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Ways to work with us                                                */
/* ------------------------------------------------------------------ */

const MODELS = [
  { kicker: "Defined scope", title: "Fixed-Price Project", text: "A written scope, milestones and one fixed price, with a demo every week.", foot: "For websites, stores, MVPs and apps" },
  { kicker: "Ongoing product", title: "Dedicated Team", text: "Developers, designer and QA working only on your product, managed by our project lead.", foot: "For products that keep evolving" },
  { kicker: "Add capacity", title: "Staff Augmentation", text: "Experienced engineers join your existing team and work in your tools and processes.", foot: "When you need more hands, fast" },
  { kicker: "Validate fast", title: "MVP Sprint", text: "A focused first version in weeks, built to test the idea with real users.", foot: "For founders and new products" },
  { kicker: "After launch", title: "Care & Support", text: "Monitoring, updates, backups and small improvements on a monthly plan.", foot: "For live websites and apps" },
  { kicker: "For agencies", title: "White-Label Partner", text: "We build under your brand and NDA while you keep the client relationship.", foot: "For agencies and consultancies" },
];

export function EngagementModels() {
  return (
    <section className="kit-section kit-section--alt">
      <div className="container">
        <SectionHead tag="Engagement Models" title="How we can work together" />
        <div className="kit-models">
          {MODELS.map((m, i) => (
            <div className="kit-model" key={m.title}>
              <div className="kit-model__top">
                <span className="kit-model__kicker">{m.kicker}</span>
                <span className="kit-model__num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="kit-model__title">{m.title}</h3>
              <p className="kit-model__text">{m.text}</p>
              <span className="kit-model__foot">{m.foot}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Insights (blog cards with images)                                   */
/* ------------------------------------------------------------------ */

export function InsightsCards({ count = 3, seed = "" }: { count?: number; seed?: string }) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const start = blogPosts.length ? h % blogPosts.length : 0;
  const posts = Array.from({ length: Math.min(count, blogPosts.length) }, (_, i) => blogPosts[(start + i * 5) % blogPosts.length]);
  return (
    <section className="kit-section">
      <div className="container">
        <div className="kit-head-row">
          <SectionHead tag="Insights" title="Guides on software, AI and growth" />
          <Link href="/blog/" className="kit-pill">Explore all →</Link>
        </div>
        <div className="kit-insights">
          {posts.map((p) => (
            <Link href={`/blog/${p.slug}/`} className="kit-insight" key={p.slug}>
              <div className="kit-insight__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/blog/${p.slug}.webp`} alt={p.title} loading="lazy" width={1344} height={752} />
              </div>
              <div className="kit-insight__body">
                <span className="kit-insight__kicker">Guide</span>
                <h3 className="kit-insight__title">{p.title}</h3>
                <span className="kit-insight__more">Read the guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
