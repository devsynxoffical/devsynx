/**
 * UK city and Ireland web and app development pages (owner request 23 Dec 2026: "do more work on seo").
 * Verified demand (seo-research/keyword-volumes-2026-12-23-ireland-uk-cities-nl-de.csv):
 * web development manchester 880 (KD15), web design edinburgh 720 (KD16), web development dublin 320 (KD29),
 * web design company dublin 320 (KD39), app development ireland 110 (KD13), mobile app development ireland 110,
 * app developers ireland 90. Each page takes a different angle so they are not near-duplicates of the UK pages.
 * DEVSYNX has no UK or Irish office; every page says the team works remotely from Rawalpindi, Pakistan.
 */
import type { LocalPage } from "./localPages";

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "4–5 hrs", label: "Ahead of UK & Irish Time" },
  { value: "100%", label: "Code & Accounts Yours" },
  { value: "48 hrs", label: "Fixed-Price Proposal" },
];
const COLS: [string, string, string, string] = ["Project", "Typical Timeline", "How It's Priced", "What's Included"];
const base = { group: "international" as const, areaType: "City" as const, stats: STATS, pricingColumns: COLS };

export const ukIrelandWebPages: LocalPage[] = [
  /* ---------------- Web development Manchester ---------------- */
  {
    ...base,
    slug: "web-development-manchester",
    path: "/web-development-manchester/",
    navLabel: "Web Development Manchester",
    metaTitle: "Web Development Manchester | Stores & Web Apps",
    metaDescription:
      "Web development for Manchester businesses: Shopify and WooCommerce stores, Next.js websites and custom web apps with integrations. Fixed GBP quotes, you own the code.",
    keywords: ["web development manchester", "web developers manchester", "web development company manchester", "website development manchester", "shopify developer manchester", "web app development manchester"],
    serviceName: "Web Development",
    placeLabel: "Manchester",
    areaServed: ["Manchester", "Salford", "Trafford", "Stockport", "Greater Manchester"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "Web Development UK", path: "/web-development-company-uk/" },
      { name: "Web Development Manchester", path: "/web-development-manchester/" },
    ],
    badge: "Web development for Manchester",
    h1Before: "Web Development for",
    h1Highlight: "Manchester",
    h1After: "Businesses",
    quickAnswer:
      "DEVSYNX builds online stores, business websites and custom web applications for Manchester companies. We work in Shopify, WooCommerce, Next.js, React and Node.js, connect your site to the systems you already use such as stock, accounting, CRM and delivery, and quote a fixed price in GBP before work starts. Our developers are in Rawalpindi, Pakistan, 4 to 5 hours ahead of Manchester, and you own the code, hosting and domain.",
    whatsappText: "Hi DEVSYNX, I need web development for my Manchester business.",
    introTag: "Manchester",
    introTitle: "Websites That Have to Work With Everything Else",
    intro: [
      "Manchester has a large base of online retailers, wholesalers, agencies and growing service firms. By the time most of them talk to a web developer, the website is no longer a stand-alone brochure. It has to pull stock from a warehouse system, push orders to a courier, send invoices to Xero or QuickBooks, add leads to a CRM and show the right prices to trade and retail customers.",
      "That is where many projects go wrong. A good-looking site that cannot talk to the rest of the business creates manual work: staff copying orders between screens, updating stock by hand and fixing mistakes. The build looks finished, but the business does not run any better.",
      "We plan the integrations first and the design second. Before we quote, we list every system the site needs to connect to, how data should move between them, and what should happen when something fails. Then we choose the platform: Shopify or WooCommerce for most stores, Next.js with a headless CMS for content-heavy sites, and a custom Node.js and PostgreSQL build when the business logic is too specific for a plug-in.",
    ],
    highlights: {
      tag: "What We Build",
      title: "Web Projects for Manchester Businesses",
      cards: [
        { icon: "🛍", title: "Shopify & WooCommerce Stores", text: "Stores with trade and retail pricing, bundles, subscriptions, Klarna or PayPal, and courier labels from the order screen." },
        { icon: "🔗", title: "Integrations", text: "Stock, accounting, CRM, email and delivery systems connected through their APIs, with error alerts when a sync fails." },
        { icon: "💻", title: "Custom Web Apps", text: "Customer portals, booking systems, quote builders and internal dashboards in Next.js and Node.js." },
        { icon: "⚡", title: "Fast, Search-Ready Sites", text: "Core Web Vitals, structured data, redirects and analytics set up before launch, not after." },
      ],
    },
    guideTitle: "How We Run Web Projects for Manchester Companies",
    guide: [
      {
        heading: "Start with a map of your systems",
        content:
          "We begin every project with a short workshop, by video call, to list the tools your team uses and where data is typed in twice. A typical Manchester store might use Shopify, a warehouse or stock system, Xero, Klaviyo and a courier account. We draw how orders, stock and customers should flow between them and agree which system is the source of truth for each. That map becomes part of the fixed-price proposal, so nothing important is discovered halfway through the build.",
      },
      {
        heading: "Pick the platform that fits, not the one we prefer",
        content:
          "Shopify suits most retail stores: it is reliable, secure and easy for staff to run. WooCommerce suits businesses already on WordPress or needing unusual product rules. Next.js with a headless CMS suits content-heavy sites where speed and SEO matter most. A custom web app is only worth it when no platform does the job. We explain the trade-offs in plain English, including monthly running costs, before you decide.",
      },
      {
        heading: "Replatforming without losing Google rankings",
        content:
          "Many of our Manchester enquiries are about moving from an old platform to a new one. The risk is losing rankings and traffic built up over years. We crawl the old site, map every URL that has traffic or links to its new address, keep titles and content that rank, set up 301 redirects and check Search Console daily for the first weeks after launch.",
      },
      {
        heading: "Built for staff to run day to day",
        content:
          "A site is only useful if your team can update it. We set up roles and permissions, write a short guide for the tasks staff do every week, such as adding products, changing prices and publishing offers, and record a walkthrough. Support after launch is available as a small monthly plan or on request.",
      },
      {
        heading: "Working with a remote team",
        content:
          "Our developers are in Rawalpindi, Pakistan, 4 to 5 hours ahead of Manchester. We hold calls in UK hours, share a staging site you can check at any time, and work through a shared task board so you can see progress every day. You own the repository, hosting and domain from day one.",
      },
    ],
    servicesTitle: "Web Development Services for Manchester",
    services: [
      { icon: "🛍", title: "E-commerce Development", text: "Shopify, WooCommerce and headless stores." },
      { icon: "🏢", title: "Business Websites", text: "Next.js and WordPress sites built for enquiries." },
      { icon: "💻", title: "Web Applications", text: "Portals, dashboards and booking systems." },
      { icon: "🔗", title: "API Integrations", text: "Stock, accounting, CRM and courier connections." },
      { icon: "🔍", title: "SEO for Manchester", text: "Rankings after launch.", href: "/seo-agency-manchester/", linkLabel: "SEO Agency Manchester" },
      { icon: "🤖", title: "AI Automation", text: "Automate order and customer tasks.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
    ],
    caseStudiesTitle: "E-commerce and Web Platform Work",
    caseStudyIds: ["doughi", "productboxeswholesale", "quickdoctor-ie", "horizone-invest", "contractor-leads", "rankmora"],
    pricingTitle: "Web Development Projects for Manchester Businesses",
    pricingNote: "Fixed prices in GBP, quoted in writing within 48 hours of a scoping call. Payment in stages against agreed milestones.",
    pricing: [
      ["Business Website", "3 – 6 weeks", "Fixed price in GBP", "Design, build, CMS, forms, analytics, on-page SEO and training"],
      ["Online Store", "5 – 10 weeks", "Fixed price in GBP", "Store set-up or rebuild, payments, delivery, integrations, migration and redirects"],
      ["Custom Web App", "8 – 16 weeks", "Fixed price per phase", "Discovery, design, build, testing, deployment and support plan"],
    ],
    areasTitle: "Areas Across Greater Manchester",
    areasNote: "Remote web development for businesses anywhere in Greater Manchester and the North West.",
    areas: ["Manchester City Centre", "Northern Quarter", "Spinningfields", "Ancoats", "MediaCityUK", "Salford", "Trafford Park", "Stockport", "Altrincham", "Bolton", "Oldham", "Rochdale", "Wigan", "Warrington"],
    related: [
      { href: "/web-development-company-uk/", label: "Web Development UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/app-development-company-uk/", label: "App Development UK" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "How much does web development cost in Manchester with DEVSYNX?", answer: "We quote a fixed price in GBP after a free scoping call, based on the pages, features and integrations you need. Because our developers are in Pakistan, prices are usually well below Manchester agency rates for the same scope." },
      { question: "Can you connect our website to Xero, our stock system or our CRM?", answer: "Yes, if the system has an API, which most modern tools do. We plan each integration before quoting and add alerts so your team knows if a sync fails." },
      { question: "Will we lose Google rankings if we move to a new platform?", answer: "Not if the move is handled properly. We map old URLs to new ones, set up 301 redirects, keep content that ranks and monitor Search Console after launch." },
      { question: "Shopify or WooCommerce?", answer: "Shopify suits most retail stores because it is simple and reliable to run. WooCommerce suits businesses already on WordPress or needing unusual product rules. We recommend one after hearing how you sell." },
      { question: "Are you based in Manchester?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Manchester office." },
    ],
    ctaTitle: "Get a fixed-price quote for your Manchester project",
  },

  /* ---------------- Web design Edinburgh ---------------- */
  {
    ...base,
    slug: "web-design-edinburgh",
    path: "/web-design-edinburgh/",
    navLabel: "Web Design Edinburgh",
    metaTitle: "Web Design Edinburgh | Accessible, Fast Websites",
    metaDescription:
      "Web design for Edinburgh businesses, charities and tourism firms: accessible, fast websites with online booking and easy editing. Fixed GBP quotes, you own the site.",
    keywords: ["web design edinburgh", "web designers edinburgh", "website design edinburgh", "web design company edinburgh", "web design agency edinburgh", "charity website design scotland"],
    serviceName: "Web Design",
    placeLabel: "Edinburgh",
    areaServed: ["Edinburgh", "Leith", "Midlothian", "West Lothian", "Scotland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "Web Development UK", path: "/web-development-company-uk/" },
      { name: "Web Design Edinburgh", path: "/web-design-edinburgh/" },
    ],
    badge: "Web design for Edinburgh",
    h1Before: "Web Design for",
    h1Highlight: "Edinburgh",
    h1After: "Organisations",
    quickAnswer:
      "DEVSYNX designs and builds websites for Edinburgh businesses, charities, tourism and hospitality firms. Every site meets WCAG 2.2 AA accessibility guidelines, loads fast on phones, takes bookings or donations where needed, and is easy for your team to edit. You get a fixed price in GBP before work starts and you own the finished site. Our designers and developers work remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like a new website for my Edinburgh organisation.",
    introTag: "Edinburgh",
    introTitle: "Websites Everyone Can Use",
    intro: [
      "Edinburgh is home to a wide mix of organisations: tourism and hospitality businesses that peak around the summer festivals, a large charity and third sector, universities and research groups, professional firms and a growing number of startups. Their websites serve very different visitors, from tourists on a phone in the street to older supporters reading on a tablet at home.",
      "What they share is the need for a site that works for everyone. Accessibility is not only a legal and funding expectation for many charities and public-facing organisations; it also makes a site easier for every visitor. Clear headings, readable text, good contrast, proper labels on forms and keyboard-friendly navigation help people with disabilities, and they help search engines and AI assistants understand the page too.",
      "We design to the WCAG 2.2 AA standard from the first wireframe rather than patching problems after launch. We then build on a platform your team can manage, whether that is WordPress, a headless CMS with Next.js, or Shopify for organisations that sell online.",
    ],
    highlights: {
      tag: "What We Design",
      title: "Websites for Edinburgh Organisations",
      cards: [
        { icon: "♿", title: "Accessible by Design", text: "WCAG 2.2 AA colour contrast, text sizes, form labels, focus states and screen-reader testing on every template." },
        { icon: "📅", title: "Bookings & Tickets", text: "Room, tour, table and event booking, connected to the booking or ticketing system you already use." },
        { icon: "🤝", title: "Charity Websites", text: "Donation forms, Gift Aid declarations, campaign pages and volunteer sign-ups that are simple to complete." },
        { icon: "📝", title: "Easy Editing", text: "A CMS set up around your content, so staff can update pages, news and events without a developer." },
      ],
    },
    guideTitle: "How We Design Websites for Edinburgh Organisations",
    guide: [
      {
        heading: "Design for real visitors and real devices",
        content:
          "We start by listing who visits your site and what each group needs to do: a tourist checking opening times on a phone, a supporter making a donation, a student looking for a course, a client looking for a phone number. Each task should take as few steps as possible. We test the designs on phones first, because that is where most visitors, especially tourists and event-goers, arrive.",
      },
      {
        heading: "Accessibility checked throughout, not at the end",
        content:
          "We choose colours and fonts that pass contrast and size checks, write proper alternative text, structure headings in order and make every form usable with a keyboard and screen reader. Before launch we run automated checks and manual tests, then give you an accessibility statement that describes what the site meets and how visitors can ask for help.",
      },
      {
        heading: "Plan for seasonal peaks",
        content:
          "Many Edinburgh businesses see their busiest weeks in August and over the winter festivals. A site that is slow or breaks under extra traffic during those weeks loses bookings when they matter most. We use fast static pages and a content delivery network, keep booking widgets lightweight, and make sure seasonal pages such as festival offers and Hogmanay events can be prepared in advance and published on a schedule.",
      },
      {
        heading: "A content system your team will actually use",
        content:
          "We set up the CMS around your content types, such as events, services, team members or appeals, so adding one is filling in a form rather than designing a page. Staff get a short written guide and a recorded walkthrough. If you have a small team, we can also handle updates for a modest monthly fee.",
      },
      {
        heading: "Working with a remote team",
        content:
          "Our designers and developers are in Rawalpindi, Pakistan, 4 to 5 hours ahead of Edinburgh. We present designs and progress by video call in UK hours, share a staging site you can review at any time, and hand over the site, code and accounts in your name.",
      },
    ],
    servicesTitle: "Web Design Services for Edinburgh",
    services: [
      { icon: "🎨", title: "Website Design", text: "Custom designs built on your brand." },
      { icon: "♿", title: "Accessibility Audits", text: "WCAG 2.2 AA checks and fixes for existing sites." },
      { icon: "📅", title: "Booking Integration", text: "Tours, rooms, tables, classes and events." },
      { icon: "🤝", title: "Charity Websites", text: "Donations, Gift Aid, campaigns and volunteers." },
      { icon: "🔍", title: "SEO for Edinburgh", text: "Rankings after launch.", href: "/seo-agency-edinburgh/", linkLabel: "SEO Agency Edinburgh" },
      { icon: "💻", title: "Web Development UK", text: "Custom web apps and integrations.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
    ],
    caseStudiesTitle: "Website and Platform Projects",
    caseStudyIds: ["quickdoctor-ie", "doughi", "saviored", "horizone-invest", "progenius-students-seo", "rankmora"],
    pricingTitle: "Web Design Projects for Edinburgh Organisations",
    pricingNote: "Fixed prices in GBP, quoted in writing within 48 hours of a call. Charities can pay in stages to match funding.",
    pricing: [
      ["Small Business Website", "3 – 5 weeks", "Fixed price in GBP", "Design, build, CMS, booking or enquiry forms, accessibility checks, on-page SEO"],
      ["Charity Website", "5 – 8 weeks", "Fixed price in GBP", "Donations, Gift Aid, campaigns, events, accessibility statement and training"],
      ["Accessibility Audit & Fixes", "1 – 3 weeks", "Fixed price in GBP", "WCAG 2.2 AA audit report, prioritised fixes and re-test"],
    ],
    areasTitle: "Areas Across Edinburgh and the Lothians",
    areasNote: "Remote web design for organisations in Edinburgh and across Scotland.",
    areas: ["Old Town", "New Town", "Leith", "Stockbridge", "Bruntsfield", "Morningside", "Portobello", "Haymarket", "Musselburgh", "Dalkeith", "Livingston", "South Queensferry", "Fife", "Glasgow"],
    related: [
      { href: "/seo-agency-edinburgh/", label: "SEO Agency Edinburgh" },
      { href: "/web-development-company-uk/", label: "Web Development UK" },
      { href: "/seo-agency-glasgow/", label: "SEO Agency Glasgow" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "What does WCAG 2.2 AA mean for my website?", answer: "It is the widely used accessibility standard. It covers things like colour contrast, text size, keyboard use, form labels and alternative text, so people with disabilities can use your site. Many funders and public bodies expect it." },
      { question: "Can you add online booking to our website?", answer: "Yes. We connect the booking or ticketing system you already use, or set up a new one, for tours, rooms, tables, classes or events." },
      { question: "How much does web design cost in Edinburgh with DEVSYNX?", answer: "A fixed price in GBP based on the number of templates, features and integrations. You get it in writing within 48 hours of a call, usually well below Edinburgh agency rates." },
      { question: "Can our staff update the website themselves?", answer: "Yes. We set up a CMS around your content and give your team a written guide and a recorded walkthrough." },
      { question: "Are you based in Edinburgh?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim an Edinburgh office." },
    ],
    ctaTitle: "Get a fixed-price quote for your new website",
  },

  /* ---------------- Web development Dublin ---------------- */
  {
    ...base,
    slug: "web-development-dublin",
    path: "/web-development-dublin/",
    navLabel: "Web Development Dublin",
    metaTitle: "Web Development Dublin | Web Design Ireland",
    metaDescription:
      "Web design and development for Dublin and Irish businesses: GDPR-ready websites, online stores with euro checkout and secure web apps. Fixed EUR quotes.",
    keywords: ["web development dublin", "web design company dublin", "web design dublin", "web development ireland", "web design ireland", "web design cork", "ecommerce website design ireland"],
    serviceName: "Web Development",
    placeLabel: "Dublin",
    areaServed: ["Dublin", "Cork", "Galway", "Limerick", "Ireland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "Web Development Dublin", path: "/web-development-dublin/" },
    ],
    badge: "Web development for Ireland",
    h1Before: "Web Development for",
    h1Highlight: "Dublin",
    h1After: "& Ireland",
    quickAnswer:
      "DEVSYNX designs and builds websites, online stores and web applications for businesses in Dublin and across Ireland. Sites are GDPR-ready from launch, with consent-based analytics and EU hosting, stores take payments in euro with Irish VAT and delivery set up, and web apps are built with the security that regulated sectors need. We quote a fixed price in EUR. We built the QuickDoctor telehealth platform in Ireland, and our team works remotely from Rawalpindi, Pakistan, on Irish business hours for calls.",
    whatsappText: "Hi DEVSYNX, I need a website or web app for my business in Ireland.",
    introTag: "Ireland",
    introTitle: "Built for Irish Customers and Irish Rules",
    intro: [
      "Irish businesses often end up with websites designed for somewhere else: a theme built for the US market, a store set up in sterling, cookie banners that load tracking before anyone agrees, or hosting on servers outside the EU with no data processing agreement. Each of these causes problems, from lost sales to complaints about privacy.",
      "We build for the Irish market from the start. Prices and checkout in euro, Irish VAT rates and delivery options, Eircode-friendly address forms, a cookie banner that genuinely blocks tracking until consent, and hosting in an EU region such as Dublin or Frankfurt. For businesses that also sell to Northern Ireland or Great Britain, we set up sterling pricing and delivery rules for those customers as well.",
      "Our most relevant Irish project is QuickDoctor, an online doctor and prescription platform. We built its patient intake, consultation and doctor review flows with encrypted fields and audit logs, because health data needs the highest level of care under GDPR. The same standards apply, in proportion, to every site we build.",
    ],
    highlights: {
      tag: "What We Build",
      title: "Web Projects for Irish Businesses",
      cards: [
        { icon: "🏢", title: "Business Websites", text: "Fast, accessible sites for service firms, with enquiry forms, consent-based analytics and on-page SEO from launch." },
        { icon: "🛍", title: "Online Stores", text: "Shopify and WooCommerce with euro checkout, Irish VAT, An Post or courier delivery and optional sterling pricing." },
        { icon: "🩺", title: "Secure Web Apps", text: "Portals for healthcare, finance and professional services with encryption, roles and audit logs." },
        { icon: "🔒", title: "GDPR by Default", text: "EU hosting, data processing agreements, privacy pages and a cookie banner that really blocks tracking." },
      ],
    },
    guideTitle: "How We Build Websites for Irish Businesses",
    guide: [
      {
        heading: "Set up for Irish customers from the first page",
        content:
          "Irish shoppers expect to see euro prices, Irish delivery times and costs, and contact details they recognise. Address forms should work with Eircodes and not force a UK postcode or US state. We set these details up at the start, along with the right VAT rates, so the site feels Irish to Irish visitors and Google understands who it serves.",
      },
      {
        heading: "Privacy and consent done properly",
        content:
          "Many sites show a cookie banner but load analytics and advertising tags before anyone clicks. That is the kind of issue Irish and EU regulators have acted on. We configure consent so tags load only after agreement, keep only the data you need, host in an EU region and give you a data processing agreement. You still get the analytics you need to see which pages and campaigns bring enquiries.",
      },
      {
        heading: "Choose the right platform",
        content:
          "Most service businesses are best served by WordPress or a Next.js site with an easy CMS. Most retailers are best on Shopify, or WooCommerce if they already use WordPress. Portals, booking systems and anything handling sensitive data usually need a custom build in Next.js and Node.js. We explain the options, including monthly running costs, before you decide.",
      },
      {
        heading: "Search-ready at launch",
        content:
          "We build every site with clean URLs, structured data, fast loading and correct titles, and if you are replacing an existing site we map and redirect old pages so you keep the rankings you have. If you want ongoing SEO for Ireland after launch, our SEO team can take over from the same project.",
      },
      {
        heading: "Working with a remote team",
        content:
          "Our team is in Rawalpindi, Pakistan, 4 to 5 hours ahead of Ireland, so work you send in the afternoon is often done by the next morning. We hold calls in Irish business hours, share a staging site you can review at any time, and hand over the code, hosting and domain in your name.",
      },
    ],
    servicesTitle: "Web Development Services in Ireland",
    services: [
      { icon: "🎨", title: "Web Design", text: "Custom designs for Irish businesses." },
      { icon: "🛍", title: "E-commerce", text: "Shopify and WooCommerce with euro checkout." },
      { icon: "💻", title: "Web Applications", text: "Portals, booking systems and dashboards." },
      { icon: "🔒", title: "GDPR Set-up", text: "Consent, EU hosting and privacy pages." },
      { icon: "🔍", title: "SEO for Ireland", text: "Rankings after launch.", href: "/seo-agency-dublin/", linkLabel: "SEO Agency Dublin" },
      { icon: "📱", title: "App Development", text: "iOS and Android apps for Irish businesses.", href: "/app-development-ireland/", linkLabel: "App Development Ireland" },
    ],
    caseStudiesTitle: "Irish and European Web Projects",
    caseStudyIds: ["quickdoctor-ie", "mdt-control", "horizone-invest", "doughi", "productboxeswholesale", "rankmora"],
    pricingTitle: "Web Projects for Irish Businesses",
    pricingNote: "Fixed prices in EUR, quoted in writing within 48 hours of a scoping call. Payment in stages against agreed milestones.",
    pricing: [
      ["Business Website", "3 – 6 weeks", "Fixed price in EUR", "Design, build, CMS, consent-based analytics, on-page SEO and training"],
      ["Online Store", "5 – 10 weeks", "Fixed price in EUR", "Euro checkout, VAT, delivery, payments, product import and redirects"],
      ["Secure Web App", "8 – 16 weeks", "Fixed price per phase", "Discovery, design, build, security review, EU hosting and support plan"],
    ],
    areasTitle: "Areas We Cover in Ireland",
    areasNote: "Remote web development for businesses anywhere in Ireland, and for Irish firms selling into the UK.",
    areas: ["Dublin City Centre", "Docklands", "Sandyford", "Dún Laoghaire", "Swords", "Tallaght", "Bray", "Naas", "Cork", "Galway", "Limerick", "Waterford", "Kilkenny", "Belfast"],
    related: [
      { href: "/seo-agency-dublin/", label: "SEO Agency Dublin" },
      { href: "/app-development-ireland/", label: "App Development Ireland" },
      { href: "/europe/", label: "Services Across Europe" },
      { href: "/web-development-company-uk/", label: "Web Development UK" },
    ],
    faqs: [
      { question: "How much does a website cost in Ireland with DEVSYNX?", answer: "We quote a fixed price in euro after a free scoping call, based on the pages, features and integrations you need. Because our team is in Pakistan, prices are usually well below Dublin agency rates for the same work." },
      { question: "Is the website GDPR compliant?", answer: "We set up consent so tracking only starts after agreement, host in an EU region, sign a data processing agreement and provide a privacy page. Final legal wording should be checked by your own adviser." },
      { question: "Can the store sell to Northern Ireland and the UK as well?", answer: "Yes. We can add sterling pricing and separate delivery rules for Northern Ireland and Great Britain alongside euro pricing for the Republic." },
      { question: "Do you build web apps for healthcare or finance?", answer: "Yes. We built QuickDoctor, an Irish telehealth platform, with encrypted patient data and audit logs, and apply the same approach to other regulated sectors." },
      { question: "Are you based in Dublin?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in Irish business hours. We do not claim an Irish office." },
    ],
    ctaTitle: "Get a fixed-price quote in euro",
  },

  /* ---------------- App development Ireland ---------------- */
  {
    ...base,
    slug: "app-development-ireland",
    path: "/app-development-ireland/",
    group: "international",
    areaType: "Country",
    navLabel: "App Development Ireland",
    metaTitle: "App Development Ireland | iOS & Android Apps",
    metaDescription:
      "Mobile app development for Irish businesses and startups: iOS and Android apps in Flutter or React Native, GDPR-ready back ends, App Store launch. Fixed EUR quotes.",
    keywords: ["app development ireland", "mobile app development ireland", "app developers ireland", "app development company ireland", "app developers dublin", "flutter developers ireland"],
    serviceName: "App Development",
    placeLabel: "Ireland",
    areaServed: ["Ireland", "Dublin", "Cork", "Galway", "Limerick"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "App Development Ireland", path: "/app-development-ireland/" },
    ],
    badge: "iOS and Android for Ireland",
    h1Before: "App Development for",
    h1Highlight: "Ireland",
    h1After: "",
    quickAnswer:
      "DEVSYNX builds iOS and Android apps for Irish businesses and startups. We usually build one cross-platform app in Flutter or React Native, with a secure back end hosted in the EU, consent-based analytics and the privacy details Apple and Google require, then handle the App Store and Google Play launch. You get a fixed price in EUR and own the code and store accounts. Our team works remotely from Rawalpindi, Pakistan, on Irish business hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like to discuss an app for my business in Ireland.",
    introTag: "Ireland",
    introTitle: "From Idea to Both App Stores",
    intro: [
      "Irish app projects tend to fall into two groups. Startups, often coming through accelerators or with early funding, need a first version they can put in front of users and investors quickly. Established businesses, from clinics and gyms to retailers and field-service firms, need an app that works alongside the website and systems they already have.",
      "Both groups face the same practical questions. Should the app be native or cross-platform? Where does the data live, and what does GDPR require? How long does App Store review take, and what will Apple reject? What does it cost to run after launch? Getting these answers wrong early is what usually makes app projects late and expensive.",
      "We answer them before we quote. For most Irish clients we recommend one cross-platform codebase in Flutter or React Native, which gives a native-feeling app on both iPhone and Android for roughly the cost of one. The back end is hosted in an EU region, and personal data is handled with the same care we applied to QuickDoctor, the Irish telehealth platform we built.",
    ],
    highlights: {
      tag: "What We Build",
      title: "Apps for Irish Businesses and Startups",
      cards: [
        { icon: "📱", title: "Cross-Platform Apps", text: "One Flutter or React Native codebase for iPhone and Android, with native features such as camera, maps, payments and notifications." },
        { icon: "🚀", title: "Startup MVPs", text: "A focused first version with the core features, analytics and feedback tools, built to grow rather than be thrown away." },
        { icon: "🩺", title: "Health & Regulated Apps", text: "Encrypted data, audit logs and EU hosting for health, wellness and finance apps." },
        { icon: "🔗", title: "Apps for Existing Businesses", text: "Customer and staff apps connected to your website, booking, CRM or stock systems." },
      ],
    },
    guideTitle: "How We Build Apps for Irish Clients",
    guide: [
      {
        heading: "Scope the first version tightly",
        content:
          "Most apps launch with too many features and too little feedback. We work with you to choose the smallest set of features that delivers the main value, add analytics to see how people use it, and plan the next features based on real data. For startups this often means a first release in eight to twelve weeks rather than six months.",
      },
      {
        heading: "Cross-platform or native",
        content:
          "Flutter and React Native let us build one app for both platforms, which saves time and money and keeps features in step. Fully native apps in Swift and Kotlin make sense for heavy graphics, complex Bluetooth or hardware work, or when you already have native developers. We recommend one approach and explain why before you commit.",
      },
      {
        heading: "Privacy, GDPR and store requirements",
        content:
          "Apple and Google both require clear privacy information, and Apple asks permission before apps track users across other apps. GDPR adds rules on consent, data storage and access requests. We host the back end in an EU region, collect only the data the app needs, set up consent for analytics, and prepare the privacy labels and data safety forms both stores require, so review goes smoothly.",
      },
      {
        heading: "Launch and what comes after",
        content:
          "We prepare store listings, screenshots and review notes, submit the app and handle any questions from Apple or Google. After launch we offer a support plan covering bug fixes, operating system updates, crash monitoring and small improvements, so the app keeps working when new iPhone and Android versions arrive.",
      },
      {
        heading: "Working with a remote team",
        content:
          "Our developers are in Rawalpindi, Pakistan, 4 to 5 hours ahead of Ireland. You get test builds on your phone through TestFlight and Google Play testing every week or two, calls in Irish business hours, and full ownership of the code and store accounts.",
      },
    ],
    servicesTitle: "App Development Services in Ireland",
    services: [
      { icon: "📱", title: "iOS & Android Apps", text: "Flutter, React Native, Swift and Kotlin." },
      { icon: "🚀", title: "MVP Development", text: "First versions for startups and new products." },
      { icon: "☁", title: "Back Ends & APIs", text: "Node.js back ends hosted in the EU." },
      { icon: "🎨", title: "App Design", text: "UX and UI design for both platforms." },
      { icon: "💻", title: "Web Development", text: "Websites and web apps for Irish businesses.", href: "/web-development-dublin/", linkLabel: "Web Development Dublin" },
      { icon: "🔍", title: "SEO for Ireland", text: "Help customers find you on Google.", href: "/seo-agency-dublin/", linkLabel: "SEO Agency Dublin" },
    ],
    caseStudiesTitle: "App and Platform Projects",
    caseStudyIds: ["quickdoctor-ie", "spicify-app", "suuvo", "sigma-smart-tech", "ballchart", "saviored"],
    pricingTitle: "App Projects for Irish Businesses",
    pricingNote: "Fixed prices in EUR, quoted in writing within 48 hours of a scoping call. Payment in stages against agreed milestones.",
    pricing: [
      ["Startup MVP", "8 – 12 weeks", "Fixed price in EUR", "Design, cross-platform app, back end, analytics, store launch"],
      ["Business App", "10 – 16 weeks", "Fixed price in EUR", "App plus integrations with your website, CRM or booking system"],
      ["Support Plan", "Ongoing", "Monthly fee in EUR", "Bug fixes, OS updates, crash monitoring and small improvements"],
    ],
    areasTitle: "Where We Build Apps in Ireland",
    areasNote: "Remote app development for businesses and startups anywhere in Ireland.",
    areas: ["Dublin", "Cork", "Galway", "Limerick", "Waterford", "Kilkenny", "Athlone", "Sligo", "Drogheda", "Dundalk", "Wexford", "Kildare", "Wicklow", "Belfast"],
    related: [
      { href: "/web-development-dublin/", label: "Web Development Dublin" },
      { href: "/app-development-company-uk/", label: "App Development UK" },
      { href: "/seo-agency-dublin/", label: "SEO Agency Dublin" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "How much does it cost to build an app in Ireland with DEVSYNX?", answer: "We quote a fixed price in euro after a free scoping call, based on the features, integrations and platforms you need. Because our team is in Pakistan, prices are usually well below Irish agency rates for the same scope." },
      { question: "Should I build for iPhone or Android first?", answer: "Usually both at once with a cross-platform framework such as Flutter or React Native, which costs little more than building for one platform." },
      { question: "Where is the app's data stored?", answer: "In an EU cloud region such as Dublin or Frankfurt, with a data processing agreement and only the data the app needs." },
      { question: "How long does App Store review take?", answer: "Often one to three days, but rejections add time. We prepare privacy labels, review notes and test accounts in advance to reduce the risk." },
      { question: "Are you based in Ireland?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in Irish business hours. We do not claim an Irish office." },
    ],
    ctaTitle: "Get a fixed-price app quote in euro",
  },
];
