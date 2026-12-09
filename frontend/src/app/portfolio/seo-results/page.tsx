import type { Metadata } from "next";
import Link from "next/link";
import { seoResults, SEO_RESULTS_AS_OF, type SeoResult } from "@/data/seoPortfolio";
import { Shot } from "@/components/seo-portfolio/Shot";
import { ResultsGrid } from "@/components/seo-portfolio/ResultsGrid";
import { LeadForm } from "@/components/kit/LeadForm";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/seo/metadata";
import "@/styles/seo-portfolio.css";

const PATH = "/portfolio/seo-results/";

export const metadata: Metadata = {
  title: "SEO Portfolio: Real Search Console Results",
  description:
    "DEVSYNX SEO portfolio: Google Search Console results for clients in Pakistan, the UAE and the USA, with clicks, impressions, CTR and average position.",
  keywords: [
    "seo portfolio",
    "seo results",
    "seo case studies",
    "seo agency portfolio pakistan",
    "seo company results uae",
    "google search console results",
  ],
  alternates: { canonical: `https://devsynx.com${PATH}` },
  openGraph: {
    title: "SEO Portfolio: Real Search Console Results | DEVSYNX",
    description:
      "Search Console screenshots and numbers from DEVSYNX SEO clients in Pakistan, the UAE and the USA.",
    url: `https://devsynx.com${PATH}`,
    siteName: "Devsynx",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Portfolio: Real Search Console Results | DEVSYNX",
    description:
      "Search Console screenshots and numbers from DEVSYNX SEO clients in Pakistan, the UAE and the USA.",
  },
};

const nf = new Intl.NumberFormat("en-US");
const withGsc = seoResults.filter((r) => r.gsc);
const totalClicks = withGsc.reduce((s, r) => s + (r.gsc?.clicks ?? 0), 0);
const totalImpr = withGsc.reduce((s, r) => s + (r.gsc?.impressions ?? 0), 0);
const markets = Array.from(new Set(seoResults.map((r) => r.country)));
const withAi = seoResults.filter((r) => r.ai_features).sort((a, b) => (b.ai_features!.clicks - a.ai_features!.clicks));
const aiClicks = withAi.reduce((s, r) => s + (r.ai_features?.clicks ?? 0), 0);

const featured = seoResults.filter((r) => r.featured);
const others = seoResults.filter((r) => !r.featured);

function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2).replace(/0$/, "")}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}k`;
  return nf.format(n);
}

/** What we did for each featured client (services as delivered). */
const WORK: Record<string, { summary: string; did: string[] }> = {
  "progeniusstudents-com": {
    summary:
      "An education portal for students in Pakistan. Clicks peaked during the 2025 admissions and results season and have held at a steady daily level since, with a click-through rate most sites never reach.",
    did: [
      "Fixed crawl and indexing problems and cleaned up canonicals",
      "Rewrote titles and descriptions for the searches students actually make",
      "Added structured data and answer-style sections for AI Overviews",
    ],
  },
  "ustaad-ae": {
    summary:
      "A UAE tutoring marketplace. We built subject and location pages around how parents search, and clicks have grown month on month since the campaign started.",
    did: [
      "Subject and city pages for UAE tutoring searches",
      "Internal links between subjects, curricula and areas",
      "Content written to be quoted in Google's AI features",
    ],
  },
  "worldwidedatahub-com": {
    summary:
      "A B2B data provider selling worldwide. Product and category pages now bring buyers from six or more countries, including the UAE, Pakistan and Singapore.",
    did: [
      "Keyword map for data products by country and industry",
      "Category and product pages written for buyers, not crawlers",
      "Answer-engine formatting for comparison and how-to questions",
    ],
  },
  "rboaccounting-ae": {
    summary:
      "An accounting firm in Ajman Free Zone. After a full website rebuild, the new service pages reached 45,000 impressions in four months, backed by a 5-star Google Business Profile.",
    did: [
      "Rebuilt website with localised service pages across the Emirates",
      "Google Business Profile set up and filled in",
      "Structured data for the firm and its services",
    ],
  },
};

const FAQS = [
  {
    q: "Are these real Search Console results?",
    a: "Yes. Every number on this page comes from the client's own Google Search Console account, and the screenshots are taken directly from it. We show only clients who agreed to be listed, and we leave out campaigns that are too new to show a clear trend.",
  },
  {
    q: "What do clicks, impressions, CTR and position mean?",
    a: "Impressions are the number of times a site appeared in Google results. Clicks are the visits that came from those results. CTR is clicks divided by impressions. Average position is where the site appeared on average, so 1 to 10 is roughly the first page.",
  },
  {
    q: "Why do some sites have a low CTR?",
    a: "New sites and broad keywords usually appear on pages two to five first, where many people see the result but few click. As pages move up, CTR rises. A site such as Progenius Students, which ranks for very specific searches, can reach a CTR above 14%.",
  },
  {
    q: "How long does it take to see results like these?",
    a: "Impressions usually grow within the first one to three months. Clicks and enquiries follow as pages reach the first page, which typically takes three to six months for local searches and longer for competitive national or international terms.",
  },
  {
    q: "Can you guarantee the same results for my website?",
    a: "No honest SEO company can guarantee rankings, because results depend on your market, competitors and website. What we guarantee is the work: a written plan, technical fixes done in your code, content and links, and monthly Search Console reports you can check yourself.",
  },
  {
    q: "Do you offer SEO in Pakistan and the Gulf?",
    a: "Yes. Our team is based in Rawalpindi and works with clients across Pakistan, the UAE, Saudi Arabia, Qatar and other Gulf countries, as well as the USA. SEO packages in Pakistan start at PKR 25,000 a month.",
  },
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio/" },
  { name: "SEO Portfolio", path: PATH },
]);

const pageSchema = buildWebPageSchema({
  title: "SEO Portfolio: Real Search Console Results | DEVSYNX",
  description:
    "Google Search Console results from DEVSYNX SEO clients in Pakistan, the UAE and the USA.",
  path: PATH,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Kpis({ r }: { r: SeoResult }) {
  if (!r.gsc) return null;
  return (
    <div className="sp-kpis">
      <div className="sp-kpi sp-kpi--clicks">
        <b>{compact(r.gsc.clicks)}</b>
        <small>Clicks</small>
      </div>
      <div className="sp-kpi sp-kpi--impr">
        <b>{compact(r.gsc.impressions)}</b>
        <small>Impressions</small>
      </div>
      <div className="sp-kpi">
        <b>{r.gsc.ctr}</b>
        <small>Avg. CTR</small>
      </div>
      <div className="sp-kpi">
        <b>{r.gsc.avg_position}</b>
        <small>Avg. position</small>
      </div>
    </div>
  );
}

function Feature({ r, flip }: { r: SeoResult; flip: boolean }) {
  const work = WORK[r.slug];
  const topCountries = (r.countries ?? []).slice().sort((a, b) => b.clicks - a.clicks).slice(0, 5);
  const maxC = Math.max(1, ...topCountries.map((c) => c.clicks));
  const months = r.monthly_clicks ?? [];
  const maxM = Math.max(1, ...months.map((m) => m.clicks));
  const monthName = (m: string) =>
    new Date(`${m}-01T00:00:00Z`).toLocaleString("en-US", { month: "short", timeZone: "UTC" });

  return (
    <article className={`sp-feature${flip ? " sp-feature--flip" : ""}`}>
      <div className="sp-feature__body">
        <div className="sp-meta">
          <span className="sp-pill sp-pill--market">{r.country}</span>
          <span className="sp-pill">{r.niche}</span>
          {r.services.map((s) => (
            <span key={s} className="sp-pill sp-pill--svc">
              {s}
            </span>
          ))}
        </div>
        <h3>{r.headline}</h3>
        <p className="sp-feature__client">
          <strong>{r.client}</strong>
          {r.domain ? ` · ${r.domain}` : ""}
          {r.gsc ? ` · data since ${r.gsc.data_since}` : ""}
        </p>
        <Kpis r={r} />
        {work && (
          <>
            <p className="sp-feature__text">{work.summary}</p>
            <div className="sp-sub">What we did</div>
            <ul className="sp-did">
              {work.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        )}

        {months.length > 0 && (
          <>
            <div className="sp-sub">Clicks per month</div>
            <div className="sp-months" role="img" aria-label={`Monthly clicks: ${months.map((m) => `${monthName(m.month)} ${m.clicks}`).join(", ")}`}>
              {months.map((m) => (
                <div key={m.month} className="sp-month">
                  <div className="sp-month__col" style={{ height: `${Math.max(6, (m.clicks / maxM) * 100)}%` }}>
                    <span>{m.clicks}</span>
                  </div>
                  {monthName(m.month)}
                </div>
              ))}
            </div>
          </>
        )}

        {topCountries.length > 0 && (
          <>
            <div className="sp-sub">Clicks by country</div>
            <div className="sp-bars">
              {topCountries.map((c) => (
                <div key={c.country} className="sp-bar">
                  <span>{c.country}</span>
                  <div className="sp-bar__track">
                    <div className="sp-bar__fill" style={{ width: `${Math.max(3, (c.clicks / maxC) * 100)}%` }} />
                  </div>
                  <span className="sp-bar__val">{nf.format(c.clicks)}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {r.top_queries && r.top_queries.length > 0 && (
          <>
            <div className="sp-sub">Searches it ranks for</div>
            <table className="sp-queries">
              <tbody>
                {r.top_queries.map((q) => (
                  <tr key={q.query}>
                    <td>{q.query}</td>
                    <td>#{q.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        <div className="sp-feature__links">
          {r.caseStudy && (
            <Link href={r.caseStudy} className="btn btn--primary btn--sm">
              Read the case study
            </Link>
          )}
          <Link href="/contact/" className="btn btn--secondary btn--sm">
            Get a free SEO audit
          </Link>
        </div>
      </div>

      <div className="sp-feature__media">
        {r.screenshots?.gsc && (
          <div>
            <Shot
              src={r.screenshots.gsc}
              alt={`Google Search Console performance report for ${r.domain}`}
              label={`${r.domain} · web search`}
            />
            <p className="sp-caption">Search results performance, {r.gsc?.data_since} to {SEO_RESULTS_AS_OF}. Click to enlarge.</p>
          </div>
        )}
        {r.ai_features && (
          <div className="sp-ai">
            <div className="sp-ai__icon">AI</div>
            <div>
              <strong>{nf.format(r.ai_features.clicks)} clicks</strong> and {nf.format(r.ai_features.impressions)} impressions
              from Google&apos;s AI features since {r.ai_features.data_since} ({r.ai_features.ctr} CTR).
            </div>
          </div>
        )}
        {r.screenshots?.ai && (
          <div>
            <Shot
              src={r.screenshots.ai}
              alt={`Search Console report for ${r.domain} in Google's AI features`}
              label={`${r.domain} · AI features`}
            />
            <p className="sp-caption">Performance in Google&apos;s generative AI features. Click to enlarge.</p>
          </div>
        )}
        {r.gbp && (
          <div className="sp-ai">
            <div className="sp-ai__icon" style={{ background: "#fbbc04", color: "#0f172a" }}>
              ★
            </div>
            <div>
              Google Business Profile rated <strong>{r.gbp.rating.toFixed(1)}</strong> from {r.gbp.reviews} client reviews.
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function SeoPortfolioPage() {
  const hero = featured[0];
  return (
    <div className="sp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="sp-hero">
        <div className="container">
          <div className="sp-hero__grid">
            <div>
              <span className="sp-eyebrow">
                <span className="sp-eyebrow__dot" aria-hidden="true" />
                SEO Portfolio · updated {SEO_RESULTS_AS_OF}
              </span>
              <h1>
                SEO results you can <span className="sp-grad">check in Search Console</span>
              </h1>
              <p className="sp-hero__lead">
                No made-up percentages. Every figure below comes from our clients&apos; own Google Search Console accounts:
                websites in Pakistan, the UAE and the USA, with the screenshots to prove it.
              </p>
              <div className="sp-hero__cta">
                <Link href="/contact/" className="btn btn--primary btn--lg">
                  Get a free SEO audit
                </Link>
                <a
                  href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20saw%20your%20SEO%20portfolio%20and%20want%20an%20audit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--lg"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <p className="sp-hero__note">
                Looking for a local team? See <Link href="/seo-services-islamabad/">SEO services in Islamabad</Link>,{" "}
                <Link href="/seo-services-lahore/">Lahore</Link> or <Link href="/seo-agency-dubai/">Dubai</Link>.
              </p>
            </div>

            {hero?.screenshots?.gsc && (
              <div className="sp-hero__visual">
                <Shot src={hero.screenshots.gsc} alt={`Search Console report for ${hero.domain}`} label={hero.domain ?? hero.client} eager />
                <div className="sp-chip sp-chip--b">
                  <b>{hero.gsc?.ctr}</b>
                  <small>average CTR</small>
                </div>
                <div className="sp-chip sp-chip--a">
                  <b>{compact(hero.gsc?.clicks ?? 0)} clicks</b>
                  <small>{hero.client}</small>
                </div>
              </div>
            )}
          </div>

          <div className="sp-stats">
            <div className="sp-stat sp-stat--blue">
              <div className="sp-stat__num">{compact(totalClicks)}+</div>
              <div className="sp-stat__label">Clicks from Google</div>
              <div className="sp-stat__sub">Across {withGsc.length} client websites</div>
            </div>
            <div className="sp-stat sp-stat--purple">
              <div className="sp-stat__num">{compact(totalImpr)}+</div>
              <div className="sp-stat__label">Search impressions</div>
              <div className="sp-stat__sub">Times our clients appeared in Google</div>
            </div>
            <div className="sp-stat">
              <div className="sp-stat__num">{nf.format(aiClicks)}+</div>
              <div className="sp-stat__label">Clicks from AI features</div>
              <div className="sp-stat__sub">Google AI features report, since May 2026</div>
            </div>
            <div className="sp-stat">
              <div className="sp-stat__num">{markets.length}</div>
              <div className="sp-stat__label">Client markets</div>
              <div className="sp-stat__sub">{markets.join(", ")}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-section">
        <div className="container">
          <div className="sp-head">
            <span className="sp-eyebrow">How to read these results</span>
            <h2>Four numbers from Search Console</h2>
            <p>
              Each result shows the same four figures Google gives every website owner. Data runs to {SEO_RESULTS_AS_OF},
              web search only.
            </p>
          </div>
          <div className="sp-glossary">
            <div className="sp-gloss" style={{ ["--sp-swatch" as string]: "#4285f4" }}>
              <h3>Clicks</h3>
              <p>Visits to the website from Google search results. This is the traffic that turns into enquiries.</p>
            </div>
            <div className="sp-gloss" style={{ ["--sp-swatch" as string]: "#673ab7" }}>
              <h3>Impressions</h3>
              <p>How many times the website appeared in results. Rising impressions come before rising clicks.</p>
            </div>
            <div className="sp-gloss">
              <h3>CTR</h3>
              <p>Clicks divided by impressions. Better titles and higher positions push it up.</p>
            </div>
            <div className="sp-gloss" style={{ ["--sp-swatch" as string]: "#10b981" }}>
              <h3>Average position</h3>
              <p>Where the site appeared on average. Positions 1 to 10 are roughly the first page of Google.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-section sp-section--alt">
        <div className="container">
          <div className="sp-head">
            <span className="sp-eyebrow">Featured case studies</span>
            <h2>Our biggest SEO results</h2>
            <p>Four campaigns across education, B2B data and professional services, from Pakistan to the UAE and the USA.</p>
          </div>
          {featured.map((r, i) => (
            <Feature key={r.slug} r={r} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {withAi.length > 0 && (
        <section className="sp-section">
          <div className="container">
            <div className="sp-head">
              <span className="sp-eyebrow">AI search</span>
              <h2>Clicks from Google&apos;s AI features</h2>
              <p>
                Search Console now reports traffic from Google&apos;s generative AI features separately. These client sites are already
                being shown and clicked there.
              </p>
            </div>
            <div className="sp-ai-grid">
              {withAi.map((r) => (
                <div key={r.slug} className="sp-ai-card">
                  <h3>{r.client}</h3>
                  <b>{nf.format(r.ai_features!.clicks)}</b>
                  <span>clicks · {nf.format(r.ai_features!.impressions)} impressions</span>
                </div>
              ))}
            </div>
            <p className="sp-caption" style={{ textAlign: "center", marginTop: 16 }}>
              Since 18 May 2026, when the report starts. Learn more about our <Link href="/ai-seo-agency/">AI SEO services</Link>.
            </p>
          </div>
        </section>
      )}

      <section className="sp-section sp-section--alt">
        <div className="container">
          <div className="sp-head">
            <span className="sp-eyebrow">More results</span>
            <h2>Every campaign, with its screenshot</h2>
            <p>Newer campaigns and smaller sites, filterable by market. Click any screenshot to see it full size.</p>
          </div>
          <ResultsGrid results={others} />
        </div>
      </section>

      <section className="sp-section">
        <div className="container">
          <div className="sp-head">
            <span className="sp-eyebrow">How we work</span>
            <h2>The process behind these numbers</h2>
          </div>
          <div className="sp-steps">
            <div className="sp-step">
              <h3>Audit and keyword map</h3>
              <p>We check indexing, speed and competitors, then map the searches your customers use to the pages that should rank.</p>
            </div>
            <div className="sp-step">
              <h3>Fix the website code</h3>
              <p>Our own developers fix technical problems, titles, structured data and internal links directly in your site.</p>
            </div>
            <div className="sp-step">
              <h3>Pages and links</h3>
              <p>Service, location and answer pages written for real buyers, plus links and listings from relevant websites.</p>
            </div>
            <div className="sp-step">
              <h3>Report and improve</h3>
              <p>Monthly Search Console reports you can verify, and a plan that moves page-two searches onto page one.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-section sp-section--alt">
        <div className="container">
          <div className="sp-head">
            <span className="sp-eyebrow">FAQ</span>
            <h2>Questions about these results</h2>
          </div>
          <div className="sp-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LeadForm context={PATH} />
    </div>
  );
}
