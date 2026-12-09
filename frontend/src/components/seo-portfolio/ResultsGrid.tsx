"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SeoResult } from "@/data/seoPortfolio";
import { Shot } from "./Shot";

const nf = new Intl.NumberFormat("en-US");

export function ResultsGrid({ results }: { results: SeoResult[] }) {
  const markets = useMemo(() => {
    const counts = new Map<string, number>();
    results.forEach((r) => counts.set(r.country, (counts.get(r.country) ?? 0) + 1));
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [results]);
  const [market, setMarket] = useState("All");
  const shown = market === "All" ? results : results.filter((r) => r.country === market);

  return (
    <>
      <div className="sp-filters" role="group" aria-label="Filter results by market">
        <button type="button" className="sp-filter" aria-pressed={market === "All"} onClick={() => setMarket("All")}>
          All markets<small>{results.length}</small>
        </button>
        {markets.map(([m, n]) => (
          <button key={m} type="button" className="sp-filter" aria-pressed={market === m} onClick={() => setMarket(m)}>
            {m}
            <small>{n}</small>
          </button>
        ))}
      </div>

      <div className="sp-grid">
        {shown.map((r) => (
          <article key={r.slug} className="sp-card">
            <div className="sp-card__shot">
              {r.screenshots?.gsc ? (
                <Shot
                  src={r.screenshots.gsc}
                  alt={`Google Search Console performance for ${r.domain ?? r.client}`}
                  label={r.domain ?? r.client}
                  framed={false}
                />
              ) : r.gbp ? (
                <div className="sp-gbp">
                  <div className="sp-gbp__stars" aria-hidden="true">
                    ★★★★★
                  </div>
                  <b>{r.gbp.rating.toFixed(1)}</b>
                  <small>
                    Google Business Profile · {r.gbp.reviews} reviews
                  </small>
                </div>
              ) : null}
            </div>
            <div className="sp-card__body">
              <div className="sp-meta">
                <span className="sp-pill sp-pill--market">{r.country}</span>
                {r.services.map((s) => (
                  <span key={s} className="sp-pill sp-pill--svc">
                    {s}
                  </span>
                ))}
              </div>
              <h3>{r.client}</h3>
              <div className="sp-card__domain">{r.domain ?? r.niche}</div>
              <p className="sp-card__headline">{r.headline}</p>
              {r.gsc && (
                <div className="sp-kpis">
                  <div className="sp-kpi sp-kpi--clicks">
                    <b>{nf.format(r.gsc.clicks)}</b>
                    <small>Clicks</small>
                  </div>
                  <div className="sp-kpi sp-kpi--impr">
                    <b>{nf.format(r.gsc.impressions)}</b>
                    <small>Impressions</small>
                  </div>
                  <div className="sp-kpi">
                    <b>{r.gsc.ctr}</b>
                    <small>CTR</small>
                  </div>
                  <div className="sp-kpi">
                    <b>{r.gsc.avg_position}</b>
                    <small>Avg. position</small>
                  </div>
                </div>
              )}
              <div className="sp-card__foot">
                <span>{r.gsc ? `Data since ${r.gsc.data_since.replace(/ \(.*\)/, "")}` : "Google Business Profile"}</span>
                {r.caseStudy && <Link href={r.caseStudy}>Case study →</Link>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
