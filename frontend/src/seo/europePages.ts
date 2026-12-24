/**
 * Europe pages (owner request 18 Dec 2026: "work on Europe countries ... SEO service, web development,
 * app development ... and mention we provide service in these").
 * Demand evidence: GSC (28 days to 17 Dec) shows impressions from the UK (3,175), Germany, France,
 * Netherlands, Switzerland, Ireland, Sweden, Poland, Belgium, Spain, Austria and Italy. UK volumes come from
 * seo-research/semrush-keyword-map-2026-11-20.csv (seo services 2,900 KD21; seo company 2,400 KD22;
 * web development agency 1,000 KD26; web development company 1,300; app development company 480 KD29;
 * mobile app development company 390). No verified volumes yet for other EU countries, so they are
 * covered on the /europe/ hub rather than with separate country pages.
 * Case studies are real European clients: QuickDoctor (Ireland), MDT Control Systems and Odoo Service
 * (Germany), Doughi Cookies (UK), Spicify (US & UK), Horizone Invest (UAE & Europe).
 * Every page says plainly that DEVSYNX is a remote team based in Rawalpindi, Pakistan.
 */
import type { LocalPage } from "./localPages";

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "2–5 hrs", label: "Ahead of European Time" },
  { value: "100%", label: "Code & Account Ownership" },
  { value: "48 hrs", label: "Proposal Turnaround" },
];
const COLS: [string, string, string, string] = ["Engagement", "Timeline", "How It's Priced", "What's Included"];
const EU_CASES = ["quickdoctor-ie", "mdt-control", "odoo-service", "doughi", "spicify-app", "horizone-invest"];

export const EUROPE_COUNTRIES = [
  "United Kingdom", "Ireland", "Germany", "Netherlands", "Belgium", "Luxembourg", "France", "Switzerland",
  "Austria", "Sweden", "Norway", "Denmark", "Finland", "Spain", "Portugal", "Italy", "Poland",
  "Czech Republic", "Greece", "Malta", "Cyprus", "Estonia", "Romania",
];

export const europePages: LocalPage[] = [
  /* ---------------- Europe hub ---------------- */
  {
    slug: "europe",
    path: "/europe/",
    group: "international",
    areaType: "AdministrativeArea",
    stats: STATS,
    pricingColumns: COLS,
    navLabel: "Europe",
    metaTitle: "Software, Web, App & SEO Agency for Europe | DEVSYNX",
    metaDescription:
      "SEO services, web development and app development for businesses in the UK, Ireland, Germany, the Netherlands and 20+ European countries. GDPR-aware, fixed EUR or GBP prices.",
    keywords: [
      "software development company europe", "web development company europe", "app development company europe",
      "seo agency europe", "offshore development europe", "outsource web development europe", "nearshore alternative europe",
    ],
    serviceName: "SEO, Web Development & App Development",
    placeLabel: "Europe",
    areaServed: EUROPE_COUNTRIES,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations/" },
      { name: "Europe", path: "/europe/" },
    ],
    badge: "Serving 20+ European countries",
    h1Before: "SEO, Web & App Development for",
    h1Highlight: "Europe",
    quickAnswer:
      "DEVSYNX provides SEO services, website development, mobile app development, custom software and AI automation to businesses across Europe, including the UK, Ireland, Germany, the Netherlands, France, Switzerland, the Nordics, Spain, Italy and Poland. We are a remote team based in Rawalpindi, Pakistan, 2 to 5 hours ahead of European time, so most of your working day overlaps with ours. Projects are quoted at a fixed price in EUR or GBP, data stays in EU or UK hosting regions, and you own all code and accounts.",
    whatsappText: "Hi DEVSYNX, I run a business in Europe and need help with a project.",
    introTag: "Europe",
    introTitle: "Who We Work With in Europe",
    intro: [
      "Our European clients include QuickDoctor, an Irish telehealth provider that needed a GDPR-compliant consultation and prescription platform; MDT Control Systems, a German industrial automation firm that needed a real-time SCADA and IoT dashboard; Odoo Service, a German ERP consultancy serving manufacturers in Germany, Austria and Switzerland; and Doughi, a UK artisan cookie brand selling direct to consumers online.",
      "They came to us for different reasons. Some wanted a full product built from scratch, some wanted a second engineering team next to their own, and some simply wanted their website to start winning enquiries from Google. What they had in common was a budget that did not stretch to Western European agency day rates, and a need for a team that writes clear specifications, ships on schedule and hands over everything at the end.",
      "This page lists the European countries we serve, the three services European clients ask us for most (SEO, web development and app development), how we handle GDPR and time zones, and how pricing works in euros and pounds.",
    ],
    highlights: {
      tag: "Three Core Services",
      title: "What European Businesses Hire Us For",
      cards: [
        { icon: "📈", title: "SEO Services", text: "Technical SEO, content and local SEO for each country and language you sell in, with hreflang set up properly so the right page ranks in the right market." },
        { icon: "🖥", title: "Web Development", text: "Fast company websites, online stores and customer portals in Next.js, WordPress or Shopify, built for Core Web Vitals and EU cookie-consent rules." },
        { icon: "📱", title: "App Development", text: "iOS and Android apps from one Flutter or React Native codebase, with the backend, admin panel and App Store and Google Play submission included." },
      ],
    },
    guideTitle: "Working With an Offshore Team From Europe",
    guide: [
      {
        heading: "Time zones: how much of your day overlaps",
        content:
          "Pakistan does not change its clocks, so the gap depends on the season. We are 4 to 5 hours ahead of the UK, Ireland and Portugal; 3 to 4 hours ahead of Central European countries such as Germany, France, the Netherlands, Belgium, Switzerland, Austria, Spain, Italy, Poland and the Nordics; and 2 to 3 hours ahead of Finland, Greece, Romania and the Baltic states. Our engineers work into the European afternoon, which gives Central European clients a shared window from the morning until mid-afternoon for calls, reviews and quick fixes. Work you send in the evening is usually done by the time you start the next morning.",
      },
      {
        heading: "GDPR and where your data lives",
        content:
          "For any project that stores personal data we sign a data processing agreement, host the application in an EU region (for example Frankfurt, Ireland or Amsterdam) or a UK region for British clients, and give our engineers access only to what they need. Personal data is not copied to developer laptops for testing; we use anonymised or generated test data. Cookie consent banners, privacy pages and analytics are set up so tracking only starts after consent. For regulated sectors such as health we have built field-level encryption and audit logs, as we did for QuickDoctor in Ireland.",
      },
      {
        heading: "Pricing in euros and pounds",
        content:
          "We quote a fixed price for each project or milestone in EUR or GBP after a free scoping call, so the number you approve is the number you pay. Larger builds are split into milestones and you pay as each one is delivered and accepted. For ongoing work you can hire a dedicated developer at a flat monthly rate, or take a monthly SEO or maintenance plan. Because our team is in Pakistan, the same scope usually costs a fraction of what an agency in London, Amsterdam or Munich would charge, while the process (written specification, sprint demos, milestone sign-off) stays the same.",
      },
      {
        heading: "Language and local markets",
        content:
          "We work in English. For websites and SEO aimed at German, French, Dutch, Spanish, Italian or Nordic customers, we build multi-language sites with a proper hreflang setup and work with your own team or a professional translator for the copy, rather than relying on machine translation alone. Keyword research is done per country and language, because people in Germany or the Netherlands search in their own language and Google treats each version as a separate market.",
      },
      {
        heading: "Contracts and ownership",
        content:
          "We sign an NDA before you share details, and the contract assigns all intellectual property to your company. Code lives in your own GitHub or GitLab, hosting and domains are registered in your name, and at the end of the project you receive the documentation and credentials. You are never locked in to us.",
      },
    ],
    servicesTitle: "Services for European Businesses",
    services: [
      { icon: "📈", title: "SEO Services UK", text: "SEO for UK companies: technical audit, content, local SEO and links.", href: "/seo-services-uk/", linkLabel: "SEO Services UK" },
      { icon: "🖥", title: "Web Development UK", text: "Websites, online stores and web apps for UK businesses.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "📱", title: "App Development UK", text: "iOS and Android apps for UK startups and SMEs.", href: "/app-development-company-uk/", linkLabel: "App Development UK" },
      { icon: "🏢", title: "Software Development Germany", text: "Custom software and ERP work for German and DACH companies.", href: "/germany/", linkLabel: "Germany" },
      { icon: "🤖", title: "AI Automation", text: "AI agents and workflow automation for UK and European teams.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
      { icon: "🚀", title: "Dedicated Developers", text: "A full-time developer who joins your stand-ups at a flat monthly rate.", href: "/hire-dedicated-developers/", linkLabel: "Hire Developers" },
    ],
    caseStudiesTitle: "Projects for European Clients",
    caseStudyIds: EU_CASES,
    pricingTitle: "How Pricing Works for European Clients",
    pricingNote: "Every quote is a written fixed price in EUR or GBP, agreed before work starts. Exact figures depend on scope and are sent within 48 hours of a scoping call.",
    pricing: [
      ["SEO Retainer", "Monthly, 6+ months recommended", "Monthly fee in EUR or GBP", "Technical fixes, keyword map per country, content, local SEO, monthly report"],
      ["Company Website", "2 – 4 Weeks", "Fixed price in EUR or GBP", "Custom design, multi-language option, cookie consent, on-page SEO"],
      ["Online Store / Web App", "4 – 12 Weeks", "Fixed price per milestone", "Payments (Stripe, Mollie, Klarna), accounts, admin panel, integrations"],
      ["Mobile App (iOS + Android)", "6 – 14 Weeks", "Fixed price per milestone", "Flutter or React Native, backend, admin, store submission"],
      ["Dedicated Developer", "Monthly, 1-month minimum", "Flat monthly rate", "Full-time engineer working in your tools and stand-ups"],
    ],
    areasTitle: "European Countries We Serve",
    areasNote: "Remote delivery to every country below, with calls scheduled in your local working hours.",
    areas: EUROPE_COUNTRIES,
    related: [
      { href: "/uk/", label: "Software Development UK" },
      { href: "/germany/", label: "Software Development Germany" },
      { href: "/software-development-company-london/", label: "Software Development London" },
      { href: "/web-design-company-london/", label: "Web Design London" },
      { href: "/app-development-company-london/", label: "App Development London" },
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-dublin/", label: "SEO Services Ireland" },
      { href: "/web-development-dublin/", label: "Web Development Ireland" },
      { href: "/app-development-ireland/", label: "App Development Ireland" },
    ],
    faqs: [
      { question: "Which European countries do you work with?", answer: "We work with clients anywhere in Europe. Most of our European work so far has been for the UK, Ireland and Germany, and we also serve the Netherlands, Belgium, France, Switzerland, Austria, the Nordic countries, Spain, Portugal, Italy, Poland and others, all remotely." },
      { question: "Do you have an office in Europe?", answer: "No. DEVSYNX is based on Old Airport Road in Rawalpindi, Pakistan, and works with European clients remotely by video call, Slack or Teams and email. We schedule calls in your working hours." },
      { question: "Can you build websites in German, French or Dutch?", answer: "Yes. We build multi-language websites with separate URLs per language and correct hreflang tags. The copy comes from your team or a professional translator, and we handle the build, SEO and publishing." },
      { question: "Do you invoice in euros?", answer: "Yes. We quote and invoice in EUR or GBP, and you pay by bank transfer per milestone or monthly." },
      { question: "Is my data kept in the EU?", answer: "Yes, when the project handles personal data. We host in EU regions such as Frankfurt, Ireland or Amsterdam (or a UK region for British clients) and sign a data processing agreement." },
      { question: "How fast can you start?", answer: "You receive a written proposal within 48 hours of a scoping call, and most projects start within one to two weeks of approval." },
    ],
    ctaTitle: "Tell us about your European project",
  },

  /* ---------------- SEO services UK ---------------- */
  {
    slug: "seo-services-uk",
    path: "/seo-services-uk/",
    group: "international",
    areaType: "Country",
    stats: STATS,
    pricingColumns: COLS,
    navLabel: "SEO Services UK",
    metaTitle: "SEO Services UK | Affordable SEO Company | DEVSYNX",
    metaDescription:
      "SEO services for UK businesses: technical SEO, content, local SEO and link building, with monthly reports and a fixed GBP fee. Remote SEO company, real Search Console results.",
    keywords: [
      "seo services uk", "seo company uk", "seo agency uk", "affordable seo services uk", "seo services for small business uk",
      "local seo uk", "technical seo uk", "seo consultant uk",
    ],
    serviceName: "SEO Services",
    placeLabel: "United Kingdom",
    areaServed: ["United Kingdom", "England", "Scotland", "Wales", "Northern Ireland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "SEO Services UK", path: "/seo-services-uk/" },
    ],
    badge: "SEO for UK businesses",
    h1Before: "SEO Services for",
    h1Highlight: "UK Businesses",
    quickAnswer:
      "DEVSYNX is a remote SEO company that ranks UK businesses on Google through technical fixes, useful content, local SEO and earned links. You pay a fixed monthly fee in GBP, see every change in a shared log, and get a monthly report built from your own Google Search Console and Analytics data. Our team is based in Rawalpindi, Pakistan, 4 to 5 hours ahead of the UK, so we keep UK business hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like SEO for my UK business.",
    introTag: "SEO in the UK",
    introTitle: "Why UK SEO Takes More Than a Few Blog Posts",
    intro: [
      "The UK is one of the most competitive search markets in Europe. For most service searches the first page is shared between national brands, directories, comparison sites and local businesses that have been building links for years. A new page with a few keywords on it rarely moves; what does move rankings is a site that loads fast, answers the searcher's question better than the pages above it, and has enough trust signals for Google to show it.",
      "Our SEO work starts with your Search Console data, not a generic checklist. We look at which queries already give you impressions, which pages sit on page two, and what is stopping them from climbing. Usually it is a mix of technical problems (slow pages, duplicate URLs, missing schema), thin pages that do not match what searchers want, and a lack of local signals such as Google Business Profile activity and reviews.",
      "We apply the same process to our own website. devsynx.com now gets around 16,000 Google impressions a week and ranks on the first page for competitive searches in Pakistan, such as SEO services in Lahore and software house in Rawalpindi. We would rather show you real Search Console numbers than promise a ranking we cannot guarantee.",
    ],
    highlights: {
      tag: "Our Approach",
      title: "What a UK SEO Campaign Includes",
      cards: [
        { icon: "🔍", title: "Technical SEO Audit", text: "Crawl errors, indexing, Core Web Vitals, duplicate content, sitemaps, internal links and structured data, fixed in priority order." },
        { icon: "✍", title: "Content That Answers the Search", text: "Service pages, location pages and guides written for UK searchers, in British English, matched to what already ranks." },
        { icon: "📍", title: "Local SEO", text: "Google Business Profile, UK citations (Yell, Bing Places, Apple Business Connect), review requests and town or city pages." },
        { icon: "🔗", title: "Links You Can Explain", text: "Digital PR, industry directories, partner mentions and unlinked brand mentions. No private blog networks or bought link packages." },
      ],
    },
    guideTitle: "How We Run SEO for UK Clients",
    guide: [
      {
        heading: "Month one: audit and quick wins",
        content:
          "We connect to your Google Search Console, Google Analytics and Google Business Profile, crawl the whole site and check how Google sees each page. You receive a written audit listing every issue by impact and effort. Most clients see the first fixes go live within the first two weeks: title and meta description rewrites for pages that already get impressions, broken links, redirect chains, missing canonical tags, image compression and schema markup for your business, services and reviews.",
      },
      {
        heading: "Months two to four: content and local presence",
        content:
          "Next we build out the pages Google needs to rank you. For a service business that usually means one strong page per service, pages for the towns and cities you cover (only where you genuinely serve them), and answers to the questions customers ask before they buy. Each page is checked against the current top results so it covers what searchers expect. In parallel we clean up your Google Business Profile, fix inconsistent name, address and phone details across UK directories and set up a simple process to ask happy customers for reviews.",
      },
      {
        heading: "Month five onwards: authority and growth",
        content:
          "Once the site is technically sound and the content is in place, links and mentions become the main lever. We pitch useful content to UK industry sites and local publications, list you in relevant trade directories, and turn existing brand mentions into links. Every month we review Search Console to find pages close to the first page and improve them. SEO in the UK usually takes four to six months before rankings move clearly on competitive terms, and we say so before you sign.",
      },
      {
        heading: "Reporting you can check yourself",
        content:
          "Each month you get a short report with clicks, impressions, average position and enquiries, taken from your own Google accounts, plus a list of every change we made. You keep full access to all accounts, and nothing we build is hidden behind our login. If you stop working with us, the pages, schema and profiles stay yours.",
      },
      {
        heading: "Who this suits",
        content:
          "Our UK SEO service suits small and medium businesses, trades and professional services, e-commerce stores and SaaS companies that want steady organic leads without paying London agency retainers. It is not a fit if you need guaranteed number-one rankings in a fixed number of weeks; no honest SEO company can promise that.",
      },
    ],
    servicesTitle: "SEO Services We Offer in the UK",
    services: [
      { icon: "🔍", title: "Technical SEO", text: "Audits, site speed, indexing, migrations and schema markup." },
      { icon: "📍", title: "Local SEO", text: "Google Business Profile, citations, reviews and city pages." },
      { icon: "🛒", title: "E-commerce SEO", text: "Category and product pages, faceted navigation and product schema for Shopify and WooCommerce." },
      { icon: "✍", title: "Content Strategy", text: "Keyword mapping, service pages and guides in British English." },
      { icon: "🤖", title: "AI Search Visibility", text: "Structure and answers that help your pages appear in Google AI Overviews and AI assistants.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
      { icon: "🖥", title: "SEO-Ready Websites", text: "New sites built for speed and rankings from day one.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
    ],
    caseStudiesTitle: "SEO and Growth Results",
    caseStudyIds: ["progenius-students-seo", "rankmora", "doughi", "quickdoctor-ie", "productboxeswholesale", "acutepharmacy"],
    pricingTitle: "UK SEO Plans",
    pricingNote: "Each plan is a fixed monthly fee in GBP, quoted after a free audit of your site. No long lock-in: plans run month to month after the first three months.",
    pricing: [
      ["Local SEO", "Monthly, 4–6 months to see clear results", "Fixed monthly fee in GBP", "Google Business Profile, UK citations, reviews process, on-page fixes, location pages"],
      ["Business SEO", "Monthly, 4–9 months", "Fixed monthly fee in GBP", "Technical audit and fixes, keyword map, new content each month, outreach for links"],
      ["E-commerce SEO", "Monthly, 6–12 months", "Fixed monthly fee in GBP", "Category and product optimisation, schema, internal linking, content and links"],
      ["One-off SEO Audit", "1 – 2 Weeks", "Fixed price in GBP", "Full written audit, prioritised fix list and a call to walk through it"],
    ],
    areasTitle: "Where We Provide SEO in the UK",
    areasNote: "Remote SEO for businesses anywhere in the UK, including local SEO for specific towns and cities.",
    areas: ["London", "Manchester", "Birmingham", "Leeds", "Bristol", "Liverpool", "Sheffield", "Newcastle", "Nottingham", "Leicester", "Glasgow", "Edinburgh", "Cardiff", "Belfast"],
    related: [
      { href: "/europe/", label: "Services Across Europe" },
      { href: "/uk/", label: "Software Development UK" },
      { href: "/web-development-company-uk/", label: "Web Development UK" },
      { href: "/app-development-company-uk/", label: "App Development UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/seo-agency-bristol/", label: "SEO Agency Bristol" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/seo-agency-glasgow/", label: "SEO Agency Glasgow" },
      { href: "/seo-agency-edinburgh/", label: "SEO Agency Edinburgh" },
      { href: "/seo-agency-liverpool/", label: "SEO Agency Liverpool" },
      { href: "/seo-agency-belfast/", label: "SEO Agency Belfast" },
      { href: "/seo-agency-dublin/", label: "SEO Agency Dublin" },
      { href: "/seo-agency-newcastle/", label: "SEO Agency Newcastle" },
      { href: "/seo-agency-cardiff/", label: "SEO Agency Cardiff" },
      { href: "/seo-agency-nottingham/", label: "SEO Agency Nottingham" },
      { href: "/seo-agency-southampton/", label: "SEO Agency Southampton" },
      { href: "/seo-agency-leicester/", label: "SEO Agency Leicester" },
      { href: "/seo-agency-sheffield/", label: "SEO Agency Sheffield" },
    ],
    faqs: [
      { question: "How much do SEO services cost in the UK?", answer: "We charge a fixed monthly fee in GBP that depends on the size of the site and how competitive your market is. You get the exact figure in writing after a free audit, before you commit. Because our team is in Pakistan, our fees are well below typical London agency retainers." },
      { question: "How long does SEO take to work in the UK?", answer: "Technical fixes and better titles can lift clicks within a few weeks. Ranking on page one for competitive UK searches usually takes four to six months, sometimes longer in crowded sectors such as legal or finance." },
      { question: "Can you guarantee first-page rankings?", answer: "No. Google does not let anyone guarantee rankings. We commit to a clear plan, monthly work you can see and reports from your own Search Console data." },
      { question: "Do you do local SEO for a single town?", answer: "Yes. For local businesses we focus on Google Business Profile, reviews, UK directory listings and a page for each town you genuinely serve." },
      { question: "Are you based in the UK?", answer: "No. We are a remote team in Rawalpindi, Pakistan. We are 4 to 5 hours ahead of the UK and hold calls in UK business hours." },
      { question: "Will I own the content and accounts?", answer: "Yes. All content, schema, Google accounts and profiles belong to you, and you keep access if you stop working with us." },
    ],
    ctaTitle: "Get a free SEO audit for your UK website",
  },

  /* ---------------- Web development UK ---------------- */
  {
    slug: "web-development-company-uk",
    path: "/web-development-company-uk/",
    group: "international",
    areaType: "Country",
    stats: STATS,
    pricingColumns: COLS,
    navLabel: "Web Development UK",
    metaTitle: "Web Development Company UK | Websites & Web Apps",
    metaDescription:
      "Web development company for UK businesses: company websites, Shopify and WooCommerce stores, and custom web apps in Next.js and Node.js. Fixed GBP quotes, UK GDPR-ready.",
    keywords: [
      "web development company uk", "web development agency uk", "website development company uk", "web developers uk",
      "ecommerce website development uk", "custom web application development uk", "next js development uk",
    ],
    serviceName: "Web Development",
    placeLabel: "United Kingdom",
    areaServed: ["United Kingdom", "England", "Scotland", "Wales", "Northern Ireland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "Web Development UK", path: "/web-development-company-uk/" },
    ],
    badge: "Websites, stores and web apps",
    h1Before: "Web Development Company for",
    h1Highlight: "the UK",
    quickAnswer:
      "DEVSYNX builds websites, online stores and custom web applications for UK businesses. We work in Next.js, React, Node.js, WordPress and Shopify, set every site up for Core Web Vitals and UK GDPR cookie rules, and quote a fixed price in GBP before work starts. We are a remote web development team in Rawalpindi, Pakistan, 4 to 5 hours ahead of the UK, and you own the code, hosting and domain.",
    whatsappText: "Hi DEVSYNX, I need a website or web app for my UK business.",
    introTag: "Web Development",
    introTitle: "Websites and Web Apps Built to Do a Job",
    intro: [
      "Most UK businesses that contact us already have a website. The problem is that it is slow, hard to update, does not show up on Google or does not turn visitors into enquiries. Others have outgrown spreadsheets and need a customer portal, booking system or internal tool that off-the-shelf software does not cover.",
      "We start by agreeing what the site or app needs to achieve: more enquiries, online sales, fewer manual tasks. Then we pick the simplest technology that does that well. A marketing site might be Next.js or WordPress; a store might be Shopify or WooCommerce; a portal with logins, roles and integrations is usually a custom Next.js and Node.js build with a PostgreSQL database.",
      "For Doughi, a UK artisan cookie brand, we built a direct-to-consumer storefront with timed weekly flavour drops, a custom box builder and next-day letterbox delivery. For QuickDoctor in Ireland we built a GDPR-compliant telehealth web platform with encrypted patient intake and a doctor review portal.",
    ],
    highlights: {
      tag: "What We Build",
      title: "Web Projects for UK Businesses",
      cards: [
        { icon: "🏢", title: "Company Websites", text: "Fast, accessible sites for service businesses, with clear calls to action, enquiry forms and on-page SEO from launch." },
        { icon: "🛍️", title: "E-commerce Stores", text: "Shopify and WooCommerce stores with Stripe, PayPal and Klarna, Royal Mail or courier integrations and VAT set up for the UK." },
        { icon: "⚙", title: "Web Applications", text: "Customer portals, booking systems, dashboards and SaaS products with user accounts, roles and admin panels." },
        { icon: "🔗", title: "Integrations", text: "Connections to Xero, QuickBooks, HubSpot, Salesforce, payment providers and your own APIs, so data stops being copied by hand." },
      ],
    },
    guideTitle: "How a UK Web Project Runs With Us",
    guide: [
      {
        heading: "Scoping and a fixed quote",
        content:
          "We begin with a call to understand the business, the users and what the site must do. Within 48 hours you receive a written proposal with the pages or features, the technology, a timeline and a fixed price in GBP. For larger builds the price is split into milestones, so you pay as each part is delivered and approved.",
      },
      {
        heading: "Design you approve before we build",
        content:
          "Our designers produce page layouts in Figma for desktop and mobile, using your brand. You comment directly on the designs and we revise them until you are happy. Only then does development start, which avoids expensive changes later.",
      },
      {
        heading: "Development in short sprints",
        content:
          "We build in one- or two-week sprints and give you a staging link to review progress. You can see the site working on your own phone, not just in screenshots. Code goes into a GitHub repository in your name from the first day.",
      },
      {
        heading: "Speed, accessibility and SEO",
        content:
          "Every site is tested against Google's Core Web Vitals, built with semantic HTML and checked for keyboard and screen-reader access in line with WCAG guidance. Titles, meta descriptions, structured data, XML sitemaps and redirects from your old URLs are all handled before launch, so you do not lose the rankings you already have.",
      },
      {
        heading: "UK GDPR and cookie consent",
        content:
          "Analytics and marketing tags only load after a visitor consents, the privacy policy reflects what the site actually collects, and forms store only what you need. For web apps handling personal data we host in a UK or EU cloud region and sign a data processing agreement.",
      },
      {
        heading: "After launch",
        content:
          "We offer a monthly care plan covering updates, security patches, backups, uptime monitoring and small changes. If you prefer to manage the site yourself, we hand over documentation and train your team on the content editor.",
      },
    ],
    servicesTitle: "Web Development Services",
    services: [
      { icon: "🖥", title: "Next.js & React Development", text: "Fast, SEO-friendly websites and web apps." },
      { icon: "🛒", title: "Shopify & WooCommerce", text: "Online stores set up for UK payments, shipping and VAT." },
      { icon: "⚙", title: "Custom Web Apps & Portals", text: "Logins, dashboards, bookings and admin panels.", href: "/custom-software-development-company/", linkLabel: "Custom Software" },
      { icon: "🔗", title: "API & System Integration", text: "Xero, HubSpot, Stripe and other tools connected." },
      { icon: "📈", title: "SEO From Launch", text: "Technical SEO built in, and ongoing SEO if you want it.", href: "/seo-services-uk/", linkLabel: "SEO Services UK" },
      { icon: "🛡", title: "Care & Maintenance", text: "Updates, backups, monitoring and small changes every month." },
    ],
    caseStudiesTitle: "Web Projects for UK and European Clients",
    caseStudyIds: ["doughi", "quickdoctor-ie", "odoo-service", "mdt-control", "spicify-app", "horizone-invest"],
    pricingTitle: "Web Development Pricing",
    pricingNote: "All prices are fixed in GBP and confirmed in writing after a scoping call. You pay per milestone, not by the hour.",
    pricing: [
      ["Company Website", "2 – 4 Weeks", "Fixed price in GBP", "Custom design, up to 10 pages, CMS, forms, on-page SEO, cookie consent"],
      ["E-commerce Store", "3 – 6 Weeks", "Fixed price in GBP", "Shopify or WooCommerce, payments, shipping, VAT, product import"],
      ["Web App / Customer Portal", "6 – 12 Weeks", "Fixed price per milestone in GBP", "Accounts, roles, dashboards, integrations, admin panel, UK/EU hosting"],
      ["Care Plan", "Monthly", "Monthly fee in GBP", "Updates, security patches, backups, monitoring, small changes"],
    ],
    areasTitle: "Where We Build Websites in the UK",
    areasNote: "We work remotely with businesses anywhere in the UK and hold calls in UK business hours.",
    areas: ["London", "Manchester", "Birmingham", "Leeds", "Bristol", "Liverpool", "Nottingham", "Sheffield", "Reading", "Cambridge", "Oxford", "Glasgow", "Edinburgh", "Cardiff"],
    related: [
      { href: "/europe/", label: "Services Across Europe" },
      { href: "/web-design-company-london/", label: "Web Design London" },
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/app-development-company-uk/", label: "App Development UK" },
      { href: "/uk/", label: "Software Development UK" },
    ],
    faqs: [
      { question: "How much does a website cost in the UK with DEVSYNX?", answer: "We quote a fixed GBP price after a short scoping call. Because our developers are based in Pakistan, the same scope usually costs much less than a UK agency, and the price does not change unless you add features." },
      { question: "Which technology do you use?", answer: "Mostly Next.js and React for fast websites and web apps, Node.js for back ends, WordPress when you want an easy editor, and Shopify or WooCommerce for online stores. We recommend the simplest option that meets your goals." },
      { question: "Will moving to a new website hurt my Google rankings?", answer: "Not if the move is planned. We map every old URL to its new page with 301 redirects, keep titles and content that already rank, and check Search Console after launch." },
      { question: "Is the website UK GDPR compliant?", answer: "We set up cookie consent so tracking only runs after a visitor agrees, keep forms to the data you need, and host web apps with personal data in UK or EU regions." },
      { question: "Do I own the website?", answer: "Yes. The code, domain, hosting and all accounts are in your name, and the contract assigns the intellectual property to your company." },
      { question: "Where is your team based?", answer: "In Rawalpindi, Pakistan. We work remotely with UK clients by video call and Slack or email, with 4 to 5 hours of overlap with UK working hours." },
    ],
    ctaTitle: "Get a fixed quote for your UK website",
  },

  /* ---------------- App development UK ---------------- */
  {
    slug: "app-development-company-uk",
    path: "/app-development-company-uk/",
    group: "international",
    areaType: "Country",
    stats: STATS,
    pricingColumns: COLS,
    navLabel: "App Development UK",
    metaTitle: "App Development Company UK | iOS & Android Apps",
    metaDescription:
      "Mobile app development company for UK startups and SMEs: iOS and Android apps in Flutter or React Native, with backend, admin panel and store launch. Fixed GBP quote.",
    keywords: [
      "app development company uk", "mobile app development company uk", "app developers uk", "mobile app developers uk",
      "flutter app development uk", "hire app developers uk", "app development cost uk",
    ],
    serviceName: "Mobile App Development",
    placeLabel: "United Kingdom",
    areaServed: ["United Kingdom", "England", "Scotland", "Wales", "Northern Ireland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "App Development UK", path: "/app-development-company-uk/" },
    ],
    badge: "iOS and Android apps",
    h1Before: "App Development Company for",
    h1Highlight: "the UK",
    quickAnswer:
      "DEVSYNX designs and builds iOS and Android apps for UK startups and small businesses, using Flutter or React Native so one codebase runs on both platforms. Each project includes the backend, an admin panel and submission to the App Store and Google Play. Most apps we build cost between about £550 and £2,000 at a fixed price agreed in writing. Our team is based in Rawalpindi, Pakistan, and works with UK clients remotely with 4 to 5 hours of daily overlap.",
    whatsappText: "Hi DEVSYNX, I have an app idea for the UK market.",
    introTag: "Mobile Apps",
    introTitle: "From App Idea to the App Store",
    intro: [
      "Many of the founders who come to us have a clear idea and a limited budget. UK agencies often quote tens of thousands of pounds for a first version, which is hard to justify before the idea has paying users. We help them launch a focused first version, learn from real users and then build the next features with evidence behind them.",
      "We build cross-platform apps in Flutter or React Native, which means one team and one codebase for iPhone and Android. Behind the app sits a backend (usually Node.js or Firebase), a database, and a web admin panel where you manage users, content and orders without calling a developer.",
      "Our app work includes Spicify, a recipe and meal-planning app for users in the US and UK, and mobile-friendly platforms for European clients such as the QuickDoctor telehealth service in Ireland, where patients request repeat prescriptions from their phones in a few minutes.",
    ],
    highlights: {
      tag: "Types of Apps",
      title: "Apps We Build for UK Businesses",
      cards: [
        { icon: "🚀", title: "Startup MVPs", text: "A first version with the core features, ready to test with real users and show to investors." },
        { icon: "🛍️", title: "E-commerce & Ordering Apps", text: "Shopping, food ordering and subscription apps with Stripe, Apple Pay and Google Pay." },
        { icon: "📅", title: "Booking & Service Apps", text: "Appointments, field-service jobs, reminders and staff scheduling for service businesses." },
        { icon: "🏥", title: "Health & Wellbeing Apps", text: "Patient intake, consultations and tracking, with encryption and GDPR in mind." },
      ],
    },
    guideTitle: "How We Build Your App",
    guide: [
      {
        heading: "1. Discovery and feature list",
        content:
          "We talk through who the app is for and what they need to do in it. Together we cut the feature list down to what the first version must have, and write it up as a short specification with user stories. This becomes the basis for a fixed GBP quote and timeline.",
      },
      {
        heading: "2. Clickable design",
        content:
          "Our designers create the screens in Figma and link them into a clickable prototype you can try on your phone. You can show it to potential users or investors before a line of code is written, and we adjust the flow based on their feedback.",
      },
      {
        heading: "3. Build and weekly test versions",
        content:
          "Development runs in sprints. Each week you get a test build through TestFlight on iPhone and an internal test link on Android, so you see real progress and can report issues early. The backend and admin panel are built alongside the app.",
      },
      {
        heading: "4. Store submission and launch",
        content:
          "We prepare the store listings, screenshots and privacy details, and submit the app to the Apple App Store and Google Play under your own developer accounts. We handle reviewer questions and fix anything flagged, so you are not left alone with a rejection email.",
      },
      {
        heading: "5. After launch",
        content:
          "Once real users arrive, we watch crash reports and analytics, fix issues quickly and plan the next release with you. You can continue on a monthly support plan, or hire a dedicated developer who works only on your app.",
      },
      {
        heading: "What affects the cost of an app in the UK",
        content:
          "The biggest cost drivers are the number of screens, user roles (for example customers, staff and admins), payments, real-time features such as chat or live tracking, and integrations with other systems. A simple MVP with login, a few core screens and an admin panel sits at the lower end of our range; apps with payments, chat, maps and several user types sit higher. We always give the figure in writing before you commit.",
      },
    ],
    servicesTitle: "App Development Services",
    services: [
      { icon: "📱", title: "iOS & Android Apps", text: "One Flutter or React Native codebase for both platforms." },
      { icon: "🚀", title: "MVP Development", text: "A focused first version to test your idea quickly.", href: "/mvp-development-company/", linkLabel: "MVP Development" },
      { icon: "🎨", title: "App UI/UX Design", text: "Figma screens and a clickable prototype before development." },
      { icon: "☁", title: "Backend & Admin Panel", text: "APIs, database, cloud hosting in UK or EU regions, and a web admin." },
      { icon: "🤖", title: "AI Features", text: "Chat assistants, recommendations and automation inside your app.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
      { icon: "🚀", title: "Dedicated App Developers", text: "A full-time developer at a flat monthly GBP rate.", href: "/hire-dedicated-developers/", linkLabel: "Hire Developers" },
    ],
    caseStudiesTitle: "App and Platform Projects",
    caseStudyIds: ["spicify-app", "quickdoctor-ie", "doughi", "mdt-control", "horizone-invest", "odoo-service"],
    pricingTitle: "UK App Development Pricing",
    pricingNote: "Fixed prices in GBP, agreed in writing before work starts. Most apps we build fall between about £550 and £2,000, depending on screens and features.",
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in GBP, from about £550", "Core features, login, backend, admin panel, store submission"],
      ["Medium App", "8 – 12 Weeks", "Fixed price in GBP, about £900 – £1,450", "Payments, notifications, chat or maps, analytics"],
      ["Larger App / Platform", "12+ Weeks", "Fixed price per milestone in GBP", "Several user roles, integrations, web dashboard, custom features"],
      ["Support & Updates", "Monthly", "Monthly fee in GBP", "OS updates, bug fixes, monitoring, small new features"],
    ],
    areasTitle: "Where We Build Apps in the UK",
    areasNote: "Remote app development for startups and businesses across the UK.",
    areas: ["London", "Manchester", "Birmingham", "Leeds", "Bristol", "Liverpool", "Brighton", "Cambridge", "Oxford", "Newcastle", "Glasgow", "Edinburgh", "Cardiff", "Belfast"],
    related: [
      { href: "/europe/", label: "Services Across Europe" },
      { href: "/app-development-company-london/", label: "App Development London" },
      { href: "/web-development-company-uk/", label: "Web Development UK" },
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/tools/app-development-cost-calculator/", label: "App Cost Calculator" },
    ],
    faqs: [
      { question: "How much does it cost to build an app in the UK with DEVSYNX?", answer: "Most apps we build cost between about £550 and £2,000. A simple MVP starts from about £550 and a medium app with payments and notifications is about £900 to £1,450. You get a written fixed price after a free scoping call." },
      { question: "How long does it take to build an app?", answer: "A focused MVP usually takes 4 to 8 weeks, and a medium app 8 to 12 weeks, including design, testing and store submission." },
      { question: "Do you build native or cross-platform apps?", answer: "We mostly use Flutter or React Native, so one codebase serves iPhone and Android. That keeps cost and maintenance down. We build native Swift or Kotlin when an app needs it." },
      { question: "Who owns the app and the code?", answer: "You do. The app is published under your own Apple and Google developer accounts, the code sits in your repository, and the contract assigns all IP to you." },
      { question: "Can you sign an NDA?", answer: "Yes. We sign an NDA before you share the details of your idea." },
      { question: "Where is your team based?", answer: "In Rawalpindi, Pakistan. We work remotely with UK clients, 4 to 5 hours ahead of UK time, with calls in UK business hours." },
    ],
    ctaTitle: "Get a fixed quote for your app",
  },
];
