import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero, StatsBand, ClientLogoWall, EngagementModels, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { SeoProof } from "@/components/seo-portfolio/SeoProof";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Services in Islamabad | SEO Company & Expert",
  description: "SEO company in Islamabad and Rawalpindi: Google Maps rankings, technical SEO and content by in-house SEO experts and developers. Free SEO audit, plans from PKR 25,000/mo.",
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

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://devsynx.com/seo-services-islamabad/#service",
    name: "DEVSYNX: SEO Company in Islamabad and Rawalpindi",
    url: "https://devsynx.com/seo-services-islamabad/",
    logo: "https://devsynx.com/icon.png",
    image: "https://devsynx.com/icon.png",
    description: "SEO company serving Islamabad and Rawalpindi: Google Maps rankings, technical SEO, content and link building by in-house SEO specialists and developers.",
    telephone: "+92-302-946-2542",
    email: "info@devsynx.com",
    priceRange: "PKR 25,000 - 75,000 per month",
    parentOrganization: { "@id": "https://devsynx.com/#organization" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Old Airport Road, Chaklala Cantt.",
      addressLocality: "Rawalpindi",
      addressRegion: "Punjab",
      postalCode: "46000",
      addressCountry: "PK",
    },
    hasMap: "https://maps.google.com/maps?cid=4755994376785600381",
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
    ],
    serviceType: "Search Engine Optimization",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I meet your SEO team in person?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi, a short drive from Islamabad. Twin-city clients can meet the SEO specialist and developers on their account; day-to-day updates run on WhatsApp.",
        },
      },
      {
        "@type": "Question",
        name: "What happens in the first three months of SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Weeks 1\u20132: audit and quick technical fixes. Month 1: Google Business Profile and keyword map. Month 2: new service and area pages and a reviews routine. Month 3: directory listings, genuine mentions and your first full report.",
        },
      },
      {
        "@type": "Question",
        name: "How much does SEO cost in Pakistan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It ranges widely, from low-cost freelancer packages to agencies charging several hundred thousand rupees a month. Our Islamabad plans are fixed at PKR 25,000, 45,000 or 75,000 a month depending on the number of locations, keywords and pages, with the monthly work list written in the proposal.",
        },
      },
      {
        "@type": "Question",
        name: "Can ChatGPT do SEO for my business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Only part of it. AI tools help with ideas and first drafts, but they cannot fix your website, manage your Google Business Profile, earn genuine reviews and links, or check real rankings. We use AI to work faster, with people checking every page.",
        },
      },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <ImageHero
        image={heroImageFor("seo-services-islamabad")}
        badge={<>Google Maps 3-Pack · Technical SEO · Islamabad &amp; Rawalpindi</>}
        title={<>SEO Company &amp; SEO Services in <span>Islamabad</span> That Bring Calls</>}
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

      <SeoProof set="pakistan" alt />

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

      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Questions Before You Hire</span>
            <h2 className="city-section__title">SEO Costs, AI Search and Free Audits in Islamabad</h2>
            <p className="city-section__desc">
              The questions Islamabad business owners ask us most before starting SEO.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">What SEO Costs in Pakistan</h3>
              <p className="city-card__text">
                Prices range from cheap freelancer link packages to agencies charging several hundred thousand rupees a month. Compare what is done each month, not only the fee. Our Islamabad plans are PKR 25,000 a month for one local branch, PKR 45,000 for growth SEO and PKR 75,000 for e-commerce, with the work list written in the proposal.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">What the Free SEO Audit Covers</h3>
              <p className="city-card__text">
                We check which of your pages Google has indexed, which searches you already appear for, your speed on mobile, your Google Business Profile, and how your nearest competitors in Islamabad and Rawalpindi compare. You get a short written list of the fixes that matter most, on WhatsApp or email, whether or not you hire us.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Can ChatGPT Do Your SEO?</h3>
              <p className="city-card__text">
                AI tools help with keyword ideas and first drafts, and we use them. They cannot fix your website's code, set up your Google profile, earn real reviews and links, or check what is ranking in the twin cities today. We use AI to save time and people who know your business to check every page.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Showing Up in AI Answers</h3>
              <p className="city-card__text">
                Google AI Overviews and ChatGPT increasingly answer 'best SEO company' and service questions directly. Clear answers on your pages, structured data, and the same business details everywhere online make your business easier for these tools to name.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Your First 90 Days</span>
            <h2 className="city-section__title">What Our SEO Agency in Islamabad Does in the First Three Months</h2>
            <p className="city-section__desc">
              A clear plan, written into your proposal, so you know what is being done every month and what it should change.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">Week 1–2: Audit and Quick Fixes</h3>
              <p className="city-card__text">
                We check indexing, speed, titles and your Google Business Profile, then fix the problems that block rankings, such as missing pages in Google, slow mobile pages or the wrong profile category.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Month 1: Profile and Keyword Map</h3>
              <p className="city-card__text">
                Your Business Profile is completed with services, photos and posts, and every important search, such as your service plus Islamabad, Rawalpindi or a sector like F-7 or G-11, is mapped to one page.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Month 2: Pages and Reviews</h3>
              <p className="city-card__text">
                New or improved service and area pages go live, and your staff start a simple WhatsApp routine for asking customers for reviews. We reply to every review on your behalf if you wish.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Month 3: Links and First Report</h3>
              <p className="city-card__text">
                We list you on relevant twin-city and Pakistani directories and look for genuine mentions. Your report shows calls, WhatsApp messages and rankings against the starting point from week 1.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Meet Us in Person</h3>
              <p className="city-card__text">
                Our office is on Old Airport Road in Chaklala Cantt, Rawalpindi, a short drive from Islamabad. Twin-city clients can meet the SEO specialist and developers working on their account.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Your SEO Expert on WhatsApp</h3>
              <p className="city-card__text">
                One SEO specialist owns your account and answers you directly, with developers and writers on the same team, so you are not passed between freelancers.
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
              <h3 className="city-faq-question">Can I meet your SEO team in person?</h3>
              <p className="city-faq-answer">
                Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi, a short drive from Islamabad. Twin-city clients can meet the SEO specialist and developers on their account; day-to-day updates run on WhatsApp.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What happens in the first three months of SEO?</h3>
              <p className="city-faq-answer">
                Weeks 1–2: audit and quick technical fixes. Month 1: Google Business Profile and keyword map. Month 2: new service and area pages and a reviews routine. Month 3: directory listings, genuine mentions and your first full report.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How much does SEO cost in Pakistan?</h3>
              <p className="city-faq-answer">
                It ranges widely, from low-cost freelancer packages to agencies charging several hundred thousand rupees a month. Our Islamabad plans are fixed at PKR 25,000, 45,000 or 75,000 a month depending on the number of locations, keywords and pages, with the monthly work list written in the proposal.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can ChatGPT do SEO for my business?</h3>
              <p className="city-faq-answer">
                Only part of it. AI tools help with ideas and first drafts, but they cannot fix your website, manage your Google Business Profile, earn genuine reviews and links, or check real rankings. We use AI to work faster, with people checking every page.
              </p>
            </div>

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

      <LeadForm context="/seo-services-islamabad/" variant="seo" place="Islamabad" />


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
