import Link from "next/link";
import { seoResults, SEO_RESULTS_AS_OF } from "@/data/seoPortfolio";
import { Shot } from "./Shot";
import "@/styles/seo-portfolio.css";

const nf = new Intl.NumberFormat("en-US");

function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2).replace(/0$/, "")}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}k`;
  return nf.format(n);
}

/** Which verified results to show on each SEO service page (most relevant market first). */
const PICKS: Record<string, string[]> = {
  pakistan: ["progeniusstudents-com", "nw-canvas-com", "mespl-com-pk"],
  gulf: ["ustaad-ae", "rboaccounting-ae", "worldwidedatahub-com"],
  ai: ["progeniusstudents-com", "ustaad-ae", "worldwidedatahub-com"],
};

type Props = {
  set: keyof typeof PICKS;
  alt?: boolean;
};

/** Verified Search Console results block for SEO service pages. */
export function SeoProof({ set, alt = false }: Props) {
  const picks = PICKS[set]
    .map((slug) => seoResults.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r && r.gsc));
  const withGsc = seoResults.filter((r) => r.gsc);
  const clicks = withGsc.reduce((s, r) => s + (r.gsc?.clicks ?? 0), 0);
  const impressions = withGsc.reduce((s, r) => s + (r.gsc?.impressions ?? 0), 0);
  const title =
    set === "ai"
      ? "SEO and AI search results from real client accounts"
      : "SEO results we have delivered for our clients";

  return (
    <section className={`sp sp-proof${alt ? " sp-section--alt" : ""}`}>
      <div className="container">
        <div className="sp-head">
          <span className="sp-eyebrow">
            <span className="sp-eyebrow__dot" aria-hidden="true" />
            Verified in Google Search Console
          </span>
          <h2>{title}</h2>
          <p>
            Screenshots taken from our clients&apos; own Search Console accounts, data to {SEO_RESULTS_AS_OF}. Across{" "}
            {withGsc.length} client websites: {compact(clicks)}+ clicks and {compact(impressions)}+ impressions from Google.
          </p>
        </div>
        <div className="sp-grid">
          {picks.map((r) => (
            <article key={r.slug} className="sp-card">
              <div className="sp-card__shot">
                <Shot
                  src={r.screenshots!.gsc!}
                  alt={`Google Search Console results for ${r.domain}`}
                  label={r.domain ?? r.client}
                  framed={false}
                />
              </div>
              <div className="sp-card__body">
                <div className="sp-meta">
                  <span className="sp-pill sp-pill--market">{r.country}</span>
                  <span className="sp-pill">{r.niche}</span>
                </div>
                <h3>{r.client}</h3>
                <p className="sp-card__headline">{r.headline}</p>
                <div className="sp-kpis">
                  <div className="sp-kpi sp-kpi--clicks">
                    <b>{compact(r.gsc!.clicks)}</b>
                    <small>Clicks</small>
                  </div>
                  <div className="sp-kpi sp-kpi--impr">
                    <b>{compact(r.gsc!.impressions)}</b>
                    <small>Impressions</small>
                  </div>
                  <div className="sp-kpi">
                    <b>{r.gsc!.ctr}</b>
                    <small>CTR</small>
                  </div>
                  <div className="sp-kpi">
                    <b>{r.gsc!.avg_position}</b>
                    <small>Avg. position</small>
                  </div>
                </div>
                {set === "ai" && r.ai_features ? (
                  <div className="sp-card__foot">
                    <span>
                      {nf.format(r.ai_features.clicks)} clicks from Google AI features
                    </span>
                  </div>
                ) : (
                  <div className="sp-card__foot">
                    <span>Data since {r.gsc!.data_since.replace(/ \(.*\)/, "")}</span>
                    {r.caseStudy && <Link href={r.caseStudy}>Case study →</Link>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="sp-proof__cta">
          <Link href="/portfolio/seo-results/" className="btn btn--primary btn--lg">
            See the full SEO portfolio
          </Link>
          <Link href="/contact/" className="btn btn--secondary btn--lg">
            Get a free SEO audit
          </Link>
        </div>
      </div>
    </section>
  );
}
