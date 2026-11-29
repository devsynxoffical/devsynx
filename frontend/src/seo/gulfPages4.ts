/**
 * Gulf pages, batch 4 (owner request 29 Nov 2026: pages for Saudi Arabia, Jeddah and Bahrain).
 * Demand evidence: GSC already shows impressions for "software development company in saudi arabia" (#15.8),
 * "software development companies in saudi arabia" (1 click), "next js development in dammam", and a few
 * Bahrain impressions. Keyword-tool volumes for KSA/Bahrain were not available (no OpenSEO credits;
 * English KSA data unsupported), so these pages were built on the owner's explicit request.
 * No Saudi or Bahraini clients yet: case studies are real UAE and Qatar projects, and every page states
 * that DEVSYNX is a remote team in Pakistan.
 */
import type { LocalPage } from "./localPages";

const STATS = [
  { value: "AR + EN", label: "Arabic & English Built In" },
  { value: "2 hrs", label: "Time Difference" },
  { value: "100%", label: "Code & Account Ownership" },
  { value: "48 hrs", label: "Proposal Turnaround" },
];
const COLS: [string, string, string, string] = ["Engagement", "Timeline", "How It's Priced", "What's Included"];
const base = { group: "international" as const, areaType: "City" as const, stats: STATS, pricingColumns: COLS };
const GULF_CASES = ["rbo-accounting", "smart-links-cabling", "alpha-ahead-real-estate", "ygi-holiday-homes", "top-performance", "fix-it-bilal"];

export const gulfPages4: LocalPage[] = [
  /* ---------------- Saudi Arabia (country page) ---------------- */
  {
    ...base,
    areaType: "Country" as const,
    slug: "software-development-company-saudi-arabia",
    path: "/software-development-company-saudi-arabia/",
    navLabel: "Saudi Arabia",
    metaTitle: "Software Development Company in Saudi Arabia",
    metaDescription:
      "Software development company for Saudi Arabia: Arabic and English web apps, mobile apps, Salla and Zid stores, ZATCA-ready invoicing and AI automation. Fixed SAR or USD prices.",
    keywords: [
      "software development company in saudi arabia",
      "software development companies in saudi arabia",
      "software company saudi arabia",
      "app development company saudi arabia",
      "web development company saudi arabia",
      "software development services in saudi arabia",
      "it company ksa",
    ],
    serviceName: "Software, App & Web Development",
    placeLabel: "Saudi Arabia",
    areaServed: ["Saudi Arabia", "Riyadh", "Jeddah", "Dammam", "Al Khobar"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations/" },
      { name: "Saudi Arabia", path: "/software-development-company-saudi-arabia/" },
    ],
    badge: "Arabic-first software for Saudi businesses",
    h1Before: "Software Development Company in",
    h1Highlight: "Saudi Arabia",
    quickAnswer:
      "DEVSYNX builds custom software, mobile apps, websites and online stores for businesses across Saudi Arabia, in Arabic and English. We work remotely from Pakistan, two hours ahead of Riyadh, with fixed prices in SAR or USD, weekly demos and full ownership of your code. Projects include customer portals, internal tools, e-commerce on Salla, Zid or Shopify, invoicing that works with ZATCA requirements, and AI assistants for WhatsApp.",
    whatsappText: "Hi DEVSYNX, I am in Saudi Arabia and need software or an app built.",
    introTag: "Saudi Arabia",
    introTitle: "Software for a Market Going Digital Fast",
    intro: [
      "Saudi businesses are moving their sales, operations and customer service online at speed. Customers expect to order, pay and get support from their phone, in Arabic, and companies need systems that keep up: e-commerce that handles Mada and buy-now-pay-later, invoicing that meets ZATCA rules, and internal tools that replace email chains and spreadsheets.",
      "DEVSYNX is a software house based in Pakistan. We do not have a Saudi office; we work remotely with Gulf clients and have delivered websites and systems for businesses in the UAE and Qatar, including an accounting firm, an IT infrastructure company, a real-estate brokerage and an automotive performance workshop.",
      "Pakistan is two hours ahead of Saudi Arabia, so most of your working day overlaps ours. You get calls in Saudi working hours, WhatsApp for quick questions and a live demo every week.",
    ],
    highlights: {
      tag: "What Saudi Companies Ask For",
      title: "Software We Build for Saudi Businesses",
      cards: [
        { icon: "🛒", title: "E-commerce", text: "Stores on Salla, Zid, Shopify or custom Next.js with Mada, Apple Pay, Tabby and Tamara." },
        { icon: "🧾", title: "Invoicing & ERP", text: "Quotation, order and invoicing systems that connect to ZATCA-compliant accounting or ERP." },
        { icon: "📱", title: "Mobile Apps", text: "iOS and Android apps in Arabic and English for bookings, delivery, loyalty and field teams." },
        { icon: "🤖", title: "AI & WhatsApp", text: "Arabic and English assistants that answer customers and qualify leads on WhatsApp." },
      ],
    },
    guideTitle: "Building Software for the Saudi Market: What to Plan For",
    guide: [
      { heading: "Arabic first, not translated later", content: "Most Saudi customers use apps and websites in Arabic. That means right-to-left layouts designed from the start, Arabic fonts that read well on phones, Arabic page titles and descriptions for search, and support for Hijri dates where your users expect them. Adding Arabic after an English-only design usually costs more and looks worse." },
      { heading: "Payments Saudi customers expect", content: "Mada debit cards are the most common way to pay online, alongside Visa, Mastercard, Apple Pay, STC Pay and buy-now-pay-later through Tabby and Tamara. We connect these through gateways such as HyperPay, Moyasar, PayTabs or Tap, and handle cash on delivery confirmation where it is still needed." },
      { heading: "ZATCA e-invoicing", content: "Businesses that issue invoices in Saudi Arabia must follow ZATCA's e-invoicing (FATOORA) rules. If your new system issues invoices, we either connect it to your ZATCA-compliant accounting or ERP system or integrate an approved e-invoicing provider, so invoices carry the required fields and QR code." },
      { heading: "Data protection and hosting", content: "Saudi Arabia's Personal Data Protection Law (PDPL) sets rules for collecting and storing personal data. We collect only what a system needs, encrypt data, control access by role and can host in a Saudi cloud region when data must stay in the Kingdom." },
      { heading: "Salla, Zid or a custom store?", content: "Salla and Zid are Saudi e-commerce platforms with local payments and shipping built in, and suit most small and medium stores. Shopify suits brands selling across the Gulf and beyond. A custom Next.js store makes sense for large catalogues, B2B ordering, marketplaces or unusual pricing. We recommend one after looking at your products and plans." },
      { heading: "Pricing and ownership", content: "You receive a written fixed price in SAR or USD for each milestone before work starts. The domain, hosting accounts and source code are registered in your company's name, and every project ends with documentation and a handover." },
    ],
    servicesTitle: "Our Services in Saudi Arabia",
    services: [
      { icon: "💻", title: "Custom Software", text: "Portals, internal tools, CRMs and dashboards in Arabic and English.", href: "/software-development-company-riyadh/", linkLabel: "Software Development Riyadh" },
      { icon: "📱", title: "Mobile Apps", text: "Cross-platform iOS and Android apps with Saudi payments.", href: "/services/mobile-app-development/", linkLabel: "Mobile App Development" },
      { icon: "🛒", title: "E-commerce", text: "Salla, Zid, Shopify and custom stores.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce Development" },
      { icon: "🌐", title: "Websites", text: "Fast bilingual company websites built for Google.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
      { icon: "🤖", title: "AI Automation", text: "WhatsApp assistants, AI voice agents and workflow automation.", href: "/services/ai-automation/", linkLabel: "AI Automation" },
      { icon: "📈", title: "Arabic SEO", text: "Search optimisation in Arabic and English for Saudi searches.", href: "/services/seo-services/", linkLabel: "SEO Services" },
    ],
    caseStudiesTitle: "Our Work for Gulf Businesses",
    caseStudyIds: GULF_CASES,
    pricingTitle: "Ways to Work With Us in Saudi Arabia",
    pricingNote: "Fixed quotes in SAR or USD after a short call. Payment gateway and cloud fees are paid from your own accounts.",
    pricing: [
      ["Company Website", "2 – 4 Weeks", "Fixed price (SAR / USD)", "Arabic and English pages, mobile-first build, SEO setup, WhatsApp contact"],
      ["Online Store", "3 – 6 Weeks", "Fixed price (SAR / USD)", "Salla, Zid, Shopify or custom with Saudi payments and shipping"],
      ["Web App or MVP", "4 – 10 Weeks", "From about USD 535 – 1,800", "Portals, internal tools or SaaS with admin panel and API"],
      ["Mobile App", "6 – 12 Weeks", "From about USD 700 – 2,500", "iOS and Android app with backend, payments and notifications"],
      ["Dedicated Team", "Monthly", "Monthly rate", "Developers, designer and QA working on your product"],
    ],
    areasTitle: "Cities We Serve in Saudi Arabia",
    areasNote: "Remote delivery across the Kingdom with daily overlap with Saudi working hours (Pakistan is two hours ahead).",
    areas: ["Riyadh", "Jeddah", "Dammam", "Al Khobar", "Dhahran", "Makkah", "Madinah", "Taif", "Abha", "Tabuk", "Buraidah", "Jubail"],
    related: [
      { href: "/software-development-company-riyadh/", label: "Software Development Riyadh" },
      { href: "/software-development-company-jeddah/", label: "Software Development Jeddah" },
      { href: "/software-development-company-bahrain/", label: "Software Development Bahrain" },
      { href: "/software-development-company-dubai/", label: "Software Development Dubai" },
    ],
    faqs: [
      { question: "Do you have an office in Saudi Arabia?", answer: "No. DEVSYNX is a software house based in Pakistan. We work with Saudi clients remotely, with daily overlap with Saudi working hours, video calls, WhatsApp and weekly demos." },
      { question: "How much does software development cost in Saudi Arabia with DEVSYNX?", answer: "A web application or MVP typically costs about USD 535 to 1,800 and a mobile app about USD 700 to 2,500, depending on features. Websites and stores cost less. You receive a written fixed price in SAR or USD after a free call." },
      { question: "Can you build Arabic apps and websites?", answer: "Yes. Every Saudi project is designed for Arabic and English from the start, with right-to-left layouts, Arabic fonts and separate SEO for each language." },
      { question: "Can your systems work with ZATCA e-invoicing?", answer: "Yes. We connect invoicing features to your ZATCA-compliant accounting or ERP system or to an approved e-invoicing provider so invoices meet FATOORA requirements." },
      { question: "Which payment methods can you integrate?", answer: "Mada, Visa, Mastercard, Apple Pay, STC Pay, Tabby and Tamara, through gateways such as HyperPay, Moyasar, PayTabs or Tap." },
      { question: "Do you work with companies outside Riyadh?", answer: "Yes. We work with businesses in Jeddah, Dammam, Al Khobar, Makkah, Madinah and other cities, all remotely." },
    ],
    ctaTitle: "Get a Fixed Quote for Your Saudi Project",
  },

  /* ---------------- Jeddah ---------------- */
  {
    ...base,
    slug: "software-development-company-jeddah",
    path: "/software-development-company-jeddah/",
    navLabel: "Software Development Jeddah",
    metaTitle: "Software Development Company in Jeddah",
    metaDescription:
      "Software and app development for Jeddah businesses: e-commerce, booking and travel platforms, logistics tools and bilingual websites. Remote team, fixed SAR or USD pricing.",
    keywords: [
      "software development company jeddah",
      "software company in jeddah",
      "app development company jeddah",
      "web development company jeddah",
      "it company jeddah",
      "software house jeddah",
    ],
    serviceName: "Software & App Development",
    placeLabel: "Jeddah",
    areaServed: ["Jeddah", "Makkah", "Madinah", "Taif", "Saudi Arabia"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Saudi Arabia", path: "/software-development-company-saudi-arabia/" },
      { name: "Software Development Jeddah", path: "/software-development-company-jeddah/" },
    ],
    badge: "Apps and systems for Jeddah's traders, retailers and travel firms",
    h1Before: "Software Development Company in",
    h1Highlight: "Jeddah",
    quickAnswer:
      "DEVSYNX builds software, mobile apps, online stores and websites for businesses in Jeddah and the Makkah region, in Arabic and English. Common projects are e-commerce stores, booking systems for travel and hospitality companies, order and delivery tools for traders and distributors, and customer portals. We are a remote team in Pakistan, two hours ahead of Jeddah, with fixed prices in SAR or USD.",
    whatsappText: "Hi DEVSYNX, I am in Jeddah and need software or an app.",
    introTag: "Jeddah",
    introTitle: "Software for the Red Sea's Trading City",
    intro: [
      "Jeddah has always been a city of trade. Its Red Sea port handles a large share of the Kingdom's imports, its markets serve retailers across the Hejaz, and it is the main gateway for pilgrims travelling to Makkah and Madinah. That mix creates very practical software needs: stock and order systems for importers and distributors, online stores for retail and fashion brands, and booking and customer-service tools for travel, hotel and transport companies.",
      "We do not have a Jeddah office. DEVSYNX works remotely from Pakistan with clients across the Gulf, and has built websites and systems for businesses in the UAE and Qatar. Every project runs on a written fixed price, weekly demos and full ownership of the code.",
    ],
    highlights: {
      tag: "Jeddah Projects",
      title: "What Jeddah Businesses Ask Us to Build",
      cards: [
        { icon: "🚢", title: "Import, Trading & Distribution", text: "Order, stock, delivery and customer account systems for importers and wholesalers." },
        { icon: "🕋", title: "Travel & Hospitality", text: "Booking, package and customer-service tools for Umrah travel agencies, hotels and transport companies." },
        { icon: "🛍️", title: "Retail & Fashion", text: "Online stores on Salla, Zid or Shopify with Mada, Tabby and Tamara." },
        { icon: "🍽️", title: "Restaurants & Cafés", text: "Ordering, loyalty and delivery integration for Jeddah's food scene." },
      ],
    },
    guideTitle: "Planning a Software Project in Jeddah",
    guide: [
      { heading: "Order and stock systems for traders", content: "Many Jeddah importers and distributors manage orders on WhatsApp and stock in spreadsheets. A web system that holds products, prices per customer, stock by warehouse, delivery notes and customer balances removes most of the daily back-and-forth, and gives sales reps a mobile view of stock and orders." },
      { heading: "Booking platforms for travel companies", content: "Travel and transport companies serving Umrah visitors need packages, availability, passenger details, payments and confirmations in several languages. We build booking and back-office systems that keep these in one place, send confirmations by WhatsApp and email, and give staff a clear view of upcoming trips. Visa and permit processes still go through the official government channels." },
      { heading: "Selling online across the Kingdom", content: "Jeddah brands often sell to customers across Saudi Arabia and the Gulf. A store with Arabic and English, Saudi payment methods, shipping through local couriers and clear return policies converts better than a marketplace listing alone, and gives you your own customer data." },
      { heading: "Rules to plan for", content: "If the system issues invoices, it must work with ZATCA e-invoicing requirements, usually by connecting to compliant accounting software. Personal data should follow the Saudi PDPL, and we can host in a Saudi cloud region when needed." },
      { heading: "How we work with Jeddah clients", content: "Pakistan is two hours ahead of Jeddah, so most of your working day overlaps ours. You get video calls, WhatsApp updates, a live preview link and a demo every week, with fixed prices per milestone." },
    ],
    servicesTitle: "Our Services in Jeddah",
    services: [
      { icon: "💻", title: "Custom Software", text: "Order, stock, booking and customer systems.", href: "/custom-software-development-company/", linkLabel: "Custom Software" },
      { icon: "📱", title: "Mobile Apps", text: "iOS and Android apps for customers and field teams.", href: "/services/mobile-app-development/", linkLabel: "Mobile Apps" },
      { icon: "🛒", title: "E-commerce", text: "Salla, Zid, Shopify and custom stores with Saudi payments.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce" },
      { icon: "🌐", title: "Websites", text: "Bilingual company websites built to rank on Google.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
      { icon: "🤖", title: "WhatsApp & AI", text: "Assistants that answer bookings and orders in Arabic and English.", href: "/ai-chatbot-development-company/", linkLabel: "AI Chatbots" },
      { icon: "🇸🇦", title: "Across Saudi Arabia", text: "The same service for Riyadh, Dammam and other cities.", href: "/software-development-company-saudi-arabia/", linkLabel: "Saudi Arabia" },
    ],
    caseStudiesTitle: "Our Work for Gulf Businesses",
    caseStudyIds: GULF_CASES,
    pricingTitle: "Ways to Work With Us in Jeddah",
    pricingNote: "Fixed quotes in SAR or USD after a short call.",
    pricing: [
      ["Company Website", "2 – 4 Weeks", "Fixed price (SAR / USD)", "Arabic and English pages, SEO setup, WhatsApp contact"],
      ["Online Store", "3 – 6 Weeks", "Fixed price (SAR / USD)", "Salla, Zid, Shopify or custom with Saudi payments"],
      ["Order or Booking System", "4 – 10 Weeks", "From about USD 535 – 1,800", "Web system with admin panel, roles and WhatsApp notifications"],
      ["Mobile App", "6 – 12 Weeks", "From about USD 700 – 2,500", "iOS and Android app with backend and payments"],
    ],
    areasTitle: "Areas We Serve in Jeddah",
    areasNote: "Remote delivery for Jeddah and the Makkah region, with daily overlap with Saudi working hours.",
    areas: ["Al Rawdah", "Al Andalus", "Al Hamra", "Al Salamah", "Al Zahra", "Al Khalidiyah", "Al Naeem", "Obhur", "Al Balad", "Al Shati", "Makkah", "Taif"],
    related: [
      { href: "/software-development-company-saudi-arabia/", label: "Software Development Saudi Arabia" },
      { href: "/software-development-company-riyadh/", label: "Software Development Riyadh" },
      { href: "/software-development-company-bahrain/", label: "Software Development Bahrain" },
      { href: "/tools/app-development-cost-calculator/", label: "App Cost Calculator" },
    ],
    faqs: [
      { question: "Are you a software company located in Jeddah?", answer: "No. We are a remote software house based in Pakistan, serving Jeddah businesses with video calls, WhatsApp and weekly demos during Saudi working hours." },
      { question: "Can you build a booking system for a travel company?", answer: "Yes. We build package, availability, passenger and payment management with WhatsApp and email confirmations. Visa and permit applications still go through the official government channels." },
      { question: "Do you build stores on Salla and Zid?", answer: "Yes. We set up and customise Salla and Zid stores, and build Shopify or custom stores when a business needs more flexibility." },
      { question: "How much does an app cost for a Jeddah business?", answer: "A mobile app typically costs about USD 700 to 2,500 and a web system about USD 535 to 1,800, depending on features. You get a written fixed price after a free call." },
    ],
    ctaTitle: "Get a Fixed Quote for Your Jeddah Project",
  },

  /* ---------------- Bahrain ---------------- */
  {
    ...base,
    areaType: "Country" as const,
    slug: "software-development-company-bahrain",
    path: "/software-development-company-bahrain/",
    navLabel: "Bahrain",
    metaTitle: "Software Development Company in Bahrain",
    metaDescription:
      "Software development for Bahrain: fintech and banking tools, web apps, mobile apps and bilingual websites for Manama businesses. Remote team, fixed BHD or USD pricing.",
    keywords: [
      "software development company bahrain",
      "software company in bahrain",
      "app development company bahrain",
      "web development company bahrain",
      "it company bahrain",
      "software development manama",
    ],
    serviceName: "Software & App Development",
    placeLabel: "Bahrain",
    areaServed: ["Bahrain", "Manama", "Muharraq", "Riffa", "Saudi Arabia"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations/" },
      { name: "Bahrain", path: "/software-development-company-bahrain/" },
    ],
    badge: "Software for Bahrain's fintech, services and SME sectors",
    h1Before: "Software Development Company in",
    h1Highlight: "Bahrain",
    quickAnswer:
      "DEVSYNX builds web applications, mobile apps, websites and AI automation for companies in Bahrain, in Arabic and English. We work with fintech startups, financial and professional service firms, retailers and SMEs in Manama and across the Kingdom, remotely from Pakistan, two hours ahead, with fixed prices in BHD or USD.",
    whatsappText: "Hi DEVSYNX, I am in Bahrain and need software or an app.",
    introTag: "Bahrain",
    introTitle: "A Small Market With Big Digital Ambitions",
    intro: [
      "Bahrain punches above its size in financial services and technology. Its central bank runs a regulatory sandbox for fintech, Manama hosts regional offices for banks and insurers, and many Bahraini companies also serve customers across the King Fahd Causeway in Saudi Arabia. That creates demand for secure customer portals, onboarding and payment tools, and websites that work for both markets.",
      "DEVSYNX does not have a Bahrain office. We are a software house based in Pakistan, working remotely with Gulf clients, and have built websites and systems for businesses in the UAE and Qatar. Projects run on written fixed prices, weekly demos and full code ownership.",
    ],
    highlights: {
      tag: "Bahrain Projects",
      title: "What Bahrain Companies Ask Us to Build",
      cards: [
        { icon: "🏦", title: "Fintech & Financial Services", text: "Customer onboarding, portals, dashboards and payment flows with strong security." },
        { icon: "🏢", title: "Professional Services", text: "Client portals, document workflows and CRMs for law, accounting and consulting firms." },
        { icon: "🛍️", title: "Retail & E-commerce", text: "Online stores with BenefitPay, cards and Apple Pay, selling in Bahrain and Saudi Arabia." },
        { icon: "🤖", title: "Customer Service Automation", text: "Arabic and English WhatsApp and web assistants for common questions." },
      ],
    },
    guideTitle: "Building Software for Bahrain: What to Plan For",
    guide: [
      { heading: "Fintech and the regulatory sandbox", content: "Bahrain's central bank offers a regulatory sandbox where fintech companies can test products with real customers under supervision. Startups in or heading for the sandbox need a working product fast: onboarding with identity checks, secure accounts, transaction history and admin tools for compliance teams. We build these with audit logging, role-based access and encryption from the first release, and work alongside your compliance advisers." },
      { heading: "Data protection in Bahrain", content: "Bahrain's Personal Data Protection Law applies to most systems that store customer information. We collect only what is needed, encrypt data in transit and at rest, control who can see what and document how data is handled, so you can answer questions from customers, partners and regulators." },
      { heading: "Serving Bahrain and Saudi Arabia together", content: "Many Bahraini businesses sell to customers in the Eastern Province of Saudi Arabia. A single platform with Arabic and English, prices in BHD and SAR, and payment methods for both markets, such as BenefitPay, Mada and cards, lets you serve both without running two separate systems." },
      { heading: "Payments Bahraini customers use", content: "Cards, Apple Pay and BenefitPay are the most common ways to pay online in Bahrain. We integrate them through local and regional gateways, with clear receipts and VAT shown correctly." },
      { heading: "Pricing and ownership", content: "You receive a fixed price in BHD or USD per milestone before work starts, a live preview link throughout, and full ownership of the domain, cloud accounts and source code at the end." },
    ],
    servicesTitle: "Our Services in Bahrain",
    services: [
      { icon: "🏦", title: "Fintech Development", text: "Onboarding, portals and payment flows for financial companies.", href: "/fintech-software-development/", linkLabel: "Fintech Software" },
      { icon: "💻", title: "Custom Software", text: "Portals, CRMs and internal tools for Bahraini firms.", href: "/custom-software-development-company/", linkLabel: "Custom Software" },
      { icon: "📱", title: "Mobile Apps", text: "iOS and Android apps in Arabic and English.", href: "/services/mobile-app-development/", linkLabel: "Mobile Apps" },
      { icon: "🌐", title: "Websites", text: "Fast bilingual websites that rank on Google.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
      { icon: "🔒", title: "Security Testing", text: "Web and app security testing with fix guidance.", href: "/services/cybersecurity-auditing/", linkLabel: "Security Testing" },
      { icon: "🇸🇦", title: "Saudi Arabia", text: "Serving customers across the Causeway too.", href: "/software-development-company-saudi-arabia/", linkLabel: "Saudi Arabia" },
    ],
    caseStudiesTitle: "Our Work for Gulf Businesses",
    caseStudyIds: GULF_CASES,
    pricingTitle: "Ways to Work With Us in Bahrain",
    pricingNote: "Fixed quotes in BHD or USD after a short call.",
    pricing: [
      ["Company Website", "2 – 4 Weeks", "Fixed price (BHD / USD)", "Arabic and English pages, SEO setup, contact and WhatsApp"],
      ["Web App or MVP", "4 – 10 Weeks", "From about USD 535 – 1,800", "Portals, onboarding or internal tools with admin panel"],
      ["Mobile App", "6 – 12 Weeks", "From about USD 700 – 2,500", "iOS and Android app with backend, payments and notifications"],
      ["Dedicated Team", "Monthly", "Monthly rate", "Developers, designer and QA working on your product"],
    ],
    areasTitle: "Areas We Serve in Bahrain",
    areasNote: "Remote delivery across Bahrain with daily overlap with Bahrain working hours (Pakistan is two hours ahead).",
    areas: ["Manama", "Seef", "Bahrain Bay", "Diplomatic Area", "Juffair", "Muharraq", "Riffa", "Isa Town", "Hamad Town", "Sitra", "Saar", "Eastern Province (KSA)"],
    related: [
      { href: "/software-development-company-saudi-arabia/", label: "Software Development Saudi Arabia" },
      { href: "/software-development-company-dubai/", label: "Software Development Dubai" },
      { href: "/software-development-company-doha/", label: "Software Development Qatar" },
      { href: "/fintech-software-development/", label: "Fintech Software Development" },
    ],
    faqs: [
      { question: "Do you have an office in Bahrain?", answer: "No. DEVSYNX is a software house based in Pakistan, working with Bahraini clients remotely with daily overlap with Bahrain working hours, video calls, WhatsApp and weekly demos." },
      { question: "Can you build software for a fintech company in the sandbox?", answer: "Yes. We build onboarding, account, transaction and admin features with audit logging, role-based access and encryption, and work alongside your compliance advisers on regulatory requirements." },
      { question: "How much does an app cost in Bahrain?", answer: "A mobile app typically costs about USD 700 to 2,500 and a web application about USD 535 to 1,800, depending on features. You receive a written fixed price after a free call." },
      { question: "Can you integrate BenefitPay?", answer: "Yes. We integrate BenefitPay, cards and Apple Pay through local and regional payment gateways." },
    ],
    ctaTitle: "Get a Fixed Quote for Your Bahrain Project",
  },
];
