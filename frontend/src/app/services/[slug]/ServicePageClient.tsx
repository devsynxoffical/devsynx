import { WhatsAppIcon } from "@/components/kit/Glyph";
import "@/styles/service-detail.css";
import "@/styles/clients.css";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CoreServiceLinks } from "@/components/CoreServiceLinks";
import { cityPagesFor } from "@/seo/cityClusters";
import { FAQ } from "@/components/FAQ";
import { PortfolioCardThumbnail } from "@/components/PortfolioCardThumbnail";
import { clientProjects } from "@/data/clients";
import type { Service } from "@/data/services";
import { ImageHero, StatsBand, EngagementModels, TechStackStrip, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";

function getServiceCaseStudies(serviceSlug: string) {
  const map: Record<string, string[]> = {
    "seo-services": ["productboxeswholesale", "topcustomboxes", "rankmora"],
    "custom-web-development": ["zingo-assist", "odoo-service", "alphamedi-assist"],
    "mobile-app-development": ["spicify-app", "ballchart", "zeparty", "suuvo", "sigma-smart-tech", "superhuman-mail"],
    "saas-product-development": ["entiix", "installmentguard", "devsynx-platform"],
    "ui-ux-design": ["subdiv", "rebecca-minkoff", "ui-ux-design-portfolio"],
    "ecommerce-solutions": ["purrchase-ai", "doughi", "dr-said-skin-shop"],
    "progressive-web-apps": ["superhuman-mail", "glitchy-digital-marketing", "suuvo"],
    "devops-cicd": ["mdt-control", "rankmora", "devsynx-platform"],
    "cloud-migration": ["smart-links-cabling", "google-workspace-security", "mdt-control"],
    "microservices-architecture": ["devsynx-platform", "entiix", "installmentguard"],
    "serverless-computing": ["rankmora", "ai-calling-agent", "entiix"],
    "cloud-security-compliance": ["employee-security-crm", "google-workspace-security", "quickdoctor-ie"],
    "ai-automation": ["ai-calling-agent", "purrchase-ai", "entiix"],
    "voice-ai-bots": ["ai-calling-agent", "whatsapp-business-api", "contractor-leads"],
    "process-automation": ["contractor-leads", "devsynx-attendance-hr", "employee-security-crm"],
    "predictive-analytics": ["entiix", "rankmora", "scale-with-ads"],
    "nlp-text-mining": ["ai-calling-agent", "google-review-removal", "superhuman-mail"],
    "api-development-integration": ["whatsapp-business-api", "smart-links-cabling", "installmentguard"],
    "quality-assurance-testing": ["quickdoctor-ie", "ballchart", "sigma-smart-tech"],
    "cybersecurity-auditing": ["google-workspace-security", "employee-security-crm", "installmentguard"],
    "legacy-system-modernization": ["odoo-service", "rbo-accounting", "nw-canvas"],
  };

  const projectIds = map[serviceSlug] || ["zingo-assist", "entiix", "odoo-service"];
  return projectIds
    .map((id) => clientProjects.find((p) => p.id === id))
    .filter((p): p is (typeof clientProjects)[0] => Boolean(p));
}

interface ServicePageClientProps {
  service: Service;
  relatedServices: Service[];
}

export function ServicePageClient({ service, relatedServices }: ServicePageClientProps) {
  return (
    <>
      <ImageHero
        image={heroImageFor(service.slug)}
        badge={<Link href="/services/" style={{ color: "inherit", textDecoration: "none" }}>← All Services · {service.category}</Link>}
        title={service.title}
        subtitle={service.description}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Free Quote →</Link>
            <a
              href={`https://wa.me/923029462542?text=${encodeURIComponent(`Hi DEVSYNX, I am interested in ${service.shortTitle}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="kit-btn kit-btn--whatsapp"
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
          </>
        }
      />
      <StatsBand />

      {/* Overview Section */}
      <section className="section">
        <div className="container">
          <div className="service-overview">
            <AnimatedSection animation="fade-right" className="service-overview__content">
              <span className="section__label" style={{ paddingLeft: 0 }}>Overview</span>
              <h2 className="section__title" style={{ textAlign: 'left' }}>
                What is <span className="text-gradient">{service.shortTitle}</span>?
              </h2>
              <p className="service-overview__text">{service.longDescription}</p>
              {service.slug === "ai-automation" ? (
                <p className="service-overview__text">
                  Need a team to build and run it end to end? See our{" "}
                  <Link href="/ai-automation-agency/" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>AI automation agency</Link>{" "}
                  page for voice agents, WhatsApp chatbots and live deployments.
                </p>
              ) : null}
              <div className="service-overview__highlights">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="service-overview__highlight">
                    <div className="service-overview__highlight-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fade-left" delay={200} className="service-overview__visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/team.webp"
                alt={`DEVSYNX team working on a ${service.shortTitle.toLowerCase()} project`}
                loading="lazy"
                width={1344}
                height={752}
                style={{ width: "100%", height: "auto", borderRadius: "18px", boxShadow: "var(--shadow-lg)" }}
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* In-depth guide (service-specific) */}
      {service.guide && service.guide.length > 0 ? (
        <section className="section section--alt">
          <div className="container" style={{ maxWidth: "900px" }}>
            <AnimatedSection animation="fade-up">
              <div className="section__header">
                <span className="section__label">Guide</span>
                <h2 className="section__title">{service.guideTitle ?? `${service.shortTitle}: What You Need to Know`}</h2>
              </div>
            </AnimatedSection>
            <div style={{ display: "grid", gap: "28px" }}>
              {service.guide.map((g) => (
                <div key={g.heading}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "10px", color: "var(--color-dark)" }}>{g.heading}</h3>
                  <p style={{ lineHeight: 1.75, color: "var(--color-text)" }}>{g.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Key Features - Bento Grid */}
      <section className="section section--alt">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header">
              <span className="section__label">Features</span>
              <h2 className="section__title">
                Key Features & <span className="text-gradient">Capabilities</span>
              </h2>
              <p className="section__subtitle">
                Everything you need for a complete {service.shortTitle.toLowerCase()} solution.
              </p>
            </div>
          </AnimatedSection>
          <div className="bento-grid">
            {service.features.map((feature, index) => (
              <AnimatedSection key={feature} animation="fade-up" delay={index * 80}>
                <div className={`bento-card ${index === 0 ? 'bento-card--large' : ''}`}>
                  <div className="bento-card__number">{String(index + 1).padStart(2, "0")}</div>
                  <div className="bento-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <h3 className="bento-card__title">{feature}</h3>
                  <div className="bento-card__line" style={{ background: service.gradient }}></div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header">
              <span className="section__label">Applications</span>
              <h2 className="section__title">
                Use Cases & <span className="text-gradient">Applications</span>
              </h2>
              <p className="section__subtitle">
                See how businesses leverage {service.shortTitle.toLowerCase()} to drive results.
              </p>
            </div>
          </AnimatedSection>
          <div className="usecase-grid">
            {service.useCases.map((useCase, index) => (
              <AnimatedSection key={useCase} animation="fade-up" delay={index * 100}>
                <div className="usecase-card">
                  <div className="usecase-card__icon-wrapper" style={{ background: service.gradient }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <h3 className="usecase-card__title">{useCase}</h3>
                  <p className="usecase-card__desc">
                    {service.useCaseDetails?.[useCase] ??
                      `Tailored ${service.shortTitle.toLowerCase()} solutions designed specifically for ${useCase.toLowerCase()} workflows and requirements.`}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--dark">
        <div className="section__bg-pattern"></div>
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header section__header--light">
              <span className="section__label section__label--light">Our Approach</span>
              <h2 className="section__title section__title--light">
                How We Deliver <span className="text-gradient">{service.shortTitle}</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="timeline">
            {(service.process ?? [
              { step: "01", title: "Discovery & Planning", desc: `We analyze your current state, define objectives, and create a detailed roadmap for your ${service.shortTitle.toLowerCase()} project.` },
              { step: "02", title: "Design & Architecture", desc: `Our team designs the solution architecture, creates prototypes, and validates the approach with your stakeholders.` },
              { step: "03", title: "Development & Implementation", desc: `We build your solution using best practices, with regular demos and iterative feedback cycles to ensure quality.` },
              { step: "04", title: "Testing & Quality Assurance", desc: `Rigorous testing including functional, performance, security, and user acceptance testing before launch.` },
              { step: "05", title: "Launch & Optimization", desc: `We deploy your solution, monitor performance, and continuously optimize based on real-world data and feedback.` },
            ]).map((item, index) => (
              <AnimatedSection key={item.step} animation="fade-up" delay={index * 120}>
                <div className="timeline__item">
                  <div className="timeline__marker">
                    <span>{item.step}</span>
                  </div>
                  <div className="timeline__content">
                    <h3 className="timeline__title">{item.title}</h3>
                    <p className="timeline__desc">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <EngagementModels />

      {/* Pricing (service-specific) */}
      {service.pricing && service.pricing.length > 0 ? (
        <section className="section section--alt">
          <div className="container">
            <AnimatedSection animation="fade-up">
              <div className="section__header">
                <span className="section__label">Pricing</span>
                <h2 className="section__title">
                  {service.shortTitle} <span className="text-gradient">Pricing</span>
                </h2>
                {service.pricingNote ? <p className="section__subtitle">{service.pricingNote}</p> : null}
              </div>
            </AnimatedSection>
            <div className="pricing-table-container">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Typical Timeline</th>
                    <th>Price</th>
                    <th>What&apos;s Included</th>
                  </tr>
                </thead>
                <tbody>
                  {service.pricing.map((r) => (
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
                href={`https://wa.me/923029462542?text=${encodeURIComponent(`Hi DEVSYNX, I saw your ${service.shortTitle} prices and want a quote that fits my budget.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon /> Get a price for my budget
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <TechStackStrip />

      <InsightsCards seed={service.slug} />

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header">
              <span className="section__label">FAQ</span>
              <h2 className="section__title">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h2>
              <p className="section__subtitle">
                Common questions about our {service.shortTitle.toLowerCase()} services.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <div className="faq-wrapper">
              <FAQ items={service.faqs} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Production Case Studies */}
      <section className="section" style={{ background: "var(--color-bg)", borderTop: "1px solid var(--color-border)" }}>
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header" style={{ textAlign: "center", marginBottom: "40px" }}>
              <span className="section__label">Proven Track Record</span>
              <h2 className="section__title">
                Featured <span className="text-gradient">Case Studies</span>
              </h2>
              <p className="section__subtitle">
                Explore production systems engineered and launched by Devsynx for {service.shortTitle.toLowerCase()}.
              </p>
            </div>
          </AnimatedSection>

          <div className="portfolio-grid">
            {getServiceCaseStudies(service.slug).map((project) => (
              <div key={project.id} className="portfolio-card">
                <PortfolioCardThumbnail project={project} />
                <div className="portfolio-card__content">
                  <span className="portfolio-card__category">{project.category}</span>
                  <h3 className="portfolio-card__title">{project.clientName}</h3>
                  <div style={{ fontSize: "0.813rem", color: "var(--color-primary)", fontWeight: 700, marginBottom: "8px" }}>
                    {project.domain}
                  </div>
                  <p className="portfolio-card__desc">{project.description}</p>
                  <div className="portfolio-card__actions" style={{ marginTop: "16px" }}>
                    <Link href={`/clients/${project.id}/`} className="btn btn--sm btn--primary" style={{ flex: 1, textAlign: "center" }}>
                      Deep Case Study
                    </Link>
                    {project.websiteUrl && (
                      <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--secondary">
                        Visit ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(() => {
        const byService: Record<string, string[]> = {
          "seo-services": ["seo-services-{c}", "seo-agency-{c}", "digital-marketing-agency-{c}"],
          "custom-web-development": ["web-development-{c}", "web-design-company-{c}"],
          "ecommerce-solutions": ["ecommerce-website-development-{c}"],
          "mobile-app-development": ["app-development-company-{c}"],
        };
        const links = byService[service.slug] ? cityPagesFor(...byService[service.slug]) : [];
        if (!links.length) return null;
        return (
          <nav aria-label="Where we work" className="container" style={{ padding: "32px 24px 0", textAlign: "center" }}>
            <h2 className="section__title" style={{ fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)", marginBottom: 12 }}>
              {({ "seo-services": "SEO & Digital Marketing", "custom-web-development": "Web Development", "ecommerce-solutions": "E-commerce Development", "mobile-app-development": "App Development" } as Record<string, string>)[service.slug] ?? service.shortTitle} by City
            </h2>
            <p style={{ lineHeight: 2 }}>
              {links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " · " : ""}
                  <Link href={l.href} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{l.label}</Link>
                </span>
              ))}
            </p>
          </nav>
        );
      })()}
      <CoreServiceLinks currentPath={`/services/${service.slug}/`} />

      {/* Related Services */}
      <section className="section section--alt">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header">
              <span className="section__label">Explore More</span>
              <h2 className="section__title">
                Related <span className="text-gradient">Services</span>
              </h2>
            </div>
          </AnimatedSection>
          <div className="services-grid services-grid--related">
            {relatedServices.map((s, index) => (
              <AnimatedSection key={s.slug} animation="fade-up" delay={index * 100}>
                <Link href={`/services/${s.slug}/`} className="service-card">
                  <div className="service-card__gradient-bar" style={{ background: s.gradient }}></div>
                  <div className="service-card__header">
                    <div className="service-card__number">{String(index + 1).padStart(2, "0")}</div>
                    <div className="service-card__arrow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                    </div>
                  </div>
                  <h3 className="service-card__title">{s.shortTitle}</h3>
                  <p className="service-card__desc">{s.description}</p>
                  <span className="service-card__link">
                    Learn more
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <LeadForm context={`/services/${service.slug}/`} />
    </>
  );
}
