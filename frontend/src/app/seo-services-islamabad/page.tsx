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

/** One list for both the visible FAQ and the FAQ schema. */
const FAQS: { q: string; a: string }[] = [
  {
    q: "How much do SEO services cost in Islamabad?",
    a: "Our plans are fixed: PKR 25,000 a month for one location on Google Maps, PKR 45,000 for full business SEO and PKR 75,000 for e-commerce or larger websites. The work done each month is listed in your proposal. Other providers range from low-cost freelancer packages to agencies charging several hundred thousand rupees a month, so compare the work as well as the fee.",
  },
  {
    q: "How long does SEO take to show results in Islamabad?",
    a: "Google Maps and very specific searches often start moving within two to three months. Competitive searches such as a main service plus Islamabad usually take four to six months or longer, depending on your website's history, your reviews and who already ranks.",
  },
  {
    q: "Can you guarantee number 1 ranking on Google?",
    a: "No. Google decides the order, and nobody can honestly promise a position. We commit to the work in your plan, show you the results in your own Search Console account and tell you when something is not working.",
  },
  {
    q: "How do I choose an SEO company in Islamabad?",
    a: "Ask to see Search Console results from real clients, a written plan for the first three months, and confirmation that your website, Google Business Profile and Analytics stay in your name. Check whether the company can change your website code itself, and avoid anyone selling thousands of cheap backlinks.",
  },
  {
    q: "Should I hire an SEO expert or an SEO company?",
    a: "An experienced SEO expert can plan and advise, and may be enough for a small site. A company makes sense when you also need website fixes, new pages and content, because the people who do that work are on the same team. With us, one SEO lead owns your account and answers you directly.",
  },
  {
    q: "Is SEO or Google Ads better for a business in Islamabad?",
    a: "Ads bring calls from the first day but stop when you stop paying. SEO takes months but keeps bringing enquiries without paying per click. If you need customers this month, start with a small Google Ads budget and build SEO alongside it.",
  },
  {
    q: "Do you offer SEO services in Rawalpindi too?",
    a: "Yes. Our office is on Old Airport Road in Chaklala Cantt, Rawalpindi, and we have a separate page for Rawalpindi SEO. If your business is registered in Rawalpindi, its Google Maps visibility is strongest around that address, so we plan Islamabad searches through your website pages.",
  },
  {
    q: "Can I meet your SEO team in person?",
    a: "Yes. Islamabad clients are welcome at our Rawalpindi office, and day-to-day updates run on WhatsApp.",
  },
  {
    q: "What do you need from me to start?",
    a: "Access to your website, Google Business Profile and Search Console, a list of your services and areas, and a few photos of your office and work. You receive a written 90-day plan after the free audit.",
  },
  {
    q: "Can ChatGPT do SEO for my business?",
    a: "Only part of it. AI tools help with ideas and first drafts, but they cannot fix your website, manage your Business Profile, earn genuine reviews and links, or check real rankings.",
  },
];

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
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
        subtitle={<><strong>DEVSYNX</strong> provides SEO services in Islamabad and Rawalpindi: Google Maps visibility, technical fixes by our own developers, pages for every service you sell, and links from real websites. You start with a free audit, approve the keyword list, and get a monthly report on rankings, calls and enquiries. Plans start at PKR 25,000 a month.</>}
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
            <h2 className="city-section__title">What Our SEO Services in Islamabad Include</h2>
            <p className="city-section__desc">
              Six parts of SEO, handled by one team. Your plan uses the ones your business needs first, and the free audit shows which those are.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📍" /></div>
              <h3 className="city-card__title">Google Maps &amp; GBP 3-Pack</h3>
              <p className="city-card__text">
                Your Business Profile set up with the right categories, services, photos and posts, your details corrected across directories, and a simple routine for getting genuine reviews.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="⚙️" /></div>
              <h3 className="city-card__title">Developer-Level Technical SEO</h3>
              <p className="city-card__text">
                Slow pages, indexing errors, duplicate pages, broken links and missing schema fixed directly in your website by our developers.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="✍️" /></div>
              <h3 className="city-card__title">Commercial Keyword Strategy</h3>
              <p className="city-card__text">
                A list of the searches your customers make in English and Roman Urdu, each matched to one page, with the ones that bring enquiries first.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🔗" /></div>
              <h3 className="city-card__title">Links From Real Websites</h3>
              <p className="city-card__text">
                Mentions on relevant Pakistani and industry websites, directories and partner sites. We do not buy link packages or use private blog networks.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🤖" /></div>
              <h3 className="city-card__title">AI Search Optimization (GEO/AEO)</h3>
              <p className="city-card__text">
                Clear answers, structured data and consistent business details that make it easier for Google AI Overviews and ChatGPT to name your business.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📊" /></div>
              <h3 className="city-card__title">Transparent Monthly Reporting</h3>
              <p className="city-card__text">
                Rankings, clicks, calls and WhatsApp enquiries from your own Google accounts, with the work completed and the plan for next month.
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

      {/* Islamabad by area */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Islamabad Area by Area</span>
            <h2 className="city-section__title">What SEO Looks Like in Different Parts of Islamabad</h2>
            <p className="city-section__desc">
              Google Maps results change with the location of the person searching, so the plan depends on where you are and who you want to reach.
            </p>
          </div>
          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">Blue Area and F-6 to F-8</h3>
              <p className="city-card__text">
                Consultants, clinics, law and travel offices sit close together here, often several in one plaza. The profile needs the exact floor and plaza name, the right main category and recent reviews, because Google has many similar businesses to choose from.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">F-10, F-11 and E-11</h3>
              <p className="city-card__text">
                Salons, gyms, dentists, restaurants and academies depend on people who live nearby. Photos, opening hours, prices and a WhatsApp button usually matter more than long articles.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">G-8 to G-13</h3>
              <p className="city-card__text">
                Markaz shops, schools and diagnostic centres serve daily needs. We focus on one clear page per service and on searches that name the sector or the nearest markaz.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">I-8 to I-10</h3>
              <p className="city-card__text">
                Offices, workshops and suppliers in the I sectors often sell to other businesses. Product and capability pages bring better enquiries than map views alone.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">DHA, Bahria Town and Gulberg Greens</h3>
              <p className="city-card__text">
                Homeowners search for builders, interior designers, solar, pest control and home tuition. If you travel to customers, we set a service area and show completed work, without inventing a local address.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">Serving all of Islamabad</h3>
              <p className="city-card__text">
                If customers come from every sector, one strong Islamabad page for each service normally works better than dozens of near-identical sector pages, which Google may ignore.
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
              You should know who is doing the work. Your account is handled by one small team in our own office.
            </p>
          </div>
          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">An SEO Lead</h3>
              <p className="city-card__text">
                One person plans your keywords and priorities, joins your calls and explains what changed in plain language.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">Developers</h3>
              <p className="city-card__text">
                Speed, indexing, redirects and schema are fixed directly in your website code, not only listed in a report.
              </p>
            </div>
            <div className="city-card">
              <h3 className="city-card__title">Writers</h3>
              <p className="city-card__text">
                Service and area pages are written for the way Islamabad customers search, and only for areas you really serve.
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
              Fixed monthly fees. The work for each month is written into your proposal:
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
                  <td>Collection and product pages, speed fixes, competitor comparison, link outreach</td>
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
            {FAQS.map((f) => (
              <div className="city-faq-item" key={f.q}>
                <h3 className="city-faq-question">{f.q}</h3>
                <p className="city-faq-answer">{f.a}</p>
              </div>
            ))}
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
