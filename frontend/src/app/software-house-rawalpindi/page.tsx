import { Glyph, WhatsAppIcon } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero, StatsBand, ClientLogoWall, EngagementModels, InsightsCards, heroImageFor } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Software House in Rawalpindi from PKR 35,000",
  description: "Rawalpindi software house with an office on Old Airport Road, Chaklala Cantt: websites from PKR 35,000, apps, ERP and Shopify. Meet in person or WhatsApp.",
  path: "/software-house-rawalpindi/",
  keywords: [
    "software house in rawalpindi",
    "software company in rawalpindi",
    "software house rawalpindi saddar",
    "software house bahria town rawalpindi",
    "software house 6th road rawalpindi",
    "web development company rawalpindi",
  ],
});

export default function SoftwareHouseRawalpindiPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pakistan", path: "/pakistan/" },
    { name: "Software House Rawalpindi", path: "/software-house-rawalpindi/" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Software Development",
    name: "DEVSYNX - Software House Serving Rawalpindi",
    description: "Custom software, mobile apps, web development, ERP, and POS systems for businesses in Rawalpindi.",
    provider: { "@id": "https://devsynx.com/#organization" },
    areaServed: {
      "@type": "City",
      name: "Rawalpindi",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do I get the source code and logins?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. At handover you receive the source code, the domain and hosting logins, and the app store accounts in your own name.",
        },
      },
      {
        "@type": "Question",
        name: "Is a software house better than a freelancer in Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For a small website a freelancer can be fine. For systems your business uses every day, such as billing, stock or bookings, a software house gives you a team for design, development, testing and support, so work does not stop when one person is unavailable.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to get a quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "After a meeting or call you receive a written scope with screens, timeline and a fixed price in PKR within 48 hours.",
        },
      },
      {
        "@type": "Question",
        name: "Can I visit your office in Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our office is on Old Airport Road, Chaklala Cantt. Message us on WhatsApp at +92 302 946 2542 before you come, so the right project lead is available to meet you.",
        },
      },
      {
        "@type": "Question",
        name: "Can you replace our Excel sheets and registers with software?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We start by digitising the records you already keep, such as stock, credit customers, fees or rent, then add reports and WhatsApp reminders, so your staff can switch without a long training period.",
        },
      },
      {
        "@type": "Question",
        name: "Do you have an office in Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our office is on Old Airport Road, Chaklala Cantt., Rawalpindi, about 15 minutes from Saddar. We actively serve Rawalpindi businesses every week: our senior team comes directly to your office for kickoff meetings and sprint reviews, while day-to-day coordination runs on WhatsApp and Google Meet.",
        },
      },
      {
        "@type": "Question",
        name: "Can you meet us in Saddar, Bahria Town, or DHA Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We frequently conduct on-site meetings across Rawalpindi, including Saddar, 6th Road, Satellite Town, Bahria Town (Phases 1-8), and DHA. Most clients meet us 2 to 3 times per project: kickoff, UI/UX sign-off, and final deployment.",
        },
      },
      {
        "@type": "Question",
        name: "What kind of software do Rawalpindi businesses order most?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The most common requests from Rawalpindi clients are retail and wholesale POS & ERP systems, custom Shopify e-commerce stores, real estate property portals for Bahria Town agencies, and medical clinic / school management software.",
        },
      },
      {
        "@type": "Question",
        name: "Is a software company in Rawalpindi cheaper than Islamabad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Development costs depend on scope and engineering expertise, not the city. We offer transparent, competitive PKR pricing for all twin-city projects with 100% source code ownership and guaranteed post-launch maintenance.",
        },
      },
      {
        "@type": "Question",
        name: "How do we get started with DEVSYNX in Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Simply WhatsApp us at +92 302 946 2542 or call our office. We will schedule a free discovery session at your office in Rawalpindi or online, and provide a detailed written proposal within 48 hours.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a software house in Saddar Rawalpindi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our office is on Old Airport Road, Chaklala Cantt., a few minutes from Saddar. We regularly work with Saddar and Raja Bazaar businesses and can meet at our office or yours.",
        },
      },
      {
        "@type": "Question",
        name: "Can you build a stock and billing system for my shop?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We build stock, billing, customer-ledger and supplier-payment systems for Rawalpindi traders and retailers, usable on a computer and on the phone.",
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
        image={heroImageFor("software-house-rawalpindi")}
        badge={<>Serving Saddar, Bahria Town, DHA &amp; Rawalpindi Districts</>}
        title={<>Software House in <span>Rawalpindi</span>: Your Twin-City Development Team</>}
        subtitle={<><strong>DEVSYNX</strong> is a software house serving Rawalpindi from our Islamabad headquarters, just 20 minutes from Saddar. We build custom websites, iOS &amp; Android apps, ERP, POS, and HR software for Rawalpindi businesses. We meet you at your office or ours, and manage your project day-to-day on WhatsApp with 100% source code ownership.</>}
        actions={
          <>
            <Link href="/contact/" className="kit-btn kit-btn--primary">Get a Fixed-Price Quote →</Link>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20am%20in%20Rawalpindi%20and%20need%20software%20built." target="_blank" rel="noopener noreferrer" className="kit-btn kit-btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>
            <a href="tel:+923029462542" className="kit-btn kit-btn--ghost"><Glyph value="📞" size={18} /> Call Us</a>
          </>
        }
      />
      <StatsBand />
      <ClientLogoWall />

      {/* Why Rawalpindi businesses choose us */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Twin-City Synergy</span>
            <h2 className="city-section__title">Why Rawalpindi Businesses Work With DEVSYNX</h2>
            <p className="city-section__desc">
              Transparent, professional engineering without excuses. We provide senior engineering capability right across the IJP and Islamabad Expressway corridor.
            </p>
          </div>

          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🤝" /></div>
              <h3 className="city-card__title">In-Person at Your Premises</h3>
              <p className="city-card__text">
                No need to navigate remote freelancing risks. Our project architects meet with you in Saddar, Bahria Town, or Satellite Town to understand your exact business workflow.
              </p>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📦" /></div>
              <h3 className="city-card__title">Retail POS &amp; Inventory Systems</h3>
              <p className="city-card__text">
                Engineered for Rawalpindi wholesalers, retailers, and distributors. Multi-branch inventory tracking, barcode scanning, sales tax receipts, and FBR integration.
              </p>
              <Link href="/services/custom-web-development/" className="city-card__link">
                ERP &amp; POS Systems →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🛍️" /></div>
              <h3 className="city-card__title">Shopify &amp; E-Commerce Stores</h3>
              <p className="city-card__text">
                Custom Shopify stores with local courier integration (TCS, Trax, CallCourier, Leopard), automated WhatsApp order confirmation, and low return-to-origin (RTO) rates.
              </p>
              <Link href="/services/custom-web-development/" className="city-card__link">
                E-Commerce Stores →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🏢" /></div>
              <h3 className="city-card__title">Real Estate Portals</h3>
              <p className="city-card__text">
                Custom property portals for Bahria Town, DHA, and Rawalpindi real estate agencies. Interactive floor plans, WhatsApp lead routing, and dynamic agent listings.
              </p>
              <Link href="/clients/alpha-ahead-real-estate/" className="city-card__link">
                Real Estate Case Study →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📲" /></div>
              <h3 className="city-card__title">Mobile Apps (Flutter &amp; React Native)</h3>
              <p className="city-card__text">
                Cross-platform iOS and Android mobile apps for delivery, booking, education, and healthcare. Fast UI, push notifications, and App Store submission.
              </p>
              <Link href="/services/mobile-app-development/" className="city-card__link">
                Mobile App Services →
              </Link>
            </div>

            <div className="city-card">
              <div className="city-card__icon"><Glyph value="📊" /></div>
              <h3 className="city-card__title">Attendance &amp; Payroll Software</h3>
              <p className="city-card__text">
                Built on DEVSYNX HRMS: biometric and face-verified attendance, leave approvals, and 1-click salary slip generation for Rawalpindi companies.
              </p>
              <Link href="/clients/devsynx-attendance-hr/" className="city-card__link">
                HRMS Platform Details →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rawalpindi industries */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Rawalpindi Industries</span>
            <h2 className="city-section__title">Software for Rawalpindi&apos;s Traders, Schools and Property Businesses</h2>
          </div>
          <div className="city-grid">
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🏪" /></div>
              <h3 className="city-card__title">Raja Bazaar &amp; Saddar Traders</h3>
              <p className="city-card__text">Wholesale billing, credit ledgers for shopkeepers, daily stock and WhatsApp statements for traders who still run on registers and Excel.</p>
            </div>
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🏘️" /></div>
              <h3 className="city-card__title">Bahria Town &amp; DHA Property</h3>
              <p className="city-card__text">Listing websites, lead tracking, installment plans and rent collection for estate agents and developers.</p>
            </div>
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🎓" /></div>
              <h3 className="city-card__title">Schools &amp; Academies</h3>
              <p className="city-card__text">Admissions, fee vouchers, attendance and parent apps for schools and tuition academies across Satellite Town and Westridge.</p>
            </div>
            <div className="city-card">
              <div className="city-card__icon"><Glyph value="🏥" /></div>
              <h3 className="city-card__title">Clinics &amp; Labs</h3>
              <p className="city-card__text">Appointment booking, patient records and online lab reports for clinics along Murree Road and 6th Road.</p>
            </div>
          </div>
        </div>
      </section>

      {/* A Rawalpindi Software House You Can Visit */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Saddar & Chaklala</span>
            <h2 className="city-section__title">A Rawalpindi Software House You Can Visit</h2>
            <p className="city-section__desc">
              DEVSYNX is based on Old Airport Road in Chaklala Cantt., a few minutes from Saddar, so Rawalpindi clients can meet the team that writes their code.
            </p>
          </div>
          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Close to Saddar, Committee Chowk and the Cantt</h3>
              <p className="city-faq-answer">
                Businesses in Saddar, Raja Bazaar, Committee Chowk, Murree Road and the Cantt areas can visit our office for the first meeting and milestone reviews, or we can come to you.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Software for Rawalpindi wholesale and retail</h3>
              <p className="city-faq-answer">
                Many Saddar and Raja Bazaar traders still manage stock, credit customers and supplier payments in registers. We build simple stock, billing and customer-ledger systems that work on a shop computer and on the phone, with daily sales and outstanding payments on one screen.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Websites and apps for clinics, schools and property dealers</h3>
              <p className="city-faq-answer">
                Rawalpindi clinics, academies and property dealers in Bahria Town, DHA and Gulraiz get booking, admission and listing websites with WhatsApp enquiries and Google Maps visibility.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">One team for software and marketing</h3>
              <p className="city-faq-answer">
                After launch, the same team can run SEO and Google Ads so your new website or app brings customers from Rawalpindi and Islamabad searches.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">How a project runs, from first meeting to launch</h3>
              <p className="city-faq-answer">
                First we meet at our office or on a call to understand your business and what the software must do. Within 48 hours you receive a written scope with screens, timeline and a fixed price in PKR. We then design the main screens for your approval, build in weekly steps with a demo each week, train your staff and go live. After launch you can keep a monthly support plan or take over the code yourself.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Comparing software houses in Rawalpindi</h3>
              <p className="city-faq-answer">
                When you compare software houses in Rawalpindi, visit the office, look at systems they have built for local shops, schools, clinics or property dealers, and ask for the price and timeline in writing. Confirm that the domain, source code and data will be in your name, and that someone will answer when you need changes after launch.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Is there a software house in Saddar Rawalpindi?</h3>
              <p className="city-faq-answer">
                Our office is on Old Airport Road, Chaklala Cantt., a few minutes from Saddar. We regularly work with Saddar and Raja Bazaar businesses and can meet at our office or yours.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Software we have built that you can see</h3>
              <p className="city-faq-answer">
                Our own products are built and run from the Rawalpindi office. They include an HR system with facial-recognition attendance, leave requests and automatic payroll; a WhatsApp Business API suite with a shared team inbox, broadcasts and CRM sync; and a CRM with lead distribution and activity logs for sales teams. When you visit, we can show you these systems running, so you can judge the quality before you pay anything.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Small projects are welcome too</h3>
              <p className="city-faq-answer">
                Not every Rawalpindi business needs an ERP. Many of our local projects start small: a five-page website with a WhatsApp button from PKR 35,000, a Google Business Profile set up properly, or a simple stock register for one shop. Once the first project works, it can grow into billing, a customer ledger or an online store without starting again, because the code and accounts stay in your name.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can you build a stock and billing system for my shop?</h3>
              <p className="city-faq-answer">
                Yes. We build stock, billing, customer-ledger and supplier-payment systems for Rawalpindi traders and retailers, usable on a computer and on the phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rawalpindi Areas Covered */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Coverage Map</span>
            <h2 className="city-section__title">Areas We Serve Across Rawalpindi</h2>
            <p className="city-section__desc">
              We travel directly to your office or retail location for discovery and milestone meetings:
            </p>
            <div className="area-tags" style={{ justifyContent: "center" }}>
              <span className="area-tag">Saddar Rawalpindi</span>
              <span className="area-tag">6th Road &amp; Murree Road</span>
              <span className="area-tag">Satellite Town (Blocks A, B, C, D)</span>
              <span className="area-tag">Bahria Town (Phases 1 through 8)</span>
              <span className="area-tag">DHA Rawalpindi (Phases 1 &amp; 2)</span>
              <span className="area-tag">Chaklala Scheme III</span>
              <span className="area-tag">Westridge &amp; Peshawar Road</span>
              <span className="area-tag">Askari Housing Schemes</span>
              <span className="area-tag">Commercial Market</span>
              <span className="area-tag">Raja Bazar Wholesale Hub</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Table */}
      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Clear Pricing</span>
            <h2 className="city-section__title">Software Development Prices for Rawalpindi Clients</h2>
            <p className="city-section__desc">
              Same competitive PKR rates across the twin cities. Fixed milestone contracts with zero surprises.
            </p>
          </div>

          <div className="pricing-table-container">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Project Solution</th>
                  <th>Delivery Time</th>
                  <th>Price Range (PKR)</th>
                  <th>Key Inclusions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Retail / Business Website</strong></td>
                  <td>2 – 3 Weeks</td>
                  <td><span className="price-tag">PKR 35,000 – 120,000</span></td>
                  <td>Custom responsive design, SEO setup, WhatsApp integration, hosting setup</td>
                </tr>
                <tr>
                  <td><strong>Shopify / Ecommerce Store</strong></td>
                  <td>3 – 5 Weeks</td>
                  <td><span className="price-tag">PKR 60,000 – 200,000</span></td>
                  <td>Courier API integration (TCS/Trax), COD verification, payment gateway</td>
                </tr>
                <tr>
                  <td><strong>Custom Web App / Portal</strong></td>
                  <td>4 – 8 Weeks</td>
                  <td><span className="price-tag">PKR 150,000 – 500,000</span></td>
                  <td>Full-stack Next.js/React &amp; Node.js, database architecture, auth, role management</td>
                </tr>
                <tr>
                  <td><strong>Mobile App (iOS + Android)</strong></td>
                  <td>6 – 12 Weeks</td>
                  <td><span className="price-tag">PKR 200,000 – 700,000</span></td>
                  <td>Flutter single-codebase app, push notifications, offline cache, App Store deployment</td>
                </tr>
                <tr>
                  <td><strong>POS / Inventory / ERP</strong></td>
                  <td>6 – 16 Weeks</td>
                  <td><span className="price-tag">PKR 250,000 – 1,100,000</span></td>
                  <td>Stock management, barcode billing, multi-store sync, accounts, FBR integration</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="price-cta">
            <p className="price-cta__text">
              <strong>Have a tighter budget?</strong> Send us your idea and budget on WhatsApp. We&apos;ll suggest a plan
              that fits, often with a smaller first version you can grow later.
            </p>
            <a href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20saw%20your%20software%20prices%20for%20Rawalpindi%20and%20want%20a%20quote%20that%20fits%20my%20budget." target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon /> Get a price for my budget
            </a>
          </div>
        </div>
      </section>

      {/* Choosing a Software House in Rawalpindi */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Before You Hire</span>
            <h2 className="city-section__title">How to Choose a Software House in Rawalpindi</h2>
            <p className="city-section__desc">
              Rawalpindi and Islamabad have hundreds of software houses and freelancers. These checks help you compare them before you pay anything.
            </p>
          </div>
          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Ask for work you can open and use</h3>
              <p className="city-faq-answer">
                A portfolio slideshow is easy to make. Ask for two live websites or apps similar to yours that you can open on your phone, and ask what the software house built in each one.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Get a written scope and fixed price</h3>
              <p className="city-faq-answer">
                The quote should list every page, screen, report and integration, with a price for each phase and a timeline. If something is not written down, assume it is not included.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Make sure you own the code and logins</h3>
              <p className="city-faq-answer">
                Your domain, hosting, app store accounts and source code should be in your name. If the domain is registered in a developerMany Rawalpindi businesses lose their website when a developer disappears because the domain was registered in the developer&apos;s name.apos;s name, you can lose your website when that developer stops responding.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Software house or freelancer?</h3>
              <p className="city-faq-answer">
                A freelancer can be cheaper for a small website. A software house gives you a team for design, development, testing and support, so the project does not stop when one person is busy or unavailable. For systems your business depends on every day, such as billing, stock or bookings, a team is usually the safer choice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <EngagementModels />

      <InsightsCards seed="software-house-rawalpindi" />

      {/* FAQs */}
      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Common Questions</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>

          <div className="city-faq-list">
            <div className="city-faq-item">
              <h3 className="city-faq-question">Do I get the source code and logins?</h3>
              <p className="city-faq-answer">
                Yes. At handover you receive the source code, the domain and hosting logins, and the app store accounts in your own name.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Is a software house better than a freelancer in Rawalpindi?</h3>
              <p className="city-faq-answer">
                For a small website a freelancer can be fine. For systems your business uses every day, such as billing, stock or bookings, a software house gives you a team for design, development, testing and support, so work does not stop when one person is unavailable.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">How long does it take to get a quote?</h3>
              <p className="city-faq-answer">
                After a meeting or call you receive a written scope with screens, timeline and a fixed price in PKR within 48 hours.
              </p>
            </div>
            <div className="city-faq-item">
              <h3 className="city-faq-question">Can I visit your office in Rawalpindi?</h3>
              <p className="city-faq-answer">
                Yes. Our office is on Old Airport Road, Chaklala Cantt. Message us on WhatsApp at +92 302 946 2542 before you come, so the right project lead is available to meet you.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can you replace our Excel sheets and registers with software?</h3>
              <p className="city-faq-answer">
                Yes. We start by digitising the records you already keep, such as stock, credit customers, fees or rent, then add reports and WhatsApp reminders, so your staff can switch without a long training period.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Do you have an office in Rawalpindi?</h3>
              <p className="city-faq-answer">
                Yes. Our office is on Old Airport Road, Chaklala Cantt., Rawalpindi, about 15 minutes from Saddar. We serve Rawalpindi clients on-site every week: our senior technical team comes to your office for kickoff meetings and sprint demos, while daily coordination runs on WhatsApp.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Can you meet us in Saddar, Bahria Town, or DHA Rawalpindi?</h3>
              <p className="city-faq-answer">
                Yes. We schedule regular on-site meetings across Rawalpindi, including Saddar, 6th Road, Satellite Town, Bahria Town (Phases 1-8), and DHA. Most clients meet us 2 to 3 times during a project: kickoff, UI/UX sign-off, and final deployment.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">What kind of software do Rawalpindi businesses order most?</h3>
              <p className="city-faq-answer">
                The most frequent requests from Rawalpindi businesses are retail/wholesale POS and inventory systems, custom Shopify e-commerce stores, real estate property portals for Bahria Town agencies, and medical clinic and school management software.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">Is a software company in Rawalpindi cheaper than Islamabad?</h3>
              <p className="city-faq-answer">
                Software pricing is determined by technical complexity and team seniority, not city borders. We offer transparent, competitive PKR pricing for all twin-city projects with 100% source code ownership and guaranteed post-launch maintenance.
              </p>
            </div>

            <div className="city-faq-item">
              <h3 className="city-faq-question">How do we get started with DEVSYNX in Rawalpindi?</h3>
              <p className="city-faq-answer">
                Simply WhatsApp us at +92 302 946 2542 or call our office. We will schedule a free discovery session at your office in Rawalpindi or online, and provide a detailed written proposal within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LeadForm context="/software-house-rawalpindi/" />


      {/* Mobile Sticky Bar */}
      <div className="city-sticky-bar">
        <a
          href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20am%20in%20Rawalpindi%20and%20need%20software%20built."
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
