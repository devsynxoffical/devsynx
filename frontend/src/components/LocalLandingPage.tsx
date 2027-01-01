import { SeoProof } from "@/components/seo-portfolio/SeoProof";
import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import Link from "next/link";
import { sameCityServices } from "@/seo/cityClusters";
import { clientProjects } from "@/data/clients";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/seo/metadata";
import { pathToAbsoluteUrl } from "@/seo/priorityPages";
import type { LocalPage } from "@/seo/localPages";
import { CoreServiceLinks, CORE_SERVICE_PATHS } from "@/components/CoreServiceLinks";
import {
  ImageHero,
  StatsBand,
  SplitImage,
  CardGrid,
  ClientLogoWall,
  EngagementModels,
  TechStackStrip,
  InsightsCards,
  SectionHead,
  heroImageFor,
} from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";

const PHONE_DISPLAY = "+92 302 946 2542";
const PHONE_TEL = "+923029462542";

export function LocalLandingPage({ page }: { page: LocalPage }) {
  const whatsappHref = `https://wa.me/923029462542?text=${encodeURIComponent(page.whatsappText)}`;
  const caseStudies = page.caseStudyIds
    .map((id) => clientProjects.find((p) => p.id === id))
    .filter((p): p is (typeof clientProjects)[number] => Boolean(p));

  const cityServices = sameCityServices(page.slug);
  const breadcrumbSchema = buildBreadcrumbSchema(page.breadcrumbs);
  const faqSchema = buildFaqSchema(page.faqs);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${pathToAbsoluteUrl(page.path)}#service`,
    name: `DEVSYNX: ${page.serviceName} ${page.placeLabel}`,
    url: pathToAbsoluteUrl(page.path),
    logo: "https://devsynx.com/icon.png",
    image: "https://devsynx.com/icon.png",
    description: page.metaDescription,
    telephone: PHONE_TEL,
    email: "info@devsynx.com",
    ...(page.priceRange ? { priceRange: page.priceRange } : {}),
    parentOrganization: { "@id": "https://devsynx.com/#organization" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Old Airport Road, Chaklala Cantt.",
      addressLocality: "Rawalpindi",
      addressRegion: "Punjab",
      postalCode: "46000",
      addressCountry: "PK",
    },
    areaServed: page.areaServed.map((name) => ({ "@type": page.areaType, name })),
    serviceType: page.serviceName,
  };
  const offeredServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pathToAbsoluteUrl(page.path)}#offer`,
    name: `${page.serviceName} ${page.placeLabel}`.trim(),
    serviceType: page.serviceName,
    url: pathToAbsoluteUrl(page.path),
    description: page.metaDescription,
    provider: { "@id": "https://devsynx.com/#organization" },
    areaServed: page.areaServed.map((name) => ({ "@type": page.areaType, name })),
  };

  return (
    <div className="city-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offeredServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ImageHero
        image={heroImageFor(page.slug)}
        badge={page.badge}
        title={
          <>
            {page.h1Before} <span>{page.h1Highlight}</span>
            {page.h1After ? ` ${page.h1After}` : ""}
          </>
        }
        subtitle={page.quickAnswer}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Fixed-Price Quote →</Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="kit-btn kit-btn--whatsapp">
              <WhatsAppIcon /> WhatsApp {PHONE_DISPLAY}
            </a>
            <a href={`tel:${PHONE_TEL}`} className="kit-btn kit-btn--ghost"><Glyph value="📞" size={18} /> Call Us</a>
          </>
        }
      />
      <StatsBand />

      <SplitImage image="/images/hero/team.webp" alt="DEVSYNX team reviewing a project" tag={page.introTag} title={page.introTitle}>
        {page.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </SplitImage>

      {page.highlights ? (
        <CardGrid alt tag={page.highlights.tag} title={page.highlights.title} cards={page.highlights.cards} />
      ) : null}

      <ClientLogoWall />

      <CardGrid alt tag="What We Build" title={page.servicesTitle} cards={page.services} />

      {/* Long-form guide (page-specific) */}
      {page.guide?.length ? (
        <section className="city-section">
          <div className="container">
            <div className="city-section__header">
              <span className="city-section__tag">Guide</span>
              <h2 className="city-section__title">{page.guideTitle ?? "What You Need to Know"}</h2>
            </div>
            <div className="guide">
              {page.guide.map((g) => (
                <div className="guide__item" key={g.heading}>
                  <h3>{g.heading}</h3>
                  <p>{g.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.slug === "ai-seo-agency" ? (
        <SeoProof set="ai" />
      ) : ["seo-agency-dubai", "local-seo-dubai", "seo-agency-abu-dhabi", "seo-company-sharjah", "seo-company-qatar", "seo-company-kuwait"].includes(page.slug) ? (
        <SeoProof set="gulf" />
      ) : page.slug.startsWith("seo-services-") ? (
        <SeoProof set="pakistan" />
      ) : null}

      {caseStudies.length > 0 ? (
        <section className="kit-section">
          <div className="container">
            <SectionHead tag="Verified Results" title={page.caseStudiesTitle} desc="Live projects you can open and test, each with a full case study." />
            <div className="kit-insights">
              {caseStudies.map((c) => (
                <Link href={`/clients/${c.id}/`} className="kit-insight" key={c.id}>
                  <div className="kit-insight__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt={`${c.clientName} project`} loading="lazy" width={1200} height={675} />
                  </div>
                  <div className="kit-insight__body">
                    <span className="kit-insight__kicker">{c.region}</span>
                    <h3 className="kit-insight__title">{c.clientName}</h3>
                    <p className="kit-card__text">{c.tagline}</p>
                    <span className="kit-insight__more">View case study →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <EngagementModels />

      {/* Pricing / engagement */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Clear Estimates</span>
            <h2 className="city-section__title">{page.pricingTitle}</h2>
            <p className="city-section__desc">{page.pricingNote}</p>
          </div>
          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>{page.pricingColumns[0]}</th>
                  <th>{page.pricingColumns[1]}</th>
                  <th>{page.pricingColumns[2]}</th>
                  <th>{page.pricingColumns[3]}</th>
                </tr>
              </thead>
              <tbody>
                {page.pricing.map((r) => (
                  <tr key={r[0]}>
                    <td><strong>{r[0]}</strong></td>
                    <td>{r[1]}</td>
                    <td><span className="price-tag">{r[2]}</span></td>
                    <td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="price-cta">
            <p className="price-cta__text">
              <strong>Have a tighter budget?</strong> Send us your idea and budget on WhatsApp. We&apos;ll suggest a
              plan that fits, often with a smaller first version you can grow later.
            </p>
            <a
              href={`https://wa.me/923029462542?text=${encodeURIComponent(`Hi DEVSYNX, I saw your ${page.serviceName.toLowerCase()} prices${page.placeLabel ? ` for ${page.placeLabel}` : ""} and want a quote that fits my budget.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon /> Get a price for my budget
            </a>
          </div>
        </div>
      </section>

      <TechStackStrip />

      {/* Areas + related */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Coverage</span>
            <h2 className="city-section__title">{page.areasTitle}</h2>
            <p className="city-section__desc">{page.areasNote}</p>
            <div className="area-tags" style={{ justifyContent: "center" }}>
              {page.areas.map((a) => (
                <span className="area-tag" key={a}>{a}</span>
              ))}
            </div>
          </div>
          {cityServices ? (
            <p className="city-section__desc" style={{ marginTop: 24, textAlign: "center" }}>
              More DEVSYNX services in {cityServices.city}:{" "}
              {cityServices.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? (i === cityServices.links.length - 1 ? " and " : ", ") : ""}
                  <Link href={l.href} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{l.label}</Link>
                </span>
              ))}
              .
            </p>
          ) : null}
          <div className="city-grid" style={{ marginTop: "32px" }}>
            {page.related.map((r) => (
              <Link href={r.href} className="city-card city-card__link" key={r.href} style={{ textDecoration: "none" }}>
                {r.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {CORE_SERVICE_PATHS.has(page.path) ? <CoreServiceLinks currentPath={page.path} /> : null}

      <InsightsCards seed={page.slug} />

      {/* FAQ */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Got Questions?</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>
          <div className="city-faq-list">
            {page.faqs.map((f) => (
              <div className="city-faq-item" key={f.question}>
                <h3 className="city-faq-question">{f.question}</h3>
                <p className="city-faq-answer">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadForm context={page.path} variant={page.serviceName === "SEO Services" ? "seo" : "default"} place={page.areaType === "City" ? page.placeLabel : undefined} />

      <div className="city-sticky-bar">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" style={{ background: "#25d366", color: "#000" }}>
          <WhatsAppIcon /> WhatsApp
        </a>
        <a href={`tel:${PHONE_TEL}`} style={{ background: "#06909d", color: "#fff" }}>
          <Glyph value="📞" size={18} /> Call Now
        </a>
      </div>
    </div>
  );
}
