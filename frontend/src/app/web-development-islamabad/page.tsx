import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero, StatsBand, ClientLogoWall, EngagementModels, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development Company in Islamabad",
  description: "Web development in Islamabad and Rawalpindi: custom Next.js websites, web apps and Shopify stores built for speed and Google ranking. Fixed prices in PKR.",
  path: "/web-development-islamabad/",
  keywords: [
    "web designer in islamabad",
    "web designer islamabad",
    "web development in islamabad",
    "website development company in islamabad",
    "web development company in rawalpindi",
    "nextjs development company islamabad",
    "wordpress web development islamabad",
    "shopify development agency islamabad",
  ],
});

export default function WebDevelopmentIslamabadPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pakistan", path: "/pakistan/" },
    { name: "Web Development Islamabad", path: "/web-development-islamabad/" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Web Development",
    name: "DEVSYNX - Web Development in Islamabad",
    description: "Custom Next.js, React, WordPress, and Shopify web development services in Islamabad and Rawalpindi.",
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
        name: "Can I meet your web team in person?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi, close to Islamabad. You can visit for a meeting or work with us fully online over WhatsApp and video calls.",
        },
      },
      {
        "@type": "Question",
        name: "Do you build websites for government suppliers and NGOs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We build clear, professional websites with capability pages, project portfolios and downloadable company profiles for consultancies, suppliers and development-sector organisations.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a website cost in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 5 to 10-page business website in Islamabad usually costs PKR 35,000 to PKR 120,000; an e-commerce store costs PKR 60,000 to PKR 200,000; and custom web applications start from PKR 150,000+. Price depends on custom features and API integrations. We provide fixed-price quotes in writing.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to build a website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A standard business website takes 2 to 3 weeks from kickoff to launch. An e-commerce store takes 3 to 5 weeks, and a custom Next.js web application takes 4 to 8 weeks. You see weekly interactive demos and test progress directly.",
        },
      },
      {
        "@type": "Question",
        name: "Should I choose WordPress, Shopify, or a custom Next.js website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WordPress suits marketing and content sites where you want easy text editing. Shopify suits e-commerce stores requiring courier APIs, inventory tracking, and payments. Next.js suits brands and startups that require sub-second speeds, custom web apps, or top-tier Google SEO performance.",
        },
      },
      {
        "@type": "Question",
        name: "Do you provide domain and hosting in Pakistan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We can register .com or .pk domains in your name and host your website on managed cloud servers (Vercel, AWS, or local LiteSpeed). You maintain 100% ownership and full administrative logins.",
        },
      },
      {
        "@type": "Question",
        name: "Will my website show up on Google?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every website built by DEVSYNX includes built-in technical SEO: schema markup, XML sitemap, mobile optimization, fast Core Web Vitals, and direct Search Console submission to ensure swift indexing and ranking.",
        },
      },
      {
        "@type": "Question",
        name: "Are you a web designer or a web development company?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both. Our designers create the layout and look in Figma, and our developers build it, so you deal with one team in Rawalpindi and Islamabad from design to launch.",
        },
      },
      {
        "@type": "Question",
        name: "What does a web development company in Islamabad do for you?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It takes the whole job: agreeing which pages and features you need, designing them, writing the code, adding your content, setting up the domain, hosting and Google Search Console, and fixing problems after launch. A web designer may stop at the layout, and a freelancer may cover only one part. Before you sign with any company in Islamabad, ask which of these steps are in the price and which you have to arrange yourself.",
        },
      },
      {
        "@type": "Question",
        name: "What should I prepare before asking for a website quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Five things make the quote accurate and the project faster: a list of the pages you want, two or three websites you like and why, your logo and real photos, the one action visitors should take (call, WhatsApp, book or buy), and the name of the person who will approve the work. If you need forms or documents for tenders, admissions or appointments, send a sample of each. You do not need a technical document; a one-page list is enough for us to send a written price.",
        },
      },
      {
        "@type": "Question",
        name: "My developer has disappeared. Can you take over my website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually, yes. We first check what you control: the domain registration, the hosting login, the website admin password and the files. If you have these, we can repair, finish or move the site. If the domain is registered in the developer's name, that has to be resolved with the domain registrar first. After the check you get a written list of what can be kept, with a price for repairing the site and a price for rebuilding it.",
        },
      },
      {
        "@type": "Question",
        name: "How do I choose a web development company in Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compare companies on things you can check yourself. Open two or three of their live websites on your phone and see how fast they load. Ask for a written quote that lists the pages, features and number of revisions, with a fixed price and delivery date. Confirm that the domain and hosting will be in your name, and ask who you will talk to during the project and after launch. A company that answers these plainly, and lets you speak to the people who will build the site, is usually a safe choice. If you are unsure, start with a small first phase such as the home page and one service page.",
        },
      },
      {
        "@type": "Question",
        name: "Do you build web applications and portals, not only websites?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Apart from company websites and online stores, we build web applications that staff or customers sign in to: booking and appointment systems, customer and supplier portals, admin dashboards with reports, admission and fee portals for schools, and internal tools that replace shared Excel files. These are built with Next.js and React on the front and a secure database behind, with user roles so each person only sees what they should. We agree the screens in Figma first, then deliver in stages you can test on a private link.",
        },
      },
      {
        "@type": "Question",
        name: "Do you look after the website after launch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if you want us to. Monthly care starts from PKR 25,000 and covers hosting checks, security updates, daily backups, fixing bugs and small content or design changes. If you prefer to manage the site yourself, we train your team at handover and remain available for one-off work.",
        },
      },
      {
        "@type": "Question",
        name: "Can I meet your team in person?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our office is on Old Airport Road, Chaklala Cantt., Rawalpindi, a short drive from Islamabad. We can meet at our office or yours for the first meeting and key reviews.",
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
        image={heroImageFor("web-development-islamabad")}
        badge={<>Next.js · React · Shopify · WordPress · Islamabad &amp; Rawalpindi</>}
        title={<>Website Development Company in <span>Islamabad</span></>}
        subtitle={<><strong>DEVSYNX</strong> provides web development in Islamabad and Rawalpindi. We build custom Next.js websites, React web apps, WordPress business sites, and Shopify ecommerce stores. Every site includes technical SEO, sub-second load speeds, and clean code that you own 100%. Speak with our Islamabad engineering team or WhatsApp us at +92 302 946 2542.</>}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Fixed-Price Quote →</Link>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20need%20a%20website%20for%20my%20business%20in%20Islamabad." target="_blank" rel="noopener noreferrer" className="kit-btn kit-btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
            <a href="tel:+923029462542" className="kit-btn kit-btn--ghost"><Glyph value="📞" size={18} /> Call Us</a>
          </>
        }
      />
      <StatsBand />
      <ClientLogoWall />

      {/* Solutions Grid */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">What We Build</span>
            <h2 className="city-section__title">Web Development Services for Twin-City Businesses</h2>
            <p className="city-section__desc">
              From corporate authority sites to custom multi-tenant SaaS portals, we engineer websites that turn visitors into paying clients.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="⚡" /></div>
              <h3 className="city-card__title">Next.js &amp; React Web Apps</h3>
              <p className="city-card__text">
                Modern full-stack web applications with server-side rendering (SSR), dynamic dashboards, database integration, and high security.
              </p>
              <Link href="/services/custom-web-development/" className="city-card__link">
                Custom Web Development →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🛍️" /></div>
              <h3 className="city-card__title">Shopify E-Commerce Stores</h3>
              <p className="city-card__text">
                Custom liquid and headless Shopify storefronts. Local payment gateways, courier tracking integrations (Trax/TCS), and fast mobile checkout.
              </p>
              <Link href="/clients/silayi-pret/" className="city-card__link">
                Shopify Case Study →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🌐" /></div>
              <h3 className="city-card__title">Corporate &amp; B2B Websites</h3>
              <p className="city-card__text">
                Brand-defining websites for exporters, consultancies, and institutions. Engineered to showcase portfolio assets, certifications, and capture leads.
              </p>
              <Link href="/clients/nw-canvas/" className="city-card__link">
                B2B Portal Case Study →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🚀" /></div>
              <h3 className="city-card__title">Landing Pages &amp; Funnels</h3>
              <p className="city-card__text">
                High-converting sales funnels with built-in Meta Conversions API (CAPI) and WhatsApp click tracking to maximize return on ad spend.
              </p>
              <Link href="/digital-marketing-agency-islamabad/" className="city-card__link">
                Digital Marketing Islamabad →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🔍" /></div>
              <h3 className="city-card__title">SEO-First Architecture</h3>
              <p className="city-card__text">
                Schema.org structured data, semantic HTML5, localized OpenGraph tags, and automatic XML sitemaps to rank on Google from day one.
              </p>
              <Link href="/seo-services-islamabad/" className="city-card__link">
                SEO Services Islamabad →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🛡️" /></div>
              <h3 className="city-card__title">Website Redesign &amp; Speed Fixes</h3>
              <p className="city-card__text">
                Rebuilding slow, outdated websites into blazing-fast modern platforms with zero downtime and preserved SEO link rankings.
              </p>
              <Link href="/contact/" className="city-card__link">
                Request Free Website Audit →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who we build for */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Twin-City Websites</span>
            <h2 className="city-section__title">Websites We Build for Islamabad and Rawalpindi Businesses</h2>
            <p className="city-section__desc">
              Our office is on Old Airport Road, Chaklala Cantt, so most of our local clients are a short drive away. These are the kinds of websites we build most often in the twin cities.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <h3 className="city-card__title">Government Suppliers &amp; Consultancies</h3>
              <p className="city-card__text">
                Islamabad has many firms that work with ministries, donors and development projects. A clear capability page, past projects, certifications and downloadable company profile help you pass the first check when buyers look you up.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Clinics, Schools &amp; Professional Services</h3>
              <p className="city-card__text">
                Doctors in F-8 and Blue Area, schools in the G and I sectors and law or accounting firms need appointment or admission forms, staff profiles and fee information that parents and clients can find quickly on a phone.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Real Estate in DHA, Bahria &amp; Gulberg Greens</h3>
              <p className="city-card__text">
                Housing projects and dealers need project pages, plot availability, payment plans and lead forms that send enquiries to the right agent on WhatsApp straight away.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Startups from NSTP &amp; Incubators</h3>
              <p className="city-card__text">
                Islamabad's startup community needs product sites and web apps that can launch fast, take payments and grow into full SaaS platforms without a rebuild.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Rawalpindi Shops &amp; Services</h3>
              <p className="city-card__text">
                Retailers and service businesses across the twin cities need simple, fast websites with prices, a location map, opening hours and a WhatsApp button, linked to their Google Business Profile.
              </p>
            </div>

            <div className="city-card">
              <h3 className="city-card__title">Overseas Pakistani Customers</h3>
              <p className="city-card__text">
                Many Islamabad businesses serve customers abroad, from property buyers to education consultants. English and Urdu content, WhatsApp contact across time zones and online payment options matter for them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* From First Call to Live Website: Our Process in Islamabad */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">How We Work</span>
            <h2 className="city-section__title">From First Call to Live Website: Our Process in Islamabad</h2>
            <p className="city-section__desc">
              Most websites we build for Islamabad and Rawalpindi businesses go live in two to four weeks. This is what happens in each step.
            </p>
          </div>
          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">1. Free call and written quote</h3>
              <p className="city-faq-answer">
                We talk through your business, customers and the pages you need, look at your current site and competitors, and send a written fixed price in PKR within 48 hours.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">2. Design in Figma</h3>
              <p className="city-faq-answer">
                We design the home page and one inner page for mobile and desktop first. You comment directly on the designs, and we adjust them before any code is written.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">3. Development with a live preview</h3>
              <p className="city-faq-answer">
                We build the site in Next.js, WordPress or Shopify and share a preview link so you can check progress at any time. Page titles, descriptions, schema and Google Analytics are set up as we go.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">4. Content and launch</h3>
              <p className="city-faq-answer">
                We add your text and photos, test speed and forms on real phones, connect your domain and Search Console, and set up redirects if you are replacing an old site so you keep your Google rankings.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">5. After launch</h3>
              <p className="city-faq-answer">
                We show you how to edit content yourself. Optional monthly care covers updates, backups and small changes, and we can start SEO or Google Ads when you are ready.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Are you a web designer or a web development company?</h3>
              <p className="city-faq-answer">
                Both. Our designers create the layout and look in Figma, and our developers build it, so you deal with one team in Rawalpindi and Islamabad from design to launch.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Redesigning an old website without losing Google rankings</h3>
              <p className="city-faq-answer">
                Many Islamabad businesses already have a website that ranks for a few searches. Before a redesign, we list every page that gets traffic in Search Console, keep the same addresses where possible and set up permanent redirects where they must change, keep titles and content that already rank, and submit the new sitemap on launch day. We then check Search Console for errors in the weeks after launch, so the new site keeps the visitors the old one earned.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Who owns the website when it is finished?</h3>
              <p className="city-faq-answer">
                You do. The domain is registered in your name, hosting is in your account, and you receive the full code and admin logins at handover. If you later move to another company or hire your own developer, nothing is locked to us.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">{"What does a web development company in Islamabad do for you?"}</h3>
              <p className="city-faq-answer">
                {"It takes the whole job: agreeing which pages and features you need, designing them, writing the code, adding your content, setting up the domain, hosting and Google Search Console, and fixing problems after launch. A web designer may stop at the layout, and a freelancer may cover only one part. Before you sign with any company in Islamabad, ask which of these steps are in the price and which you have to arrange yourself."}
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">{"What should I prepare before asking for a website quote?"}</h3>
              <p className="city-faq-answer">
                {"Five things make the quote accurate and the project faster: a list of the pages you want, two or three websites you like and why, your logo and real photos, the one action visitors should take (call, WhatsApp, book or buy), and the name of the person who will approve the work. If you need forms or documents for tenders, admissions or appointments, send a sample of each. You do not need a technical document; a one-page list is enough for us to send a written price."}
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">{"My developer has disappeared. Can you take over my website?"}</h3>
              <p className="city-faq-answer">
                {"Usually, yes. We first check what you control: the domain registration, the hosting login, the website admin password and the files. If you have these, we can repair, finish or move the site. If the domain is registered in the developer's name, that has to be resolved with the domain registrar first. After the check you get a written list of what can be kept, with a price for repairing the site and a price for rebuilding it."}
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How do I choose a web development company in Islamabad?</h3>
              <p className="city-faq-answer">
                Compare companies on things you can check yourself. Open two or three of their live websites on your phone and see how fast they load. Ask for a written quote that lists the pages, features and number of revisions, with a fixed price and delivery date. Confirm that the domain and hosting will be in your name, and ask who you will talk to during the project and after launch. A company that answers these plainly, and lets you speak to the people who will build the site, is usually a safe choice. If you are unsure, start with a small first phase such as the home page and one service page.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you build web applications and portals, not only websites?</h3>
              <p className="city-faq-answer">
                Yes. Apart from company websites and online stores, we build web applications that staff or customers sign in to: booking and appointment systems, customer and supplier portals, admin dashboards with reports, admission and fee portals for schools, and internal tools that replace shared Excel files. These are built with Next.js and React on the front and a secure database behind, with user roles so each person only sees what they should. We agree the screens in Figma first, then deliver in stages you can test on a private link.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you look after the website after launch?</h3>
              <p className="city-faq-answer">
                Yes, if you want us to. Monthly care starts from PKR 25,000 and covers hosting checks, security updates, daily backups, fixing bugs and small content or design changes. If you prefer to manage the site yourself, we train your team at handover and remain available for one-off work.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can I meet your team in person?</h3>
              <p className="city-faq-answer">
                Yes. Our office is on Old Airport Road, Chaklala Cantt., Rawalpindi, a short drive from Islamabad. We can meet at our office or yours for the first meeting and key reviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Technology Guide</span>
            <h2 className="city-section__title">Next.js vs. WordPress vs. Shopify</h2>
            <p className="city-section__desc">
              We recommend the right tech stack based on your business model, not agency bias:
            </p>
          </div>

          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Technology</th>
                  <th>Best For</th>
                  <th>Load Speed</th>
                  <th>Customizability</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Next.js / React</strong></td>
                  <td>Web apps, high-traffic portals, SaaS, modern brand sites</td>
                  <td><span className="price-tag">Ultra Fast (&lt;0.8s)</span></td>
                  <td>100% Total Freedom</td>
                </tr>
                <tr>
                  <td><strong>Shopify</strong></td>
                  <td>Online stores, physical product brands, apparel, retail</td>
                  <td>Fast (1.5s – 2.5s)</td>
                  <td>High (Custom Liquid &amp; Headless)</td>
                </tr>
                <tr>
                  <td><strong>WordPress</strong></td>
                  <td>Blogs, content-heavy news sites, simple marketing pages</td>
                  <td>Moderate (1.8s – 3.2s)</td>
                  <td>Medium (Plugin Ecosystem)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Transparent Rates</span>
            <h2 className="city-section__title">Website Development Packages in Islamabad</h2>
            <p className="city-section__desc">
              Fixed quotes in PKR with domain, SSL, mobile responsiveness, and technical SEO included:
            </p>
          </div>

          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Scope</th>
                  <th>Price Range (PKR)</th>
                  <th>Delivery</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Starter Business Website</strong></td>
                  <td>Up to 5 pages, mobile responsive, WhatsApp CTA, contact form, SEO setup</td>
                  <td><span className="price-tag">PKR 35,000 – 70,000</span></td>
                  <td>10 – 14 Days</td>
                </tr>
                <tr>
                  <td><strong>Growth Corporate Website</strong></td>
                  <td>8 – 15 pages, custom UI/UX in Figma, CMS integration, portfolio showcase</td>
                  <td><span className="price-tag">PKR 70,000 – 120,000</span></td>
                  <td>2 – 3 Weeks</td>
                </tr>
                <tr>
                  <td><strong>E-Commerce Store</strong></td>
                  <td>Custom Shopify/WooCommerce, courier APIs, COD verification, product sync</td>
                  <td><span className="price-tag">PKR 60,000 – 200,000</span></td>
                  <td>3 – 4 Weeks</td>
                </tr>
                <tr>
                  <td><strong>Custom Web App / Portal</strong></td>
                  <td>Next.js frontend, backend API, database, authentication, role dashboards</td>
                  <td><span className="price-tag">PKR 150,000 – 500,000</span></td>
                  <td>4 – 8 Weeks</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="price-cta">
            <p className="price-cta__text">
              <strong>Have a tighter budget?</strong> Send us your idea and budget on WhatsApp. We&apos;ll suggest a plan
              that fits, often with a smaller first version you can grow later.
            </p>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20saw%20your%20website%20prices%20for%20Islamabad%20and%20want%20a%20quote%20that%20fits%20my%20budget." target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon /> Get a price for my budget
            </a>
          </div>
        </div>
      </section>

      <EngagementModels />

      <InsightsCards seed="web-development-islamabad" />

      {/* FAQs */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Got Questions?</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>

          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Can I meet your web team in person?</h3>
              <p className="city-faq-answer">
                Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi, close to Islamabad. You can visit for a meeting or work with us fully online over WhatsApp and video calls.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you build websites for government suppliers and NGOs?</h3>
              <p className="city-faq-answer">
                Yes. We build clear, professional websites with capability pages, project portfolios and downloadable company profiles for consultancies, suppliers and development-sector organisations.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How much does a website cost in Islamabad?</h3>
              <p className="city-faq-answer">
                A 5 to 10-page business website in Islamabad usually costs PKR 35,000 to PKR 120,000; an e-commerce store costs PKR 60,000 to PKR 200,000; and custom web applications start from PKR 150,000+. Price depends on custom features and API integrations. We provide fixed-price quotes in writing.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How long does it take to build a website?</h3>
              <p className="city-faq-answer">
                A standard business website takes 2 to 3 weeks from kickoff to launch. An e-commerce store takes 3 to 5 weeks, and a custom Next.js web application takes 4 to 8 weeks. You see weekly interactive demos and test progress directly.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Should I choose WordPress, Shopify, or a custom Next.js website?</h3>
              <p className="city-faq-answer">
                WordPress suits marketing and content sites where you want easy text editing. Shopify suits e-commerce stores requiring courier APIs, inventory tracking, and payments. Next.js suits brands and startups that require sub-second speeds, custom web apps, or top-tier Google SEO performance.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you provide domain and hosting in Pakistan?</h3>
              <p className="city-faq-answer">
                Yes. We can register .com or .pk domains in your name and host your website on managed cloud servers (Vercel, AWS, or local LiteSpeed). You maintain 100% ownership and full administrative logins.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Will my website show up on Google?</h3>
              <p className="city-faq-answer">
                Every website built by DEVSYNX includes built-in technical SEO: schema markup, XML sitemap, mobile optimization, fast Core Web Vitals, and direct Search Console submission to ensure swift indexing and ranking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LeadForm context="/web-development-islamabad/" />


      {/* Mobile Sticky Bar */}
      <div className="city-sticky-bar">
        <a
          href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20need%20a%20website%20for%20my%20business%20in%20Islamabad."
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
