import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero, StatsBand, ClientLogoWall, EngagementModels, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Services in Islamabad from PKR 25,000/mo",
  description: "SEO services in Islamabad from PKR 25,000 a month: Google Maps rankings, technical fixes and content that brings enquiries. Free SEO audit on WhatsApp.",
  path: "/seo-services-islamabad/",
  keywords: [
    "seo services in islamabad",
    "seo company in islamabad",
    "seo expert islamabad",
    "seo services rawalpindi",
    "local seo services islamabad",
    "best seo company in islamabad",
  ],
});

export default function SeoServicesIslamabadPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pakistan", path: "/pakistan/" },
    { name: "SEO Services Islamabad", path: "/seo-services-islamabad/" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Search Engine Optimization",
    name: "DEVSYNX - SEO Services in Islamabad",
    description: "Local SEO, Google Maps 3-pack rankings, technical SEO, and link building for businesses in Islamabad and Rawalpindi.",
    provider: { "@id": "https://devsynx.com/#organization" },
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is SEO or Google Ads better for a business in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ads bring calls from the first day but stop when you stop paying; SEO takes a few months but keeps bringing enquiries without paying per click. Many Islamabad businesses run a small Google Ads budget while SEO builds, then reduce ad spend as organic rankings grow.",
        },
      },
      {
        "@type": "Question",
        name: "What do you need from me to start SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Access to your website, Google Business Profile and Search Console, a list of your services and areas, and a few photos of your office and work. We handle the rest and send a written 90-day plan after the free audit.",
        },
      },
      {
        "@type": "Question",
        name: "How much do SEO services cost in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Local SEO for one twin-city location starts at PKR 25,000 to PKR 35,000 per month. Comprehensive business SEO with on-page technical fixes and content ranges from PKR 45,000 to PKR 65,000 per month. National or e-commerce SEO ranges from PKR 75,000+. We quote fixed monthly fees with zero hidden charges after a complimentary audit.",
        },
      },
      {
        "@type": "Question",
        name: "How long does SEO take to show results in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Google Maps 3-pack and localized long-tail keywords typically begin moving within 6 to 10 weeks. Highly competitive search terms usually require 4 to 6 months of steady authority building. We provide live monthly Google Search Console reports so you can track organic impressions and calls increasing every week.",
        },
      },
      {
        "@type": "Question",
        name: "Do you specialize in local SEO for Google Maps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Google Maps 3-pack dominance is the core of our local SEO service. We optimize your Google Business Profile (GBP), manage categories, implement geo-tagged photo workflows, build localized twin-city citations, and track ranking grids across specific Islamabad sectors (F-6 to F-11, Blue Area, I-8) and Rawalpindi.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer SEO services in Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We manage SEO for businesses in Saddar, Bahria Town, DHA, and Satellite Town. If your business is registered in Rawalpindi, your Google Map Pack visibility anchors around your address, and our localized strategy targets high-intent queries across Rawalpindi.",
        },
      },
      {
        "@type": "Question",
        name: "Can you guarantee number 1 ranking on Google?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No ethical agency can guarantee #1 rankings because Google algorithm updates and competitors evolve continuously. However, we guarantee our engineering work: comprehensive technical fixes, written task roadmaps, white-hat backlink outreach, and transparent monthly performance reporting.",
        },
      },
      {
        "@type": "Question",
        name: "Do I get a dedicated SEO expert in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Each account has an SEO lead who plans the work and reports to you, supported by our developers and writers. You can call or meet them in Rawalpindi or Islamabad.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between an SEO expert and an SEO company?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A single SEO expert can plan and advise but usually cannot change your website code or write all the content. An SEO company with developers and writers can carry out the whole plan, which is why results come faster.",
        },
      },
      {
        "@type": "Question",
        name: "How do I choose an SEO company in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask to see Search Console results from real clients, a written plan for the first three months, and confirmation that your website, Google Business Profile and Analytics stay in your name. Check whether the company can change your website code itself, and avoid anyone promising guaranteed number 1 rankings or selling thousands of cheap backlinks.",
        },
      },
      {
        "@type": "Question",
        name: "Which Islamabad businesses do you do SEO for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Mostly clinics and healthcare providers, schools and training institutes, real estate and housing projects, IT and consulting firms, restaurants and local service businesses. Each gets keywords and pages built around the services it sells and the sectors it serves.",
        },
      }
    ],
  };

  return (
    <div className="city-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <ImageHero
        image={heroImageFor("seo-services-islamabad")}
        badge={<>Google Maps 3-Pack · Technical SEO · Islamabad &amp; Rawalpindi</>}
        title={<>SEO Services in <span>Islamabad</span> That Bring Calls, Not Just Traffic</>}
        subtitle={<><strong>DEVSYNX</strong> provides SEO services in Islamabad and Rawalpindi: Google Business Profile and map pack ranking, technical SEO, localized content, and high-DA backlinks. We start with a free audit, agree on target commercial keywords, and report rankings, phone calls, and qualified leads from Search Console and GA4 every month.</>}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Fixed-Price Quote →</Link>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20please%20audit%20my%20website%20for%20SEO%20in%20Islamabad." target="_blank" rel="noopener noreferrer" className="kit-btn kit-btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
            <a href="tel:+923029462542" className="kit-btn kit-btn--ghost"><Glyph value="📞" size={18} /> Call Us</a>
          </>
        }
      />
      <StatsBand />
      <ClientLogoWall />

      {/* Verified SEO Results */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Proof Over Promises</span>
            <h2 className="city-section__title">Verified Organic Results Shipped by DEVSYNX</h2>
            <p className="city-section__desc">
              We manage enterprise SEO with live Search Console verification. Real traffic and ranking growth for our clients:
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>EdTech Ranking Push</span>
              <h3 className="city-card__title">ProGenius Students</h3>
              <p className="city-card__text">
                Scaled organic search from scratch to <strong>22,600+ clicks</strong> and <strong>139,000+ impressions</strong> with an average ranking position of 7.8 within 90 days.
              </p>
              <Link href="/clients/progenius-students-seo/" className="city-card__link">View Case Study →</Link>
            </div>

            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Corporate FinTech SEO</span>
              <h3 className="city-card__title">RBO Accounting</h3>
              <p className="city-card__text">
                Grew high-intent organic corporate accounting impressions by <strong>+340%</strong> in 90 days, capturing first-page rankings for commercial accounting queries.
              </p>
              <Link href="/clients/rbo-accounting/" className="city-card__link">View Case Study →</Link>
            </div>

            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Local Healthcare SEO</span>
              <h3 className="city-card__title">Acute Pharmacy</h3>
              <p className="city-card__text">
                Achieved <strong>#1 position</strong> in the local Google Map Pack for target pharmacy and prescription searches, generating daily walk-ins and phone calls.
              </p>
              <Link href="/clients/acutepharmacy/" className="city-card__link">View Case Study →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Islamabad SEO Services Include */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">What We Deliver</span>
            <h2 className="city-section__title">Comprehensive SEO Services in Islamabad</h2>
            <p className="city-section__desc">
              Unlike traditional agencies that only write blog posts, DEVSYNX is an engineering firm. We optimize the underlying code, server response times, schema, and local citations.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📍" /></div>
              <h3 className="city-card__title">Google Maps &amp; GBP 3-Pack</h3>
              <p className="city-card__text">
                Complete Google Business Profile optimization, category matching, localized twin-city citation audits, and geotagged updates to dominate map search.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="⚙️" /></div>
              <h3 className="city-card__title">Developer-Level Technical SEO</h3>
              <p className="city-card__text">
                Fixing Core Web Vitals, server caching, schema markup (JSON-LD), crawl budgets, canonicalization, and mobile indexability directly in the codebase.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="✍️" /></div>
              <h3 className="city-card__title">Commercial Keyword Strategy</h3>
              <p className="city-card__text">
                Targeting high-intent buyer searches in English, Roman Urdu, and Islamabad sector terms to attract actual purchasing customers, not empty clicks.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🔗" /></div>
              <h3 className="city-card__title">High-DA Backlink Outreach</h3>
              <p className="city-card__text">
                White-hat editorial link acquisition from authentic Pakistani and global technology and industry platforms. Zero PBNs or spam link farms.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🤖" /></div>
              <h3 className="city-card__title">AI Search Optimization (GEO/AEO)</h3>
              <p className="city-card__text">
                Optimizing your brand for inclusion in Google AI Overviews, ChatGPT Search, and Perplexity through entity schema, direct answer blocks, and citations.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📊" /></div>
              <h3 className="city-card__title">Transparent Monthly Reporting</h3>
              <p className="city-card__text">
                Direct Search Console and Google Analytics 4 reporting. Track organic ranking positions, phone call clicks, WhatsApp leads, and keyword progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Developers Do SEO Better */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">The DEVSYNX Advantage</span>
            <h2 className="city-section__title">Why Choose an SEO Company with In-House Developers?</h2>
            <p className="city-section__desc">
              Most marketing agencies cannot fix website code. They send 20-page PDF audit reports with lists of technical problems and tell you to find a developer to fix them.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">We Fix the Code Ourselves</h3>
              <p className="city-card__text">
                At DEVSYNX, our software engineers modify the Next.js, WordPress, or Shopify code directly. We fix LCP, CLS, structured data, and robots.txt in hours, not weeks.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Faster Indexing of New Pages</h3>
              <p className="city-card__text">
                We submit new and updated pages through Google Search Console and IndexNow (used by Bing), and fix the crawl and indexing problems that keep pages out of search.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Zero Third-Party Delays</h3>
              <p className="city-card__text">
                One accountable partner handles the entire funnel: from high-speed hosting and frontend code to keyword content and local Google Maps optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO playbook */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Local SEO Playbook</span>
            <h2 className="city-section__title">How We Rank Islamabad and Rawalpindi Businesses on Google</h2>
            <p className="city-section__desc">
              Local SEO in the twin cities is won sector by sector. This is the routine we follow for every local client.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">Rank Across Sectors, Not Just Your Pin</h3>
              <p className="city-card__text">
                Google Maps results depend on where the searcher is standing. A clinic in F-8 can rank first in F-8 and not appear at all for someone in G-11, I-8 or Bahria Town. We check your visibility across the sectors you serve and build area pages so you show up beyond your own street.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Google Business Profile Done Properly</h3>
              <p className="city-card__text">
                The right primary category, every service listed, a clear description, real photos of your office and team at work, weekly posts and answered questions. These details decide whether you appear in the map pack for searches in Blue Area, the F and G sectors or Rawalpindi.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">A Steady Flow of Reviews</h3>
              <p className="city-card__text">
                Reviews are one of the strongest local ranking signals. We set up a simple routine to ask happy customers on WhatsApp after each job, and reply to every review, so your rating and review count keep growing every month.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Pages for Each Service You Sell</h3>
              <p className="city-card__text">
                One homepage cannot rank for everything. Separate pages for each service, with prices, process, FAQs and examples from Islamabad clients, match what people search and give Google a clear reason to rank you.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Local Citations and Mentions</h3>
              <p className="city-card__text">
                Your name, address and phone must match everywhere: business directories, maps, social profiles and chamber or association listings. We also look for genuine mentions on Islamabad and Rawalpindi websites, which build local authority.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Measure Calls, Not Just Rankings</h3>
              <p className="city-card__text">
                We track phone calls, WhatsApp clicks, direction requests and form enquiries from Google, so every monthly report shows how many real customers SEO brought, not only keyword positions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Works on Your Islamabad SEO */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Your SEO Team</span>
            <h2 className="city-section__title">Who Works on Your Islamabad SEO</h2>
            <p className="city-section__desc">
              When you hire an SEO company, you should know who is actually doing the work. At DEVSYNX, your account is handled by a small team rather than passed between freelancers.
            </p>
          </div>
          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">An SEO lead who owns your results</h3>
              <p className="city-faq-answer">
                One person plans your keywords, priorities and monthly roadmap, joins your calls and explains what changed in plain language.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Developers for technical fixes</h3>
              <p className="city-faq-answer">
                Speed problems, indexing issues, redirects and schema are fixed directly in your website code by our own developers, not just listed in a report.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Writers for service and area pages</h3>
              <p className="city-faq-answer">
                Pages are written for the way Islamabad and Rawalpindi customers search, including area pages for sectors such as Blue Area, F-7, G-11, DHA and Bahria Town where you genuinely serve customers.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Monthly reporting you can check</h3>
              <p className="city-faq-answer">
                Every month you see Search Console clicks and positions, Google Business Profile calls and direction requests, and enquiries, and you can have your own access to Search Console to check the numbers yourself.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Your first month of SEO</h3>
              <p className="city-faq-answer">
                Week one is a full audit of your website, Google Business Profile and competitors in Islamabad. In weeks two and three we fix technical problems, rewrite titles and the main service pages, and clean up your Business Profile categories, services and photos. By the end of the month you receive a written plan for the next two months and a first report from Search Console.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do I get a dedicated SEO expert in Islamabad?</h3>
              <p className="city-faq-answer">
                Yes. Each account has an SEO lead who plans the work and reports to you, supported by our developers and writers. You can call or meet them in Rawalpindi or Islamabad.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What is the difference between an SEO expert and an SEO company?</h3>
              <p className="city-faq-answer">
                A single SEO expert can plan and advise but usually cannot change your website code or write all the content. An SEO company with developers and writers can carry out the whole plan, which is why results come faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Packages Table */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Monthly Retainers</span>
            <h2 className="city-section__title">SEO Plans &amp; Pricing in Islamabad</h2>
            <p className="city-section__desc">
              Transparent monthly retainer plans with no hidden agency markups. Fixed monthly deliverables:
            </p>
          </div>

          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Monthly Price (PKR)</th>
                  <th>Target Scope</th>
                  <th>Deliverables</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Local Map Pack SEO</strong></td>
                  <td><span className="price-tag">PKR 25,000 / mo</span></td>
                  <td>1 Location (Islamabad or Rawalpindi)</td>
                  <td>GBP optimization, citation building, review strategy, monthly ranking grid report</td>
                </tr>
                <tr>
                  <td><strong>Full Business SEO</strong></td>
                  <td><span className="price-tag">PKR 45,000 / mo</span></td>
                  <td>Up to 25 Target Keywords</td>
                  <td>Technical code fixes, 4 optimized content articles/mo, schema setup, authority links</td>
                </tr>
                <tr>
                  <td><strong>E-Commerce / Enterprise</strong></td>
                  <td><span className="price-tag">PKR 75,000 / mo</span></td>
                  <td>50+ Commercial Keywords</td>
                  <td>Collection &amp; product SEO, speed tuning, competitive gap blitz, high-DA outreach</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="price-cta">
            <p className="price-cta__text">
              <strong>Have a tighter budget?</strong> Send us your idea and budget on WhatsApp. We&apos;ll suggest a plan
              that fits, often with a smaller first version you can grow later.
            </p>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20saw%20your%20SEO%20prices%20for%20Islamabad%20and%20want%20a%20quote%20that%20fits%20my%20budget." target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon /> Get a price for my budget
            </a>
          </div>
        </div>
      </section>

      <EngagementModels />

      <InsightsCards seed="seo-services-islamabad" />

      {/* FAQs */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Got Questions?</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>

          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Is SEO or Google Ads better for a business in Islamabad?</h3>
              <p className="city-faq-answer">
                Ads bring calls from the first day but stop when you stop paying; SEO takes a few months but keeps bringing enquiries without paying per click. Many Islamabad businesses run a small Google Ads budget while SEO builds, then reduce ad spend as organic rankings grow.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What do you need from me to start SEO?</h3>
              <p className="city-faq-answer">
                Access to your website, Google Business Profile and Search Console, a list of your services and areas, and a few photos of your office and work. We handle the rest and send a written 90-day plan after the free audit.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How much do SEO services cost in Islamabad?</h3>
              <p className="city-faq-answer">
                Local SEO for one twin-city location starts at PKR 25,000 to PKR 35,000 per month. Comprehensive business SEO with on-page technical fixes and content ranges from PKR 45,000 to PKR 65,000 per month. National or e-commerce SEO ranges from PKR 75,000+. We quote fixed monthly fees with zero hidden charges after a complimentary audit.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How long does SEO take to show results in Islamabad?</h3>
              <p className="city-faq-answer">
                Google Maps 3-pack and localized long-tail keywords typically begin moving within 6 to 10 weeks. Highly competitive search terms usually require 4 to 6 months of steady authority building. We provide live monthly Google Search Console reports so you can track organic impressions and calls increasing every week.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you specialize in local SEO for Google Maps?</h3>
              <p className="city-faq-answer">
                Yes. Google Maps 3-pack dominance is the core of our local SEO service. We optimize your Google Business Profile (GBP), manage categories, implement geo-tagged photo workflows, build localized twin-city citations, and track ranking grids across specific Islamabad sectors (F-6 to F-11, Blue Area, I-8) and Rawalpindi.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you offer SEO services in Rawalpindi?</h3>
              <p className="city-faq-answer">
                Yes. We manage SEO for businesses in Saddar, Bahria Town, DHA, and Satellite Town. If your business is registered in Rawalpindi, your Google Map Pack visibility anchors around your address, and our localized strategy targets high-intent queries across Rawalpindi.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How do I choose an SEO company in Islamabad?</h3>
              <p className="city-faq-answer">
                Ask to see Search Console results from real clients, a written plan for the first three months, and confirmation that your website, Google Business Profile and Analytics stay in your name. Check whether the company can change your website code itself, and avoid anyone promising guaranteed number 1 rankings or selling thousands of cheap backlinks.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Which Islamabad businesses do you do SEO for?</h3>
              <p className="city-faq-answer">
                Mostly clinics and healthcare providers, schools and training institutes, real estate and housing projects, IT and consulting firms, restaurants and local service businesses. Each gets keywords and pages built around the services it sells and the sectors it serves.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can you guarantee number 1 ranking on Google?</h3>
              <p className="city-faq-answer">
                No ethical agency can guarantee #1 rankings because Google algorithm updates and competitors evolve continuously. However, we guarantee our engineering work: comprehensive technical fixes, written task roadmaps, white-hat backlink outreach, and transparent monthly performance reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LeadForm context="/seo-services-islamabad/" />


      {/* Mobile Sticky Bar */}
      <div className="city-sticky-bar">
        <a
          href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20please%20audit%20my%20website%20for%20SEO%20in%20Islamabad."
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: "#25d366", color: "#000" }}
        >
          <WhatsAppIcon /> WhatsApp
        </a>
        <a href="tel:+923029462542" style={{ background: "#06909d", color: "#fff" }}>
          <Glyph value="📞" size={18} /> Call Now
        </a>
      </div>
    </div>
  );
}
