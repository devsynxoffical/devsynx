import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero, StatsBand, ClientLogoWall, EngagementModels, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing Agency in Islamabad | Ads & SEO",
  description: "Digital marketing agency in Islamabad and Rawalpindi: Meta, TikTok and Google ads, SEO and sales tracking run by engineers. See packages. WhatsApp us.",
  path: "/digital-marketing-agency-islamabad/",
  keywords: [
    "digital marketing agency islamabad",
    "marketing agency in islamabad",
    "digital marketing agency rawalpindi",
    "social media marketing agency islamabad",
    "meta ads agency islamabad",
    "performance marketing agency pakistan",
  ],
});

export default function DigitalMarketingAgencyIslamabadPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pakistan", path: "/pakistan/" },
    { name: "Digital Marketing Agency Islamabad", path: "/digital-marketing-agency-islamabad/" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Digital Marketing",
    name: "DEVSYNX - Digital Marketing Agency in Islamabad",
    description: "Performance marketing, Meta ads, TikTok ads, Google Search ads, SEO, and tracking for businesses in Islamabad and Rawalpindi.",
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
        name: "Which is the best digital marketing agency in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The best one for you is the agency that can show results for businesses like yours inside real ad accounts, keeps the accounts in your name, separates its fee from ad spend and reports cost per enquiry or sale. Ask two or three agencies the same questions and compare their answers.",
        },
      },
      {
        "@type": "Question",
        name: "What are the main types of digital marketing?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SEO, Google Search ads, social media ads, social media content, email and WhatsApp marketing, content marketing and analytics tracking. Most Islamabad businesses start with two or three of these and add more once the first ones are profitable.",
        },
      },
      {
        "@type": "Question",
        name: "Do you do SEO for Islamabad businesses as well as ads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Ads bring enquiries from the first week, while SEO and a well-run Google Business Profile bring enquiries that do not stop when the budget does. For most Islamabad service businesses we start ads and local SEO together, then shift budget towards whichever brings cheaper enquiries. Our SEO results, taken from clients' own Search Console accounts, are on our SEO portfolio page.",
        },
      },
      {
        "@type": "Question",
        name: "How do I know the agency is not wasting my ad budget?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask for access to your own ad accounts, conversion tracking set up before ads go live, and a monthly report that shows cost per enquiry, not just clicks and reach. We set up all three, the ad accounts and payment methods stay in your name, and you can pause or change budgets yourself at any time.",
        },
      },
      {
        "@type": "Question",
        name: "How much should I spend on ads in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most local service businesses start with an ad budget of about PKR 30,000 to 100,000 a month, paid directly to Meta, Google or TikTok, plus our management fee from PKR 25,000. E-commerce brands usually spend more once campaigns are profitable.",
        },
      },
      {
        "@type": "Question",
        name: "Do you also manage social media pages and posting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our focus is paid ads, SEO and tracking that bring enquiries. We can produce ad creatives and a monthly content plan, and work alongside your in-house team or designer for daily posting.",
        },
      },
      {
        "@type": "Question",
        name: "Can you run ads for both Islamabad and Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We target the twin cities together or by area, such as F-sectors, DHA, Bahria Town or Saddar, and send each campaign to a landing page that speaks to that audience, so you are not paying for clicks from people you cannot serve.",
        },
      },
      {
        "@type": "Question",
        name: "How soon will I see results from ads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most campaigns start bringing enquiries in the first one to two weeks. The first month is used to test audiences and creatives; from the second month we move budget to the ads that bring real leads and sales, and cost per lead usually falls.",
        },
      },
      {
        "@type": "Question",
        name: "What does a digital marketing agency do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A digital marketing agency plans, executes, and measures online advertising across Meta (Facebook & Instagram), TikTok, and Google, paired with SEO and social media. At DEVSYNX, our developers also build high-converting landing pages and server-side tracking (CAPI) so every marketing rupee is tracked to an actual lead or confirmed sale.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a digital marketing agency in Islamabad charge?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Management retainers start from PKR 25,000 to PKR 25,000 per month for local twin-city businesses, and PKR 65,000+ for high-growth e-commerce brands. Ad budgets are paid directly to Meta and Google with full client account ownership. We recommend a starting monthly ad spend of PKR 75,000+ to generate actionable statistical data.",
        },
      },
      {
        "@type": "Question",
        name: "Which ad platforms work best for businesses in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For consumer products, fashion, beauty, and retail brands, Meta and TikTok deliver the highest transaction volume, usually closed via WhatsApp Business. For service businesses, clinics, schools, and B2B exporters, Google Search and Google Maps capture higher-intent buyers actively searching for solutions.",
        },
      },
      {
        "@type": "Question",
        name: "Do you work with businesses in Rawalpindi and Bahria Town?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We manage digital marketing campaigns for businesses across Rawalpindi, including Saddar, Bahria Town, DHA, and Satellite Town. We configure hyper-local geographic radius targeting to show your ads exclusively to nearby potential customers.",
        },
      },
      {
        "@type": "Question",
        name: "Do you produce the ad creatives, reels, and video ads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We script, design, and produce high-converting static creatives, UGC-style product videos, and reels in-house. You approve all creative assets before they go live, and we test new creative batches every 2 weeks to eliminate ad fatigue.",
        },
      },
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
        image={heroImageFor("digital-marketing-agency-islamabad")}
        badge={<>Performance Marketing · Meta &amp; TikTok Ads · Google Ads · Islamabad</>}
        title={<>Digital Marketing Agency in <span>Islamabad</span> Backed by Engineers</>}
        subtitle={<><strong>DEVSYNX</strong> is a performance digital marketing agency in Islamabad that runs Meta, TikTok, and Google Ads, SEO, and social media for businesses in Islamabad and Rawalpindi. Because the same team builds your landing pages and server-side tracking, every campaign is measured to real leads and confirmed sales, not empty vanity clicks.</>}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Fixed-Price Quote →</Link>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20want%20to%20run%20ads%20for%20my%20business%20in%20Islamabad." target="_blank" rel="noopener noreferrer" className="kit-btn kit-btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
            <a href="tel:+923029462542" className="kit-btn kit-btn--ghost"><Glyph value="📞" size={18} /> Call Us</a>
          </>
        }
      />
      <StatsBand />
      <ClientLogoWall />

      {/* Verified Campaign Performance */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Proven Growth</span>
            <h2 className="city-section__title">Verified Results Shipped for Our Brands</h2>
            <p className="city-section__desc">
              We focus strictly on customer acquisition cost (CAC), return on ad spend (ROAS), and profit margins:
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Performance Scaling</span>
              <h3 className="city-card__title">Scale With Ads</h3>
              <p className="city-card__text">
                Generated a sustained <strong>4.8x average ROAS</strong> across agency-managed paid media campaigns using rapid video creative testing and automated retargeting funnels.
              </p>
              <Link href="/clients/scale-with-ads/" className="city-card__link">View Case Study →</Link>
            </div>

            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>D2C E-Commerce Brand</span>
              <h3 className="city-card__title">Luxora Women</h3>
              <p className="city-card__text">
                Achieved a <strong>4.6% store conversion rate</strong> on cold Meta and TikTok traffic with 50% of orders confirmed and up-sold via automated WhatsApp flows.
              </p>
              <Link href="/clients/luxora-women/" className="city-card__link">View Case Study →</Link>
            </div>

            <div className="city-card">
              <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Creative Testing Efficiency</span>
              <h3 className="city-card__title">AI Video Production</h3>
              <p className="city-card__text">
                Reduced production costs per tested video ad from <strong>$350 to $35</strong> using structured scripting frameworks and automated video rendering pipelines.
              </p>
              <Link href="/clients/ai-video-production/" className="city-card__link">View Case Study →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Channels We Manage */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Paid &amp; Organic Media</span>
            <h2 className="city-section__title">Digital Marketing Services in Islamabad</h2>
            <p className="city-section__desc">
              We manage the entire user journey: from the first impression to the landing page and the final sales conversion.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📱" /></div>
              <h3 className="city-card__title">Meta &amp; Instagram Ads</h3>
              <p className="city-card__text">
                Targeted prospecting and dynamic retargeting campaigns built for Pakistani buyers. Optimized for direct purchases, lead forms, and WhatsApp inquiries.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🎵" /></div>
              <h3 className="city-card__title">TikTok Ads &amp; UGC Formats</h3>
              <p className="city-card__text">
                High-engagement short-form video ads tailored for Pakistani TikTok audiences. Rapid testing to identify winning creative hooks at low CPMs.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🔍" /></div>
              <h3 className="city-card__title">Google Search &amp; Maps Ads</h3>
              <p className="city-card__text">
                Capturing high-intent buyers actively searching for your services in Islamabad and Rawalpindi. Zero wasted spend on irrelevant search terms.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📈" /></div>
              <h3 className="city-card__title">Search Engine Optimization (SEO)</h3>
              <p className="city-card__text">
                Dominating organic Google search rankings in the twin cities. Code speed optimization, local citation building, and Google Maps 3-pack dominance.
              </p>
              <Link href="/seo-services-islamabad/" className="city-card__link">
                SEO Services Islamabad →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="⚙️" /></div>
              <h3 className="city-card__title">Server-Side Tracking &amp; CAPI</h3>
              <p className="city-card__text">
                Bypassing iOS ad-blockers with Meta Conversions API (CAPI), Google Analytics 4 server events, and WhatsApp click conversion tagging.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="💬" /></div>
              <h3 className="city-card__title">WhatsApp Automated Selling</h3>
              <p className="city-card__text">
                Connecting ads directly into automated WhatsApp Business flows for instant lead qualification, order confirmation, and zero drop-off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">How We Work</span>
            <h2 className="city-section__title">Running Profitable Digital Marketing in Islamabad</h2>
            <p className="city-section__desc">
              A clear process for Islamabad and Rawalpindi businesses that want enquiries and sales, not just followers.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">Start With Tracking</h3>
              <p className="city-card__text">
                Before spending on ads, we set up Meta Pixel and Conversions API, GA4 and WhatsApp click tracking, so you know which campaign brought each lead or sale instead of judging by likes and reach.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Target the Right Twin-City Audience</h3>
              <p className="city-card__text">
                Islamabad and Rawalpindi buyers differ by area and income. We target by location, such as the F and E sectors, DHA, Bahria Town or Saddar, and by interest, and exclude areas you cannot deliver to.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Creative Made for Pakistani Feeds</h3>
              <p className="city-card__text">
                Short videos in Urdu or English, real product shots and clear prices outperform polished but generic ads. We test several hooks each month and keep spending on the ones that bring messages and orders.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Send Clicks to WhatsApp or a Fast Page</h3>
              <p className="city-card__text">
                Most twin-city customers want to ask a question before buying. We send ads to WhatsApp with quick replies or to a fast landing page with a form, and follow up leads the same day.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Budget Guidance</h3>
              <p className="city-card__text">
                For a local service business, ad budgets from about PKR 30,000 to 100,000 a month on top of our fee are a sensible starting range. We start small, find what works and scale only the campaigns that are profitable.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Monthly Review of Real Results</h3>
              <p className="city-card__text">
                Every month you see spend, leads, cost per lead, sales where they are tracked and what we will change next. If a channel is not working for your business, we say so and move the budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Choosing a Plan</span>
            <h2 className="city-section__title">Which Digital Marketing Does an Islamabad Business Need?</h2>
            <p className="city-section__desc">
              Digital marketing covers several channels. Most twin-city businesses need two or three of them, not all at once.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">The Main Types of Digital Marketing</h3>
              <p className="city-card__text">
                SEO, Google Search ads, social media ads on Meta and TikTok, social media content, email and WhatsApp marketing, content such as articles and videos, and tracking. We recommend a starting mix after looking at your customers, margins and website, then add channels once the first ones pay for themselves.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Clinics, Schools and Service Businesses</h3>
              <p className="city-card__text">
                People search when they need you, so Google Search ads, a well-run Google Business Profile and call tracking usually come first. Ads can target the F, G and E sectors, DHA, Bahria Town or Saddar separately, so the budget goes where you actually serve.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Online Stores and Brands</h3>
              <p className="city-card__text">
                Meta and TikTok ads with short product videos, a fast product page and WhatsApp follow-up bring most sales. Tracking returns and cash-on-delivery refusals matters as much as cost per order, so we measure orders that were actually delivered.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Software, B2B and Exporters</h3>
              <p className="city-card__text">
                Islamabad has many IT and service companies selling to clients abroad. For them, SEO for service pages, LinkedIn and Google ads in the target country, and case studies usually work better than local social media ads.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">How to Judge an Agency in Islamabad</h3>
              <p className="city-card__text">
                Ask for results from businesses like yours shown inside real ad or analytics accounts, confirm the ad accounts will be in your company's name, and check that the fee is separate from ad spend. The monthly report should show cost per enquiry or sale, not only reach and likes.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Working With Us From Rawalpindi</h3>
              <p className="city-card__text">
                Our office is on Old Airport Road in Chaklala Cantt, Rawalpindi, so twin-city clients can meet us in person. Day-to-day updates run on WhatsApp, with a monthly review call or meeting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Table */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Transparent Retainers</span>
            <h2 className="city-section__title">Marketing Packages &amp; Budgets</h2>
            <p className="city-section__desc">
              All ad accounts belong 100% to you. We charge a flat management fee with zero percentage markups on ad spend:
            </p>
          </div>

          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Management Fee (PKR)</th>
                  <th>Recommended Ad Spend</th>
                  <th>Deliverables Included</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Local Business Starter</strong></td>
                  <td><span className="price-tag">PKR 25,000 / mo</span></td>
                  <td>PKR 60,000 – 120,000 / mo</td>
                  <td>Meta or Google Ads (1 platform), 6 custom creatives/mo, weekly optimization, WhatsApp tracking</td>
                </tr>
                <tr>
                  <td><strong>Growth Accelerator</strong></td>
                  <td><span className="price-tag">PKR 45,000 / mo</span></td>
                  <td>PKR 120,000 – 300,000 / mo</td>
                  <td>Meta + TikTok or Google, 12 ad creatives + reels/mo, landing page A/B tests, CAPI tracking</td>
                </tr>
                <tr>
                  <td><strong>Scale &amp; E-Commerce</strong></td>
                  <td><span className="price-tag">PKR 75,000 / mo</span></td>
                  <td>PKR 300,000+ / mo</td>
                  <td>Multi-channel media buying (Meta, TikTok, Google), daily optimization, custom CRO funnels, bi-weekly review</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="price-cta">
            <p className="price-cta__text">
              <strong>Have a tighter budget?</strong> Send us your idea and budget on WhatsApp. We&apos;ll suggest a plan
              that fits, often with a smaller first version you can grow later.
            </p>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20saw%20your%20digital%20marketing%20prices%20for%20Islamabad%20and%20want%20a%20quote%20that%20fits%20my%20budget." target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon /> Get a price for my budget
            </a>
          </div>
        </div>
      </section>

      <EngagementModels />

      <InsightsCards seed="digital-marketing-agency-islamabad" />

      {/* FAQs */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Got Questions?</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>

          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Which is the best digital marketing agency in Islamabad?</h3>
              <p className="city-faq-answer">
                The best one for you is the agency that can show results for businesses like yours inside real ad accounts, keeps the accounts in your name, separates its fee from ad spend and reports cost per enquiry or sale. Ask two or three agencies the same questions and compare their answers.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What are the main types of digital marketing?</h3>
              <p className="city-faq-answer">
                SEO, Google Search ads, social media ads, social media content, email and WhatsApp marketing, content marketing and analytics tracking. Most Islamabad businesses start with two or three of these and add more once the first ones are profitable.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How much should I spend on ads in Islamabad?</h3>
              <p className="city-faq-answer">
                Most local service businesses start with an ad budget of about PKR 30,000 to 100,000 a month, paid directly to Meta, Google or TikTok, plus our management fee from PKR 25,000. E-commerce brands usually spend more once campaigns are profitable.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you also manage social media pages and posting?</h3>
              <p className="city-faq-answer">
                Our focus is paid ads, SEO and tracking that bring enquiries. We can produce ad creatives and a monthly content plan, and work alongside your in-house team or designer for daily posting.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can you run ads for both Islamabad and Rawalpindi?</h3>
              <p className="city-faq-answer">
                Yes. We target the twin cities together or by area, such as F-sectors, DHA, Bahria Town or Saddar, and send each campaign to a landing page that speaks to that audience, so you are not paying for clicks from people you cannot serve.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How soon will I see results from ads?</h3>
              <p className="city-faq-answer">
                Most campaigns start bringing enquiries in the first one to two weeks. The first month is used to test audiences and creatives; from the second month we move budget to the ads that bring real leads and sales, and cost per lead usually falls.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What does a digital marketing agency do?</h3>
              <p className="city-faq-answer">
                A digital marketing agency plans, executes, and measures online advertising across Meta (Facebook &amp; Instagram), TikTok, and Google, paired with SEO and social media. At DEVSYNX, our developers also build high-converting landing pages and server-side tracking (CAPI) so every marketing rupee is tracked to an actual lead or confirmed sale.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How much does a digital marketing agency in Islamabad charge?</h3>
              <p className="city-faq-answer">
                Management retainers start from PKR 25,000 to PKR 25,000 per month for local twin-city businesses, and PKR 65,000+ for high-growth e-commerce brands. Ad budgets are paid directly to Meta and Google with full client account ownership. We recommend a starting monthly ad spend of PKR 75,000+ to generate actionable statistical data.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Which ad platforms work best for businesses in Islamabad?</h3>
              <p className="city-faq-answer">
                For consumer products, fashion, beauty, and retail brands, Meta and TikTok deliver the highest transaction volume, usually closed via WhatsApp Business. For service businesses, clinics, schools, and B2B exporters, Google Search and Google Maps capture higher-intent buyers actively searching for solutions.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you work with businesses in Rawalpindi and Bahria Town?</h3>
              <p className="city-faq-answer">
                Yes. We manage digital marketing campaigns for businesses across Rawalpindi, including Saddar, Bahria Town, DHA, and Satellite Town. We configure hyper-local geographic radius targeting to show your ads exclusively to nearby potential customers.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you do SEO for Islamabad businesses as well as ads?</h3>
              <p className="city-faq-answer">
                Yes. Ads bring enquiries from the first week, while SEO and a well-run Google Business Profile bring enquiries that do not stop when the budget does. For most Islamabad service businesses we start ads and local SEO together, then shift budget towards whichever brings cheaper enquiries. Our SEO results, taken from clients&apos; own Search Console accounts, are on our SEO portfolio page.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How do I know the agency is not wasting my ad budget?</h3>
              <p className="city-faq-answer">
                Ask for access to your own ad accounts, conversion tracking set up before ads go live, and a monthly report that shows cost per enquiry, not just clicks and reach. We set up all three, the ad accounts and payment methods stay in your name, and you can pause or change budgets yourself at any time.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you produce the ad creatives, reels, and video ads?</h3>
              <p className="city-faq-answer">
                Yes. We script, design, and produce high-converting static creatives, UGC-style product videos, and reels in-house. You approve all creative assets before they go live, and we test new creative batches every 2 weeks to eliminate ad fatigue.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LeadForm context="/digital-marketing-agency-islamabad/" />


      {/* Mobile Sticky Bar */}
      <div className="city-sticky-bar">
        <a
          href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20want%20to%20run%20ads%20for%20my%20business%20in%20Islamabad."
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
