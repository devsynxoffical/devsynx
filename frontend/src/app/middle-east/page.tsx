import type { Metadata } from "next";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Development Company for the Middle East",
  description:
    "Software, app and web development for the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain: Arabic and English, Gulf payments and fixed AED, SAR or USD prices.",
  path: "/middle-east/",
  keywords: [
    "software development company middle east",
    "software company gulf",
    "it company middle east",
    "app development company gcc",
    "web development company middle east",
    "software development company gcc",
  ],
});

type Country = {
  name: string;
  intro: string;
  links: { href: string; label: string }[];
};

const countries: Country[] = [
  {
    name: "United Arab Emirates",
    intro:
      "Our largest Gulf market. We work with companies in Dubai, Abu Dhabi, Sharjah and the Northern Emirates on websites, online stores, business software, apps and marketing.",
    links: [
      { href: "/uae/", label: "All UAE services" },
      { href: "/software-development-company-dubai/", label: "Software Development Dubai" },
      { href: "/app-development-company-dubai/", label: "App Development Dubai" },
      { href: "/web-design-company-dubai/", label: "Web Design Dubai" },
      { href: "/ecommerce-website-development-dubai/", label: "E-commerce Development Dubai" },
      { href: "/seo-agency-dubai/", label: "SEO Agency Dubai" },
      { href: "/digital-marketing-agency-dubai/", label: "Digital Marketing Dubai" },
      { href: "/it-company-abu-dhabi/", label: "IT Company Abu Dhabi" },
      { href: "/web-design-company-abu-dhabi/", label: "Web Design Abu Dhabi" },
      { href: "/digital-marketing-agency-abu-dhabi/", label: "Digital Marketing Abu Dhabi" },
      { href: "/it-company-sharjah/", label: "IT Company Sharjah" },
      { href: "/web-design-company-sharjah/", label: "Web Design Sharjah" },
    ],
  },
  {
    name: "Saudi Arabia",
    intro:
      "Arabic-first software, apps and online stores for Riyadh, Jeddah and the Eastern Province, with Saudi payment methods and ZATCA-ready invoicing.",
    links: [
      { href: "/software-development-company-saudi-arabia/", label: "Software Development Saudi Arabia" },
      { href: "/software-development-company-riyadh/", label: "Software Development Riyadh" },
      { href: "/software-development-company-jeddah/", label: "Software Development Jeddah" },
    ],
  },
  {
    name: "Qatar",
    intro:
      "Custom software, apps, websites and digital marketing for companies in Doha and across Qatar, in Arabic and English.",
    links: [
      { href: "/software-development-company-doha/", label: "Software Development Qatar" },
      { href: "/app-development-company-doha/", label: "App Development Doha" },
      { href: "/web-design-company-doha/", label: "Web Design Doha" },
      { href: "/digital-marketing-agency-qatar/", label: "Digital Marketing Qatar" },
    ],
  },
  {
    name: "Kuwait",
    intro:
      "Mobile apps, websites, business systems and marketing for Kuwaiti retailers, restaurants, clinics and service companies.",
    links: [
      { href: "/it-company-kuwait/", label: "IT & Website Development Kuwait" },
      { href: "/app-development-company-kuwait/", label: "App Development Kuwait" },
      { href: "/digital-marketing-agency-kuwait/", label: "Digital Marketing Kuwait" },
    ],
  },
  {
    name: "Oman",
    intro:
      "Websites, web applications and digital marketing for businesses in Muscat and across the Sultanate.",
    links: [
      { href: "/it-company-oman/", label: "IT & Web Development Oman" },
      { href: "/digital-marketing-agency-oman/", label: "Digital Marketing Oman" },
    ],
  },
  {
    name: "Bahrain",
    intro:
      "Fintech tools, client portals, apps and websites for Manama businesses, including companies that also sell into Saudi Arabia.",
    links: [{ href: "/software-development-company-bahrain/", label: "Software Development Bahrain" }],
  },
];

const guide: { heading: string; content: string }[] = [
  {
    heading: "Arabic and English, built properly",
    content:
      "Across the Gulf, customers switch between Arabic and English. We design both from the start: right-to-left layouts, Arabic fonts that read well on phones, and separate Arabic and English pages with their own titles and descriptions so each language can be found on Google. Adding Arabic to an English-only design later usually costs more and looks worse.",
  },
  {
    heading: "Payments and tools Gulf customers expect",
    content:
      "Cards and Apple Pay everywhere, Mada and STC Pay in Saudi Arabia, BenefitPay in Bahrain, KNET in Kuwait, and buy-now-pay-later through Tabby and Tamara in several markets. We connect these through local and regional gateways, and integrate WhatsApp Business, CRMs such as Zoho and HubSpot, and courier services so orders and enquiries flow without manual work.",
  },
  {
    heading: "Tax and data rules by country",
    content:
      "The UAE, Saudi Arabia, Bahrain and Oman charge VAT, and Saudi Arabia requires ZATCA e-invoicing for most businesses. The UAE, Saudi Arabia, Qatar, Bahrain, Oman and Kuwait all have data protection rules. We build invoicing that shows tax correctly or connects to your compliant accounting system, collect only the personal data a system needs, and can host in a Gulf cloud region when data must stay in the country.",
  },
  {
    heading: "How we work with Gulf companies",
    content:
      "DEVSYNX is a software house based in Rawalpindi, Pakistan. We do not have offices in the Gulf; we work remotely, one hour ahead of the UAE and Oman and two hours ahead of Saudi Arabia, Qatar, Kuwait and Bahrain, so our working day overlaps yours. Every project has a written fixed price in AED, SAR, QAR, KWD, OMR, BHD or USD, a live preview link and a demo every week.",
  },
  {
    heading: "What it costs",
    content:
      "A focused web application or MVP usually costs about USD 535 to 1,800 and a mobile app about USD 700 to 2,500, depending on features and integrations. Company websites and online stores cost less, and larger platforms are quoted in phases. You receive a written fixed price after a free call, and you own the code, domain and accounts.",
  },
  {
    heading: "Real Gulf work",
    content:
      "We have built websites and systems for businesses in the UAE and Qatar, including an FTA-approved accounting firm, an IT infrastructure and cabling company, a real-estate brokerage, a holiday-home operator and an automotive performance workshop. You can see these projects on our Dubai, Abu Dhabi and Qatar pages and in our portfolio.",
  },
];

const faqs: { question: string; answer: string }[] = [
  {
    question: "Which Middle East countries do you work with?",
    answer:
      "We work with businesses in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, remotely from our team in Pakistan with daily overlap with Gulf working hours.",
  },
  {
    question: "Do you have an office in the Middle East?",
    answer:
      "No. DEVSYNX is based in Rawalpindi, Pakistan. Gulf clients work with us through video calls, WhatsApp and weekly demos, with prices fixed in their own currency.",
  },
  {
    question: "Can you build Arabic websites and apps?",
    answer:
      "Yes. We build bilingual Arabic and English websites and apps with right-to-left layouts, Arabic fonts and separate search optimisation for each language.",
  },
  {
    question: "Which payment gateways can you integrate in the Gulf?",
    answer:
      "Card gateways and Apple Pay across the region, plus Mada and STC Pay in Saudi Arabia, KNET in Kuwait, BenefitPay in Bahrain, and Tabby or Tamara where they operate.",
  },
  {
    question: "How much does software development cost for a Gulf company?",
    answer:
      "A web application or MVP usually costs about USD 535 to 1,800 and a mobile app about USD 700 to 2,500. Websites and stores cost less. You get a written fixed price after a free call.",
  },
];

export default function MiddleEastPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations/" },
    { name: "Middle East", path: "/middle-east/" },
  ]);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Software Development",
    name: "DEVSYNX - Software Development for the Middle East",
    provider: { "@id": "https://devsynx.com/#organization" },
    areaServed: countries.map((c) => ({ "@type": "Country", name: c.name })),
  };

  return (
    <div className="city-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="city-hero">
        <div className="container">
          <div className="city-badge">
            <span className="city-badge__dot"></span>
            UAE · Saudi Arabia · Qatar · Kuwait · Oman · Bahrain
          </div>
          <h1 className="city-title">
            Software Development Company for the <span>Middle East</span>
          </h1>
          <div className="direct-answer-box">
            <div className="direct-answer-box__label">
              <span>⚡ Quick Answer</span>
            </div>
            <p className="direct-answer-box__text">
              <strong>DEVSYNX</strong> builds custom software, mobile apps, websites and online stores for businesses across
              the Gulf, in Arabic and English, with local payment methods and fixed prices in your currency. We are a remote
              team in Pakistan, one to two hours ahead of the Gulf, so calls and reviews happen in your working day.
            </p>
          </div>
          <div className="city-cta-bar">
            <a
              href="https://wa.me/923029462542?text=Hi%20DEVSYNX%2C%20I%20am%20in%20the%20Gulf%20and%20need%20software%20built."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              💬 WhatsApp Us
            </a>
            <Link href="/contact/" className="btn btn--secondary" style={{ padding: "14px 24px", borderRadius: "12px" }}>
              Get a Fixed-Price Quote →
            </Link>
          </div>
        </div>
      </section>

      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Countries &amp; Cities</span>
            <h2 className="city-section__title">Where We Work in the Gulf</h2>
            <p className="city-section__desc">
              Choose your country or city for local details, services, prices and examples of our work.
            </p>
          </div>
          <div className="city-faq-list">
            {countries.map((c) => (
              <div key={c.name} className="city-faq-item">
                <h3 className="city-faq-question">{c.name}</h3>
                <p className="city-faq-answer">{c.intro}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexWrap: "wrap", gap: "8px 16px" }}>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} style={{ color: "#38bdf8", fontWeight: 600 }}>
                        {l.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Working Across the GCC</span>
            <h2 className="city-section__title">Building Software for Gulf Businesses</h2>
          </div>
          <div className="city-faq-list">
            {guide.map((g) => (
              <div key={g.heading} className="city-faq-item">
                <h3 className="city-faq-question">{g.heading}</h3>
                <p className="city-faq-answer">{g.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section city-section--alt">
        <div className="container">
          <div className="city-section__header">
            <span className="city-section__tag">Got Questions?</span>
            <h2 className="city-section__title">Frequently Asked Questions</h2>
          </div>
          <div className="city-faq-list">
            {faqs.map((f) => (
              <div key={f.question} className="city-faq-item">
                <h3 className="city-faq-question">{f.question}</h3>
                <p className="city-faq-answer">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="city-section" style={{ textAlign: "center" }}>
        <div className="container">
          <h2 className="city-section__title">Get a Fixed Quote for Your Gulf Project</h2>
          <p className="city-section__desc">Tell us what you need and receive a written scope and price in your currency within 48 hours.</p>
          <div className="city-cta-bar" style={{ justifyContent: "center" }}>
            <Link href="/contact/" className="btn btn--primary">
              Start a Project →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
