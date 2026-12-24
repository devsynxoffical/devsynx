/**
 * UK city SEO pages (owner request 18 Dec 2026: Europe, then "its sub countries" / cities).
 * Verified UK volumes (seo-research/keyword-volumes-2026-11.csv): seo agency manchester 1,000 (KD27),
 * seo agency birmingham 880 (KD17), seo agency bristol 720 (KD22), seo agency leeds 390 (KD0).
 * Each page takes a different angle so the four are not near-duplicates: Manchester = e-commerce and
 * national competition, Birmingham = B2B and multi-location West Midlands, Bristol = independents,
 * hospitality and startups, Leeds = legal, financial and other trust-sensitive sectors.
 * DEVSYNX has no UK office; every page says the team works remotely from Rawalpindi, Pakistan.
 */
import type { LocalPage } from "./localPages";

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "4–5 hrs", label: "Ahead of UK Time" },
  { value: "100%", label: "Accounts Stay Yours" },
  { value: "48 hrs", label: "Audit Turnaround" },
];
const COLS: [string, string, string, string] = ["Plan", "Typical Timeframe", "How It's Priced", "What's Included"];
const base = { group: "international" as const, areaType: "City" as const, stats: STATS, pricingColumns: COLS, serviceName: "SEO Services" };
const crumbs = (name: string, path: string) => [
  { name: "Home", path: "/" },
  { name: "Europe", path: "/europe/" },
  { name: "SEO Services UK", path: "/seo-services-uk/" },
  { name, path },
];
const SEO_CASES = ["progenius-students-seo", "rankmora", "doughi", "productboxeswholesale", "acutepharmacy", "quickdoctor-ie"];

export const ukCityPages: LocalPage[] = [
  /* ---------------- Manchester ---------------- */
  {
    ...base,
    slug: "seo-agency-manchester",
    path: "/seo-agency-manchester/",
    navLabel: "SEO Agency Manchester",
    metaTitle: "SEO Agency Manchester | E-commerce & Local SEO",
    metaDescription:
      "SEO agency for Manchester businesses and online stores: technical SEO, product and category pages, local SEO across Greater Manchester. Fixed monthly GBP fee.",
    keywords: ["seo agency manchester", "seo manchester", "seo company manchester", "ecommerce seo manchester", "seo services manchester", "local seo manchester"],
    placeLabel: "Manchester",
    areaServed: ["Manchester", "Salford", "Trafford", "Stockport", "Greater Manchester"],
    breadcrumbs: crumbs("SEO Agency Manchester", "/seo-agency-manchester/"),
    badge: "SEO for Manchester brands",
    h1Before: "SEO Agency for",
    h1Highlight: "Manchester",
    h1After: "Businesses",
    quickAnswer:
      "DEVSYNX is a remote SEO agency working with Manchester online stores and service businesses. We fix the technical problems that hold sites back, rebuild category and service pages around what Manchester and UK shoppers actually search, and handle local SEO across Greater Manchester. You pay a fixed monthly fee in GBP and see results in your own Search Console. Our team is in Rawalpindi, Pakistan, and holds calls in UK hours.",
    whatsappText: "Hi DEVSYNX, I'm looking for SEO for my Manchester business.",
    introTag: "Manchester",
    introTitle: "Ranking in a City Full of Online Retailers",
    intro: [
      "Manchester is one of the UK's biggest e-commerce hubs. Online fashion and beauty groups such as Boohoo and THG grew up here, and hundreds of smaller direct-to-consumer brands followed. That is good for shoppers and hard for anyone trying to rank: a Manchester store is not only competing with the shop down the road, but with national retailers that have large content teams and years of links.",
      "Smaller stores win in search by being more specific. Instead of chasing 'women's dresses', they rank for the exact styles, sizes, materials and occasions their customers type, with category pages that are fast, well filtered and genuinely useful. Service businesses in the city face the same pattern: 'accountant' is out of reach, but 'contractor accountant Didsbury' or 'Xero accountant Salford' is winnable.",
      "Our job is to find those winnable searches in your Search Console and keyword data, then build and fix the pages that can rank for them. We did this for Doughi, a UK cookie brand, whose Shopify store we built with product and category structure designed for search.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Manchester Sites Most",
      cards: [
        { icon: "🛒", title: "Category & Product SEO", text: "Category pages that target real search terms, unique product copy, filters that do not create thousands of duplicate URLs, and product schema for rich results." },
        { icon: "🔍", title: "Shopify & WooCommerce Fixes", text: "Duplicate collection paths, slow themes, bloated apps, missing canonical tags and pagination problems that waste Google's crawl." },
        { icon: "📍", title: "Greater Manchester Local SEO", text: "Google Business Profile, reviews and area pages for Salford, Trafford, Stockport and the other boroughs you actually serve." },
        { icon: "🔗", title: "PR-Led Links", text: "Product stories, data pieces and local press outreach that earn links from Manchester and national publications." },
      ],
    },
    guideTitle: "How We Approach SEO for Manchester Stores and Services",
    guide: [
      {
        heading: "Start with the searches you already nearly win",
        content:
          "Search Console usually shows dozens of queries where your site sits between positions 8 and 25. Those pages are already trusted by Google; they just need a better title, fuller content, a few internal links or a faster load time. We work through that list first because it is the quickest route to extra clicks, often within weeks rather than months.",
      },
      {
        heading: "Fix crawl waste on large catalogues",
        content:
          "Online stores often generate far more URLs than they have products: filter combinations, sort orders, tag pages and duplicate collection paths. Google then spends its crawl on pages that should never rank. We map what is being crawled and indexed, block or canonicalise the noise, and make sure new products are found and indexed quickly.",
      },
      {
        heading: "Build pages for long-tail demand",
        content:
          "We group keywords by intent and give each group one strong page. For a fashion store that might be occasion and fit collections; for a Manchester service firm it might be one page per service plus pages for the boroughs where you genuinely take work. We do not publish thin copies of the same page with a different town name.",
      },
      {
        heading: "Earn links that national competitors cannot copy",
        content:
          "Big retailers win on volume of links. Smaller Manchester brands can win on relevance: local press, Manchester business networks, event sponsorships, supplier and stockist pages, and stories only you can tell. We plan and pitch these each month and report every link earned.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Manchester. Our team works into the UK afternoon for calls and replies, and you get a shared log of every change made to your site plus a monthly report from your own Google accounts.",
      },
    ],
    servicesTitle: "SEO Services for Manchester",
    services: [
      { icon: "🛒", title: "E-commerce SEO", text: "Shopify, WooCommerce and custom stores." },
      { icon: "🔍", title: "Technical SEO Audit", text: "Crawl, indexing, speed and schema, fixed in priority order." },
      { icon: "📍", title: "Local SEO", text: "Google Business Profile and Greater Manchester area pages." },
      { icon: "✍", title: "Content & Category Copy", text: "Written for UK shoppers and searchers." },
      { icon: "🖥", title: "Store Builds & Migrations", text: "Replatforming without losing rankings.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Pages structured to be cited in AI Overviews.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SEO and E-commerce Work",
    caseStudyIds: ["doughi", "progenius-students-seo", "productboxeswholesale", "rankmora", "acutepharmacy", "spicify-app"],
    pricingTitle: "SEO Plans for Manchester Businesses",
    pricingNote: "Fixed monthly fees in GBP, set after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Store SEO", "6 – 12 months", "Monthly fee in GBP", "Catalogue audit, category and product optimisation, schema, crawl clean-up, links"],
      ["Service Business SEO", "4 – 9 months", "Monthly fee in GBP", "Service pages, borough pages, Google Business Profile, reviews, monthly content"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Greater Manchester",
    areasNote: "Remote SEO for businesses across the city region; local pages only for areas you really serve.",
    areas: ["Manchester City Centre", "Northern Quarter", "Spinningfields", "Ancoats", "Didsbury", "Chorlton", "Salford", "MediaCityUK", "Trafford", "Stockport", "Bolton", "Oldham", "Rochdale", "Wigan", "Bury", "Altrincham"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/web-development-manchester/", label: "Web Development Manchester" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "How much does an SEO agency in Manchester cost with DEVSYNX?", answer: "We charge a fixed monthly fee in GBP based on the size of your site and how competitive your products or services are. You get the figure in writing after a free audit. Because our team is in Pakistan, it is usually well below Manchester agency retainers." },
      { question: "Can a small Manchester store compete with big online retailers?", answer: "Yes, on the right searches. Smaller stores rarely win broad terms, but they regularly rank for specific product, style and occasion searches that large retailers cover poorly." },
      { question: "Do you work on Shopify?", answer: "Yes. Most of our e-commerce SEO work is on Shopify and WooCommerce, including theme speed fixes, collection structure and product schema." },
      { question: "Are you based in Manchester?", answer: "No. We are a remote agency in Rawalpindi, Pakistan, working UK hours for calls. We do not claim a Manchester office." },
      { question: "How soon will I see results?", answer: "Quick fixes on pages already close to page one can lift clicks within weeks. Competitive category and service terms usually take four to nine months." },
    ],
    ctaTitle: "Get a free SEO audit for your Manchester site",
  },

  /* ---------------- Birmingham ---------------- */
  {
    ...base,
    slug: "seo-agency-birmingham",
    path: "/seo-agency-birmingham/",
    navLabel: "SEO Agency Birmingham",
    metaTitle: "SEO Agency Birmingham | B2B & Local SEO",
    metaDescription:
      "SEO agency for Birmingham and West Midlands firms: B2B and manufacturing SEO, multi-location local SEO and technical fixes. Remote team, fixed monthly fee in GBP.",
    keywords: ["seo agency birmingham", "seo birmingham", "seo company birmingham", "seo services birmingham", "b2b seo birmingham", "local seo west midlands"],
    placeLabel: "Birmingham",
    areaServed: ["Birmingham", "Solihull", "Wolverhampton", "Coventry", "West Midlands"],
    breadcrumbs: crumbs("SEO Agency Birmingham", "/seo-agency-birmingham/"),
    badge: "SEO for the West Midlands",
    h1Before: "SEO Agency for",
    h1Highlight: "Birmingham",
    h1After: "& the West Midlands",
    quickAnswer:
      "DEVSYNX provides SEO for Birmingham and West Midlands companies, with a focus on B2B firms, manufacturers, trades and businesses with several branches. We fix technical issues, build pages for the products and services buyers search for, and run local SEO for each location. Work is billed as a fixed monthly fee in GBP. We are a remote team in Rawalpindi, Pakistan, 4 to 5 hours ahead of the UK.",
    whatsappText: "Hi DEVSYNX, I need SEO for my Birmingham company.",
    introTag: "Birmingham",
    introTitle: "SEO for a City That Makes and Sells to Other Businesses",
    intro: [
      "Birmingham is the UK's largest city outside London and the centre of a regional economy built on manufacturing, engineering, logistics and professional services. Many of the firms we speak to in the West Midlands sell to other businesses: component makers, fabricators, distributors, commercial cleaners, IT providers, solicitors and accountants around Colmore Row.",
      "B2B search behaves differently from consumer search. Volumes are smaller, but each enquiry can be worth a contract. Buyers search for specifications, materials, certifications and capabilities, and often visit a site several times before making contact. A website that only says 'quality engineering solutions' gives Google and buyers nothing to match.",
      "We help Birmingham firms turn what they actually make or do into pages that rank: one page per capability, product range or sector served, with the technical detail buyers look for. We have built industrial software for MDT Control Systems, a German automation firm, so we are comfortable writing about PLCs, telemetry and manufacturing processes rather than avoiding them.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "What We Do for West Midlands Firms",
      cards: [
        { icon: "🏭", title: "B2B & Manufacturing SEO", text: "Capability, material and sector pages that match how procurement teams and engineers search." },
        { icon: "📍", title: "Multi-Location Local SEO", text: "A Google Business Profile and a useful page for each real branch in Birmingham, Solihull, Wolverhampton or Coventry." },
        { icon: "🔍", title: "Technical Clean-Up", text: "Old sites with PDF catalogues, duplicate pages and slow hosting brought up to modern standards." },
        { icon: "📈", title: "Lead Tracking", text: "Calls, forms and quote requests tracked in Google Analytics so you can see which searches bring work." },
      ],
    },
    guideTitle: "How SEO Works for Birmingham B2B and Multi-Branch Firms",
    guide: [
      {
        heading: "Turn catalogues and capabilities into pages",
        content:
          "Many industrial websites hide their best content in PDF brochures that Google indexes poorly. We turn product ranges, capabilities and certifications into proper web pages with clear headings, specifications, photos and enquiry forms. Each page targets a specific search, such as a process, material or part type, rather than one vague 'services' page.",
      },
      {
        heading: "Write for the buyer, not just the keyword",
        content:
          "B2B buyers want tolerances, lead times, minimum order quantities, standards and industries served. We interview your team and turn that knowledge into content that answers procurement questions directly, which is also what Google rewards.",
      },
      {
        heading: "Local SEO for each real location",
        content:
          "If you have branches or depots across the West Midlands, each one needs its own Google Business Profile, consistent address details across directories and a page with information specific to that site: services offered there, opening hours, staff and how to find it. We do not create pages for towns where you have no presence.",
      },
      {
        heading: "Measure enquiries, not just rankings",
        content:
          "Rankings matter only if they bring enquiries. We set up call and form tracking, connect it to Google Analytics and report monthly on which pages and searches produced quote requests, alongside clicks and positions from Search Console.",
      },
      {
        heading: "A remote team on UK hours",
        content:
          "Our SEO team works from Rawalpindi, Pakistan, and overlaps with the Birmingham working day for calls and quick changes. All accounts stay in your name and every change is logged.",
      },
    ],
    servicesTitle: "SEO Services for Birmingham",
    services: [
      { icon: "🏭", title: "Industrial & B2B SEO", text: "Pages built around capabilities and specifications." },
      { icon: "📍", title: "Branch & Local SEO", text: "Profiles and location pages for every real site." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, indexing, migrations and schema." },
      { icon: "📈", title: "Analytics & Lead Tracking", text: "GA4, call tracking and monthly enquiry reports." },
      { icon: "🖥", title: "Website Rebuilds", text: "Modern, fast B2B sites that rank.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "⚙", title: "Business Software", text: "Portals, quoting tools and ERP integrations.", href: "/custom-software-development-company/", linkLabel: "Custom Software" },
    ],
    caseStudiesTitle: "Industrial, Software and SEO Projects",
    caseStudyIds: ["mdt-control", "odoo-service", "progenius-students-seo", "productboxeswholesale", "rankmora", "quickdoctor-ie"],
    pricingTitle: "SEO Plans for Birmingham Firms",
    pricingNote: "Each plan is a fixed monthly fee in GBP, quoted in writing after a free audit of your site and locations.",
    pricing: [
      ["B2B SEO", "6 – 12 months", "Monthly fee in GBP", "Capability and sector pages, technical fixes, buyer-focused content, link outreach"],
      ["Multi-Location SEO", "4 – 9 months", "Monthly fee in GBP, by number of branches", "Profiles, citations, location pages and reviews for each branch"],
      ["Audit & Roadmap", "1 – 2 weeks", "One-off fixed price", "Full audit, keyword map and a 6-month plan your team can follow"],
    ],
    areasTitle: "Areas Across the West Midlands",
    areasNote: "We serve firms across Birmingham and the wider region remotely.",
    areas: ["Birmingham City Centre", "Colmore Business District", "Jewellery Quarter", "Digbeth", "Edgbaston", "Sutton Coldfield", "Solihull", "Wolverhampton", "Coventry", "Walsall", "Dudley", "West Bromwich", "Redditch", "Tamworth"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/seo-agency-bristol/", label: "SEO Agency Bristol" },
      { href: "/germany/", label: "Software Development Germany" },
    ],
    faqs: [
      { question: "Does SEO work for B2B and manufacturing companies?", answer: "Yes. Search volumes are lower than for consumer products, but the searches are very specific and each enquiry can be worth a large order. Detailed capability pages often rank quickly because few competitors write them properly." },
      { question: "We have several branches. Do we need a page for each?", answer: "If each branch serves customers locally, yes: one Google Business Profile and one genuinely useful page per real location. We do not create pages for places you do not operate." },
      { question: "What does SEO cost in Birmingham with DEVSYNX?", answer: "A fixed monthly fee in GBP that depends on site size and number of locations. You receive the exact figure after a free audit." },
      { question: "Do you have a Birmingham office?", answer: "No. We are a remote team in Rawalpindi, Pakistan, working with UK clients by video call and email in UK business hours." },
      { question: "Can you rebuild our old website as well?", answer: "Yes. We build fast B2B websites and handle the redirects so existing rankings carry over to the new site." },
    ],
    ctaTitle: "Get a free SEO audit for your Birmingham business",
  },

  /* ---------------- Bristol ---------------- */
  {
    ...base,
    slug: "seo-agency-bristol",
    path: "/seo-agency-bristol/",
    navLabel: "SEO Agency Bristol",
    metaTitle: "SEO Agency Bristol | Local & Startup SEO",
    metaDescription:
      "Affordable SEO for Bristol independents, hospitality, clinics and tech startups: Google Business Profile, local pages, content and technical SEO. Fixed GBP fee.",
    keywords: ["seo agency bristol", "seo bristol", "seo company bristol", "seo services bristol", "local seo bristol", "seo for startups bristol"],
    placeLabel: "Bristol",
    areaServed: ["Bristol", "Bath", "South Gloucestershire", "North Somerset"],
    breadcrumbs: crumbs("SEO Agency Bristol", "/seo-agency-bristol/"),
    badge: "SEO for Bristol & Bath",
    h1Before: "SEO Agency for",
    h1Highlight: "Bristol",
    h1After: "Independents & Startups",
    quickAnswer:
      "DEVSYNX helps Bristol and Bath independents, hospitality venues, clinics and tech startups get found on Google. For local businesses we focus on Google Business Profile, reviews and neighbourhood relevance; for startups we build content and technical foundations that compound over time. The fee is fixed monthly in GBP and sized for small budgets. We are a remote team in Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I run a business in Bristol and want more customers from Google.",
    introTag: "Bristol",
    introTitle: "Independent Businesses Need a Different Kind of SEO",
    intro: [
      "Bristol has an unusually strong independent scene: cafes and restaurants on Gloucester Road, shops in Clifton and Southville, studios, salons, physios and clinics across the city. It also has a busy startup community around Temple Quarter and the Engine Shed, and a major aerospace cluster at Filton.",
      "Most of these businesses do not need a large SEO campaign. An independent restaurant or a physio clinic is mainly found through the Google map results, and wins or loses on its Business Profile, reviews, photos and whether its website loads quickly on a phone. A startup has a different problem: it needs to be found for the problems its product solves, months before it has a brand people search for by name.",
      "We size the work to the business. For a local independent that might be a few hours a month on the profile, reviews and a handful of strong pages. For a startup it is a content plan, product-led landing pages and the technical set-up for a site that will grow to hundreds of pages.",
    ],
    highlights: {
      tag: "Who We Help",
      title: "SEO for Bristol's Mix of Businesses",
      cards: [
        { icon: "🍽", title: "Hospitality & Retail", text: "Business Profile, menus and opening hours, photos, review replies and booking links that convert map searches into visits." },
        { icon: "🏥", title: "Clinics & Wellbeing", text: "Treatment pages, practitioner profiles and trust signals for physios, dentists, therapists and aesthetics clinics." },
        { icon: "🚀", title: "Tech Startups", text: "Problem-led landing pages, comparison pages, documentation SEO and a technical base that scales." },
        { icon: "📍", title: "Neighbourhood Relevance", text: "Clear location signals for Clifton, Redland, Bedminster or Bath, without spammy duplicate town pages." },
      ],
    },
    guideTitle: "What SEO Looks Like for a Bristol Independent or Startup",
    guide: [
      {
        heading: "The map pack comes first for local businesses",
        content:
          "When someone searches 'brunch near me' or 'sports massage Bristol', the map results appear above the normal listings. Ranking there depends on your Google Business Profile: the right categories, accurate hours, real photos, regular posts, plenty of recent reviews and replies to them. We set this up properly and give you a simple routine for collecting reviews from happy customers.",
      },
      {
        heading: "A website that answers the obvious questions",
        content:
          "Your website still matters, because Google uses it to understand what you offer. We make sure each main service or menu has its own page, prices or price ranges are visible where possible, the site works well on a phone and your address and contact details match the Business Profile exactly.",
      },
      {
        heading: "For startups: rank for the problem before the brand",
        content:
          "Nobody searches for a startup's name until it is known. Early SEO targets the problems your product solves, the tools people are trying to replace and the questions they ask while evaluating options. We build those pages, connect them to sign-up flows and make sure the site's structure can grow without technical debt.",
      },
      {
        heading: "Budgets sized for small businesses",
        content:
          "Many Bristol businesses have been quoted retainers that only make sense for large companies. Because our team is in Pakistan, we can offer a smaller fixed monthly plan focused on the few things that move results for a local business, and scale it up only when it is paying for itself.",
      },
      {
        heading: "How we work remotely",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Bristol. Most work needs little of your time: a kick-off call, access to your Google accounts and website, and a short monthly check-in with a report from your own Search Console and Business Profile data.",
      },
    ],
    servicesTitle: "SEO Services for Bristol",
    services: [
      { icon: "📍", title: "Google Business Profile", text: "Set-up, optimisation, posts and review routine." },
      { icon: "🍽", title: "Hospitality SEO", text: "Menus, bookings and map visibility for venues." },
      { icon: "🏥", title: "Clinic SEO", text: "Treatment pages and trust signals for health businesses." },
      { icon: "🚀", title: "Startup & SaaS SEO", text: "Content and landing pages that bring sign-ups." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, indexing and structured data." },
      { icon: "📱", title: "Apps & Web Platforms", text: "For startups that also need product built.", href: "/app-development-company-uk/", linkLabel: "App Development UK" },
    ],
    caseStudiesTitle: "SEO, Health and Startup Projects",
    caseStudyIds: ["acutepharmacy", "quickdoctor-ie", "progenius-students-seo", "spicify-app", "doughi", "rankmora"],
    pricingTitle: "SEO Plans for Bristol Businesses",
    pricingNote: "Fixed monthly fees in GBP, agreed after a free review of your profile and site. Small plans available for single-location independents.",
    pricing: [
      ["Local Essentials", "3 – 6 months", "Small fixed monthly fee in GBP", "Business Profile, reviews routine, citations, on-page fixes for key pages"],
      ["Local Growth", "4 – 9 months", "Monthly fee in GBP", "Everything in Essentials plus new service pages, content and local links"],
      ["Startup SEO", "6 – 12 months", "Monthly fee in GBP", "Keyword strategy, landing and comparison pages, technical set-up, outreach"],
    ],
    areasTitle: "Areas in and Around Bristol",
    areasNote: "Remote SEO for businesses across Bristol, Bath and the surrounding area.",
    areas: ["Bristol City Centre", "Harbourside", "Temple Quarter", "Clifton", "Redland", "Cotham", "Gloucester Road", "Southville", "Bedminster", "Stokes Croft", "Filton", "Bradley Stoke", "Bath", "Weston-super-Mare", "Portishead"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/web-development-company-uk/", label: "Web Development UK" },
    ],
    faqs: [
      { question: "Is SEO worth it for a small independent business in Bristol?", answer: "Usually yes, if it is focused. For most independents the biggest gains come from the Google Business Profile, reviews and a few clear pages, which do not need a large budget." },
      { question: "How do I get into the Google map results?", answer: "Choose the right categories, keep hours and details accurate, add real photos, post regularly, collect recent reviews and reply to them, and make sure your website matches the profile details exactly." },
      { question: "Do you work with Bath businesses too?", answer: "Yes. We work with businesses across Bristol, Bath and the surrounding area, all remotely." },
      { question: "Can you help a pre-launch startup?", answer: "Yes. We plan the site structure and first content before launch, so the site starts collecting search traffic from day one." },
      { question: "Where is your team?", answer: "In Rawalpindi, Pakistan. We work with Bristol clients by video call and email and keep UK hours for calls." },
    ],
    ctaTitle: "Get a free review of your Google presence",
  },

  /* ---------------- Leeds ---------------- */
  {
    ...base,
    slug: "seo-agency-leeds",
    path: "/seo-agency-leeds/",
    navLabel: "SEO Agency Leeds",
    metaTitle: "SEO Agency Leeds | Legal & Professional SEO",
    metaDescription:
      "SEO agency for Leeds law firms, financial advisers, accountants and professional services: E-E-A-T content, local SEO and technical fixes. Fixed monthly GBP fee.",
    keywords: ["seo agency leeds", "seo leeds", "seo company leeds", "seo services leeds", "law firm seo leeds", "seo for accountants leeds"],
    placeLabel: "Leeds",
    areaServed: ["Leeds", "Bradford", "Wakefield", "Harrogate", "West Yorkshire"],
    breadcrumbs: crumbs("SEO Agency Leeds", "/seo-agency-leeds/"),
    badge: "SEO for professional services",
    h1Before: "SEO Agency for",
    h1Highlight: "Leeds",
    h1After: "Professional Firms",
    quickAnswer:
      "DEVSYNX provides SEO for Leeds and West Yorkshire professional firms: solicitors, financial advisers, accountants, recruiters and consultancies. We build expert-led content that meets Google's standards for trust-sensitive topics, set up local SEO for each office and fix the technical side. You pay a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like to discuss SEO for our Leeds firm.",
    introTag: "Leeds",
    introTitle: "SEO Where Trust Decides Who Ranks",
    intro: [
      "Leeds is one of the UK's largest centres for legal and financial services outside London, alongside a strong base of accountants, recruiters, consultancies and healthcare providers across West Yorkshire. These are exactly the sectors where Google is most cautious about what it ranks.",
      "Google's guidelines treat legal, financial and health topics as 'Your Money or Your Life' content, where poor advice can harm people. Pages in these areas need clear evidence of who wrote them, what qualifies them, and that the information is accurate and current. Generic, unattributed blog posts rarely rank, however many keywords they contain.",
      "Our approach is to put your firm's real expertise on the page. We interview your solicitors, advisers or accountants, write content that reflects how they actually explain things to clients, attribute it to them with proper author profiles, and support it with the technical and local signals Google expects from an established firm.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "SEO Built Around Expertise",
      cards: [
        { icon: "⚖", title: "Legal & Financial SEO", text: "Practice-area and service pages written with your specialists and reviewed by them before publishing." },
        { icon: "👥", title: "Author & Firm Profiles", text: "Team pages, qualifications, regulator details and Person schema so Google can connect content to real experts." },
        { icon: "📍", title: "Office-Level Local SEO", text: "Business Profiles and reviews for each office in Leeds, Bradford, Wakefield or Harrogate." },
        { icon: "🛡", title: "Compliance-Aware Content", text: "We work within your regulator's marketing rules and keep claims factual, with your sign-off on every page." },
      ],
    },
    guideTitle: "How We Run SEO for Leeds Professional Firms",
    guide: [
      {
        heading: "Map practice areas to real client searches",
        content:
          "Clients rarely search for a firm's internal department names. They search for their situation: a contested will, a redundancy settlement, pension transfer advice, R&D tax credits. We map each practice area to the searches clients actually use and give every important situation its own page.",
      },
      {
        heading: "Content written with your experts",
        content:
          "A 30-minute interview with a partner or adviser gives us enough to write a page that sounds like your firm rather than a template. Your expert reviews it, we publish it under their name with a linked profile, and we schedule reviews so the content stays accurate when rules change.",
      },
      {
        heading: "Show the trust signals Google looks for",
        content:
          "Regulator numbers, accreditations, awards you have genuinely received, case results you are allowed to share, client reviews and clear contact details all help. We make sure they are visible on the site, marked up with structured data and consistent across directories.",
      },
      {
        heading: "Local SEO for every office",
        content:
          "Many West Yorkshire firms have offices in several towns. Each needs an accurate Business Profile, reviews from clients of that office and a page with information specific to it. We handle the set-up and give your team a simple process for requesting reviews within your regulator's rules.",
      },
      {
        heading: "Working remotely with your team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Leeds. Interviews and reviews happen by video call in UK hours, drafts are shared for comment, and you receive a monthly report on enquiries, clicks and rankings from your own Google accounts.",
      },
    ],
    servicesTitle: "SEO Services for Leeds",
    services: [
      { icon: "⚖", title: "Law Firm SEO", text: "Practice-area pages and solicitor profiles." },
      { icon: "💰", title: "Financial & Accountancy SEO", text: "Service pages for advisers and accountants." },
      { icon: "👥", title: "Recruitment SEO", text: "Sector and job pages that attract candidates and clients." },
      { icon: "📍", title: "Local SEO", text: "Profiles and reviews for every office." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, schema, indexing and site migrations." },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear expert answers that AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SEO and Trust-Sensitive Projects",
    caseStudyIds: SEO_CASES,
    pricingTitle: "SEO Plans for Leeds Firms",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Expert interviews and content reviews are included in the plan.",
    pricing: [
      ["Single-Office Firm", "4 – 9 months", "Monthly fee in GBP", "Practice-area pages, author profiles, Business Profile, reviews, technical fixes"],
      ["Multi-Office Firm", "6 – 12 months", "Monthly fee in GBP, by number of offices", "Everything above for each office, plus content plan and link outreach"],
      ["Content & Profile Audit", "1 – 2 weeks", "One-off fixed price", "Audit of existing content, trust signals and a prioritised plan"],
    ],
    areasTitle: "Areas Across West Yorkshire",
    areasNote: "Remote SEO for firms in Leeds and the surrounding towns.",
    areas: ["Leeds City Centre", "Wellington Place", "Holbeck", "Headingley", "Roundhay", "Horsforth", "Chapel Allerton", "Bradford", "Wakefield", "Harrogate", "Huddersfield", "Halifax", "York"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Why is SEO harder for law and finance firms?", answer: "Google applies stricter quality standards to legal, financial and health topics. Pages need clear expert authorship, accurate information and visible trust signals, so generic content rarely ranks." },
      { question: "Will our solicitors or advisers need to write the content?", answer: "No. We interview them, write the drafts and ask them only to review and approve, which usually takes a few minutes per page." },
      { question: "Do you follow SRA or FCA marketing rules?", answer: "We keep all claims factual and send every page to your team for sign-off, so your compliance staff can check it against your regulator's rules before it goes live." },
      { question: "How much does SEO cost for a Leeds firm?", answer: "A fixed monthly fee in GBP depending on practice areas and number of offices. You get the figure in writing after a free audit." },
      { question: "Are you based in Leeds?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls during UK business hours." },
    ],
    ctaTitle: "Get a free SEO audit for your firm",
  },
  /* ---------------- Glasgow ---------------- */
  {
    ...base,
    slug: "seo-agency-glasgow",
    path: "/seo-agency-glasgow/",
    navLabel: "SEO Agency Glasgow",
    metaTitle: "SEO Agency Glasgow | SEO for Trades & Services",
    metaDescription:
      "SEO for Glasgow and Scottish trades and service businesses: Google Business Profile, service-area pages, reviews and technical fixes. Fixed monthly GBP fee.",
    keywords: ["seo agency glasgow", "seo glasgow", "seo company glasgow", "seo services glasgow", "local seo glasgow", "seo for tradesmen scotland"],
    placeLabel: "Glasgow",
    areaServed: ["Glasgow", "Edinburgh", "Lanarkshire", "Renfrewshire", "Scotland"],
    breadcrumbs: crumbs("SEO Agency Glasgow", "/seo-agency-glasgow/"),
    badge: "SEO for Scottish trades",
    h1Before: "SEO Agency for",
    h1Highlight: "Glasgow",
    h1After: "Trades & Service Firms",
    quickAnswer:
      "DEVSYNX helps Glasgow and Scottish trades and service businesses win more jobs from Google: plumbers, electricians, roofers, builders, cleaners, removals firms and other companies that travel to their customers. We set up your Google Business Profile as a service-area business, build pages for the services and areas you cover, set up a review routine and fix the technical side, for a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I run a trades business in Glasgow and want more jobs from Google.",
    introTag: "Glasgow",
    introTitle: "Most Glasgow Service Businesses Have No Shopfront",
    intro: [
      "A large share of businesses around Glasgow do their work at the customer's address: boiler repairs in the West End, roofing in East Kilbride, kitchen fitting in Paisley, end-of-tenancy cleaning across the city. Google calls these service-area businesses, and it ranks them differently from shops and offices.",
      "A service-area business should hide its home or yard address on Google, list the areas it covers instead, and still prove to Google that it is a real, local company. That balance is where many trades get stuck: the profile is set up as if it were a shop, the website has one generic services page, and reviews arrive only by chance. The result is that national lead-generation sites and directories take the top results, and the trades pay them for the leads.",
      "Our work is to make your own website and profile strong enough to win those searches directly. We have built lead-generation platforms for contractors in the US, including Contractor Leads and Roofing Systems, so we know how trade customers search and what makes them call.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "SEO Built for Trades and Call-Out Services",
      cards: [
        { icon: "📍", title: "Service-Area Business Profile", text: "Correct categories, hidden address, service areas, services list, photos of real jobs and weekly posts." },
        { icon: "🛠", title: "One Page per Service", text: "Boiler repair, rewires, flat roofs, loft conversions: each service gets a page that answers what customers ask before they call." },
        { icon: "⭐", title: "Reviews Routine", text: "A simple text or WhatsApp message after each job that turns happy customers into Google reviews, plus replies to every review." },
        { icon: "📞", title: "Calls You Can Track", text: "Click-to-call buttons, quote forms and call tracking so you know which pages and searches bring jobs." },
      ],
    },
    guideTitle: "How Local SEO Works for Glasgow Trades",
    guide: [
      {
        heading: "Set the profile up as a service-area business",
        content:
          "If customers do not visit you, Google's guidelines say your address should be hidden and replaced with the areas you serve. We set the right primary category (for example Plumber or Roofing contractor), add every service you offer, list your areas such as Glasgow, East Dunbartonshire, Renfrewshire and North and South Lanarkshire, and add photos from real jobs. A profile set up this way is less likely to be suspended and more likely to appear in the map results.",
      },
      {
        heading: "Service pages beat one long list",
        content:
          "Customers search for the job, not the trade: 'combi boiler replacement Glasgow', 'emergency electrician Paisley', 'flat roof repair East Kilbride'. A page for each main job, with what it involves, typical timescales, guarantees, certifications such as Gas Safe or NICEIC where you hold them, and photos of completed work, gives Google something specific to rank and gives the customer a reason to call.",
      },
      {
        heading: "Area pages only where they add something",
        content:
          "Pages for each town you cover can help, but only if each one says something real: jobs you have done there, how quickly you can attend, local housing types such as tenement flats or new-build estates. Copies of the same page with a different town name are ignored by Google and can drag the whole site down, so we write fewer, better area pages.",
      },
      {
        heading: "Reviews are the biggest local signal you control",
        content:
          "Businesses with a steady flow of recent reviews usually outrank those with a handful of old ones. We set up a short message your team sends after each finished job with a direct review link, and we reply to every review on your behalf. You never pay for reviews or write them yourself; Google removes those and can penalise the profile.",
      },
      {
        heading: "Edinburgh and the rest of Scotland",
        content:
          "Many Glasgow firms also cover Edinburgh, Stirling or Ayrshire. If you have a real base or regular work there, we can build those areas into the plan, with a separate profile only where you have a genuine second location.",
      },
    ],
    servicesTitle: "SEO Services for Glasgow",
    services: [
      { icon: "📍", title: "Google Business Profile", text: "Service-area set-up, posts, photos and review replies." },
      { icon: "🛠", title: "Trades SEO", text: "Service and area pages written for trade customers." },
      { icon: "⭐", title: "Review Generation", text: "A routine that brings in real reviews after every job." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, mobile, schema and indexing fixes." },
      { icon: "🖥", title: "Trade Websites", text: "Fast sites with quote forms and click-to-call.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Call Answering", text: "AI agents that answer missed calls and book jobs.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
    ],
    caseStudiesTitle: "Contractor, Lead-Generation and SEO Work",
    caseStudyIds: ["contractor-leads", "roofing-systems", "ai-calling-agent", "progenius-students-seo", "rankmora", "doughi"],
    pricingTitle: "SEO Plans for Glasgow Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free check of your profile and website. Three-month minimum, then month to month.",
    pricing: [
      ["Profile & Reviews", "3 – 6 months", "Small fixed monthly fee in GBP", "Service-area profile, posts, review routine and replies, citations"],
      ["Trades SEO", "4 – 9 months", "Monthly fee in GBP", "Profile work plus service and area pages, technical fixes and call tracking"],
      ["Website + SEO", "Build 3 – 5 weeks, then monthly", "Fixed build price, then monthly fee", "New fast trade website followed by ongoing local SEO"],
    ],
    areasTitle: "Areas Across Glasgow and Scotland",
    areasNote: "Remote SEO for businesses that serve these areas; area pages only where you genuinely work.",
    areas: ["Glasgow City Centre", "West End", "Southside", "East End", "Paisley", "East Kilbride", "Hamilton", "Motherwell", "Clydebank", "Bearsden", "Cumbernauld", "Kilmarnock", "Stirling", "Edinburgh"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Should my trades business show its address on Google?", answer: "Not if customers do not visit you. Google's guidelines say service-area businesses should hide the address and list the areas they serve instead." },
      { question: "How do I get more Google reviews?", answer: "Ask every happy customer straight after the job with a direct review link by text or WhatsApp. A steady flow of recent reviews matters more than a large number of old ones." },
      { question: "How much does SEO cost for a Glasgow trades business?", answer: "We charge a fixed monthly fee in GBP, with a small plan for profile and reviews only. You get the figure in writing after a free check of your profile and site." },
      { question: "Can you help if my Google profile was suspended?", answer: "Yes. Suspensions are often caused by a wrong address set-up or keyword-stuffed names. We fix the cause and guide you through the reinstatement request." },
      { question: "Are you based in Glasgow?", answer: "No. We are a remote team in Rawalpindi, Pakistan, working UK hours for calls. We do not claim a Scottish office." },
    ],
    ctaTitle: "Get a free check of your Google profile",
  },
  /* ---------------- Liverpool ---------------- */
  {
    ...base,
    slug: "seo-agency-liverpool",
    path: "/seo-agency-liverpool/",
    navLabel: "SEO Agency Liverpool",
    metaTitle: "SEO Agency Liverpool | Hospitality & Visitor SEO",
    metaDescription:
      "SEO for Liverpool hotels, restaurants, bars, tours, venues and retailers: Google Business Profile, booking-focused pages, reviews and technical fixes. Fixed GBP fee.",
    keywords: ["seo agency liverpool", "seo liverpool", "seo company liverpool", "seo services liverpool", "local seo liverpool", "restaurant seo liverpool"],
    placeLabel: "Liverpool",
    areaServed: ["Liverpool", "Wirral", "Knowsley", "Sefton", "Merseyside"],
    breadcrumbs: crumbs("SEO Agency Liverpool", "/seo-agency-liverpool/"),
    badge: "SEO for Liverpool's visitor economy",
    h1Before: "SEO Agency for",
    h1Highlight: "Liverpool",
    h1After: "Hospitality & Retail",
    quickAnswer:
      "DEVSYNX helps Liverpool hotels, restaurants, bars, tour operators, venues and independent shops get found by the visitors and locals searching for them. We tidy up your Google Business Profile, build pages around how people plan a trip or a night out, set up a reviews routine and fix the technical side of your site, for a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, and keeps UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Liverpool business.",
    introTag: "Liverpool",
    introTitle: "A City Where Visitors Search Before They Arrive",
    intro: [
      "Liverpool draws people for football, music, the waterfront, concerts at its arenas and a busy calendar of events, alongside a large student population. Most of those visitors decide where to eat, stay and go before they arrive, and they decide on their phones: 'restaurants near Albert Dock', 'hotels near Anfield', 'things to do in Liverpool this weekend', 'bars on Bold Street'.",
      "For a hospitality or leisure business, those searches are won mostly in Google's map results and in the first few organic listings. The deciding factors are a complete and active Business Profile, plenty of recent reviews, photos that show what the place is really like, and a website that loads fast on a phone and makes booking easy. Big booking platforms and listing sites take the rest, and they charge commission for every guest they send.",
      "Our work is to win more of that demand directly. We look at what people actually search around your location and calendar, make your profile and pages answer those searches, and make sure a visitor can book, reserve or buy without friction.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Liverpool Businesses",
      cards: [
        { icon: "📍", title: "Map Results", text: "Business Profile categories, opening hours for event days, menus, attributes, photos and weekly posts." },
        { icon: "📅", title: "Event & Season Pages", text: "Pages for match days, concerts, graduation weeks and peak weekends, published ahead of the searches." },
        { icon: "⭐", title: "Reviews That Keep Coming", text: "A simple routine that asks every happy guest for a review, plus a reply to every review you receive." },
        { icon: "🛒", title: "Direct Bookings", text: "Fast mobile pages, clear booking buttons and tracking so you can see which searches bring guests." },
      ],
    },
    guideTitle: "How We Run SEO for Liverpool Hospitality and Retail",
    guide: [
      {
        heading: "Plan around the calendar, not just the keyword",
        content:
          "Searches in Liverpool rise and fall with the fixture list, concert dates, university terms and holidays. A hotel near the stadiums, a bar near the arena or a restaurant on the waterfront can predict most of its busiest weeks months ahead. We build a simple content calendar so the right page or Business Profile post is live a few weeks before each peak, when people start planning.",
      },
      {
        heading: "Make the Business Profile do the selling",
        content:
          "For 'near me' and 'near [landmark]' searches, the map pack often decides the outcome before anyone visits a website. We choose the right primary and secondary categories, keep holiday and event-day hours accurate, add menus, services and booking links, and replace stock images with real photos of rooms, dishes and spaces. Small details such as wheelchair access, outdoor seating or group bookings appear as attributes that help you match more searches.",
      },
      {
        heading: "Answer the questions visitors ask",
        content:
          "People planning a trip want practical answers: how far it is from Lime Street station, whether there is parking, if you take large groups, whether children or dogs are welcome, and what is nearby. Pages that answer these clearly rank better and convert better, and they are also the kind of content AI assistants quote when someone asks for a recommendation.",
      },
      {
        heading: "Reduce reliance on booking platforms",
        content:
          "Third-party platforms are useful, but every booking they send costs commission. When your own site ranks for your name plus searches such as 'boutique hotel Liverpool city centre' or 'private dining Liverpool', more guests book directly. We make sure your brand searches lead to your own site, your booking engine is linked properly, and your rates and availability are easy to find.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Liverpool. We hold calls in UK hours, share a log of every change, and send a monthly report from your own Google accounts showing calls, direction requests, website visits and bookings where they can be tracked.",
      },
    ],
    servicesTitle: "SEO Services for Liverpool",
    services: [
      { icon: "📍", title: "Google Business Profile", text: "Set-up, categories, posts, photos and review replies." },
      { icon: "🍽", title: "Hospitality SEO", text: "Hotels, restaurants, bars, tours and venues." },
      { icon: "🛍", title: "Retail & E-commerce SEO", text: "Independent shops and online stores." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, mobile, schema and indexing fixes." },
      { icon: "🖥", title: "Booking-Ready Websites", text: "Fast sites with clear booking and enquiry paths.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear answers that AI assistants can recommend.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SEO, Retail and Booking Projects",
    caseStudyIds: ["doughi", "progenius-students-seo", "rankmora", "productboxeswholesale", "spicify-app", "acutepharmacy"],
    pricingTitle: "SEO Plans for Liverpool Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free check of your profile and website. Three-month minimum, then month to month.",
    pricing: [
      ["Profile & Reviews", "3 – 6 months", "Small fixed monthly fee in GBP", "Business Profile set-up and posts, review routine and replies, photo plan"],
      ["Hospitality & Retail SEO", "4 – 9 months", "Monthly fee in GBP", "Profile work plus event and service pages, technical fixes, booking tracking"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Liverpool and Merseyside",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely trade.",
    areas: ["Liverpool City Centre", "Albert Dock", "Baltic Triangle", "Ropewalks", "Bold Street", "Anfield", "Allerton", "Woolton", "Crosby", "Southport", "Birkenhead", "Wirral", "St Helens", "Knowsley"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "How can a Liverpool restaurant or hotel get into the Google map results?", answer: "Choose the right categories, keep hours accurate including event days, add real photos, menus and booking links, post regularly and build a steady flow of recent reviews. Distance to the searcher also matters, so the profile has to be complete to win when you are not the closest." },
      { question: "Can SEO reduce our booking platform commission?", answer: "It can reduce how much you rely on platforms. When your own site ranks for your name and for searches like 'boutique hotel Liverpool city centre', more guests book directly instead of through a third party." },
      { question: "How much does SEO cost for a Liverpool business?", answer: "A fixed monthly fee in GBP, with a small plan for profile and reviews only. You get the figure in writing after a free check of your profile and site." },
      { question: "Do you write content about local events?", answer: "Yes, where it helps your guests: match-day and concert pages, seasonal menus and offers, and guides to what is nearby. We only publish what is accurate and useful." },
      { question: "Are you based in Liverpool?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Liverpool office." },
    ],
    ctaTitle: "Get a free check of your Google presence",
  },

  /* ---------------- Edinburgh ---------------- */
  {
    ...base,
    slug: "seo-agency-edinburgh",
    path: "/seo-agency-edinburgh/",
    navLabel: "SEO Agency Edinburgh",
    metaTitle: "SEO Agency Edinburgh | SEO for Tech & Startups",
    metaDescription:
      "SEO for Edinburgh tech companies, startups and B2B firms: technical SEO, product and comparison pages, content that wins demos, and AI search visibility. GBP fee.",
    keywords: ["seo agency edinburgh", "seo edinburgh", "seo company edinburgh", "seo services edinburgh", "saas seo edinburgh", "b2b seo scotland"],
    placeLabel: "Edinburgh",
    areaServed: ["Edinburgh", "Leith", "Livingston", "Midlothian", "Scotland"],
    breadcrumbs: crumbs("SEO Agency Edinburgh", "/seo-agency-edinburgh/"),
    badge: "SEO for Scottish tech firms",
    h1Before: "SEO Agency for",
    h1Highlight: "Edinburgh",
    h1After: "Tech & B2B Companies",
    quickAnswer:
      "DEVSYNX provides SEO for Edinburgh software companies, startups and B2B firms. We fix the technical issues common on product sites built with JavaScript frameworks, build the product, use-case and comparison pages that buyers search before booking a demo, and make your content clear enough to be cited in AI answers. You pay a fixed monthly fee in GBP. Our team is a software house in Rawalpindi, Pakistan, working UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like to talk about SEO for our Edinburgh company.",
    introTag: "Edinburgh",
    introTitle: "Selling Software to Buyers Who Research Alone",
    intro: [
      "Edinburgh has one of the UK's strongest tech scenes outside London, built on its universities, fintech and data companies, and a steady stream of startups. Many of these businesses sell to customers across the UK, Europe and North America, so their SEO is not local at all: it is about being found by a buyer in another country who is comparing tools.",
      "B2B buyers now do most of their research before they speak to anyone. They search for the problem, then for categories of tool, then for comparisons and alternatives, and increasingly they ask AI assistants for a shortlist. A product site that only has a homepage, a features page and a pricing page misses almost all of those searches.",
      "Because DEVSYNX is a software house as well as an SEO team, we understand how product sites are built. We can work directly in your Next.js, React or headless CMS codebase, or alongside your developers, to fix rendering, speed and indexing problems that marketing teams often cannot change on their own.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "SEO Built for Product Companies",
      cards: [
        { icon: "⚙", title: "Technical SEO for Modern Stacks", text: "Server rendering, routing, canonical tags, sitemaps and Core Web Vitals on React, Next.js and headless sites." },
        { icon: "📄", title: "Use-Case & Industry Pages", text: "One page per job your product does and per industry you sell to, written around real buyer searches." },
        { icon: "⚖", title: "Comparison & Alternative Pages", text: "Honest 'X vs Y' and 'alternatives to' pages that capture buyers late in their research." },
        { icon: "🤖", title: "AI Answer Visibility", text: "Clear definitions, specs and FAQs so AI assistants can understand and cite your product." },
      ],
    },
    guideTitle: "How We Run SEO for Edinburgh Tech Companies",
    guide: [
      {
        heading: "Fix what blocks Google from your product site",
        content:
          "Many startup sites are built as single-page apps or on frameworks where content appears only after JavaScript runs. Google can render JavaScript, but slowly and not always completely, so pages can go unindexed or show the wrong title. We check what Google actually sees, move important content to server-rendered or static pages, and clean up canonical tags, redirects and sitemaps. We can make the changes ourselves in your repository if you want us to.",
      },
      {
        heading: "Map content to the buying journey",
        content:
          "We group searches by stage: the problem ('how to reconcile multi-currency payments'), the category ('expense management software for startups'), the comparison ('Tool A vs Tool B') and the brand. Each stage gets the right type of page, linked so a reader can move from learning to evaluating to booking a demo. That is how SEO turns into pipeline rather than just traffic.",
      },
      {
        heading: "Write with your product experts",
        content:
          "Generic articles do not convince technical buyers. We interview your founders, engineers or product managers, use real screenshots and examples, and publish under their names. That gives the content the experience and expertise Google looks for and gives buyers a reason to trust it.",
      },
      {
        heading: "Measure demos, not just visits",
        content:
          "We connect Search Console, analytics and your CRM or demo form so each month's report shows which pages and searches produced sign-ups, trials or demo requests. That tells you where to spend the next month's effort.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Edinburgh. We join your planning calls in UK hours, work in your tools such as GitHub, Notion or Jira, and keep a shared log of every change.",
      },
    ],
    servicesTitle: "SEO Services for Edinburgh",
    services: [
      { icon: "⚙", title: "Technical SEO", text: "Rendering, speed, indexing and migrations on modern stacks." },
      { icon: "📄", title: "SaaS & B2B Content", text: "Use-case, industry and comparison pages." },
      { icon: "🌍", title: "International SEO", text: "Targeting UK, EU and US buyers from one site." },
      { icon: "🔗", title: "Digital PR & Links", text: "Data stories and expert comment that earn links." },
      { icon: "💻", title: "Product Site Builds", text: "Fast Next.js marketing sites and docs.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Structured content that AI assistants cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SaaS, Product and SEO Work",
    caseStudyIds: ["rankmora", "progenius-students-seo", "quickdoctor-ie", "mdt-control", "spicify-app", "doughi"],
    pricingTitle: "SEO Plans for Edinburgh Companies",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Development work on your codebase can be included or quoted separately.",
    pricing: [
      ["Startup SEO", "4 – 9 months", "Monthly fee in GBP", "Technical fixes, use-case and comparison pages, monthly content, reporting"],
      ["Scale-up SEO", "6 – 12 months", "Monthly fee in GBP", "Everything above plus international targeting, digital PR and CRM-linked reporting"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Rendering and indexing audit, prioritised fixes, walkthrough with your developers"],
    ],
    areasTitle: "Areas Across Edinburgh and the Lothians",
    areasNote: "Remote SEO for companies in Edinburgh and across Scotland, selling locally or worldwide.",
    areas: ["Edinburgh City Centre", "Old Town", "New Town", "Leith", "Haymarket", "Quartermile", "Fountainbridge", "Edinburgh Park", "South Gyle", "Musselburgh", "Livingston", "Dalkeith", "Dunfermline", "Glasgow"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-glasgow/", label: "SEO Agency Glasgow" },
      { href: "/web-design-edinburgh/", label: "Web Design Edinburgh" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Can Google index a React or Next.js website properly?", answer: "Yes, if it is set up correctly. Content that appears only after JavaScript runs can be indexed late or incompletely, so we make sure key pages are server-rendered or static, with correct titles, canonical tags and sitemaps." },
      { question: "Should a startup write comparison pages about competitors?", answer: "Yes, if they are honest. Buyers search 'X vs Y' and 'alternatives to X' late in their research, so fair comparison pages often bring some of the highest-intent visits a product site gets." },
      { question: "Can you work directly in our codebase?", answer: "Yes. DEVSYNX is a software house, so we can make SEO changes in your repository through pull requests, or work alongside your own developers." },
      { question: "How much does SEO cost for an Edinburgh tech company?", answer: "A fixed monthly fee in GBP depending on the size of the site, the markets you target and how much content is needed. You get the figure in writing after a free audit." },
      { question: "Are you based in Edinburgh?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim an Edinburgh office." },
    ],
    ctaTitle: "Get a free SEO audit for your product site",
  },

  /* ---------------- Belfast ---------------- */
  {
    ...base,
    slug: "seo-agency-belfast",
    path: "/seo-agency-belfast/",
    navLabel: "SEO Agency Belfast",
    metaTitle: "SEO Agency Belfast | SEO for UK & Ireland Markets",
    metaDescription:
      "SEO for Belfast and Northern Ireland businesses selling into both the UK and Ireland: one site, two markets, GBP and EUR, local SEO and technical fixes.",
    keywords: ["seo agency belfast", "seo belfast", "seo company belfast", "seo services belfast", "seo northern ireland", "local seo belfast"],
    placeLabel: "Belfast",
    areaServed: ["Belfast", "Lisburn", "Newry", "Derry", "Northern Ireland"],
    breadcrumbs: crumbs("SEO Agency Belfast", "/seo-agency-belfast/"),
    badge: "SEO for UK and Irish customers",
    h1Before: "SEO Agency for",
    h1Highlight: "Belfast",
    h1After: "Businesses",
    quickAnswer:
      "DEVSYNX helps Belfast and Northern Ireland businesses rank with customers on both sides of the border and across Great Britain. We set up your site and Google profiles so they serve UK and Irish searchers correctly, with the right currency, delivery and contact details for each, and we handle local SEO, content and technical fixes for a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Belfast business.",
    introTag: "Belfast",
    introTitle: "One Business, Two Markets",
    intro: [
      "A Belfast business often sells to three audiences at once: customers in Northern Ireland, customers in the Republic of Ireland, and customers in Great Britain. They search on different versions of Google, pay in different currencies, expect different delivery terms and sometimes use different words for the same thing.",
      "Many Northern Irish websites are set up for only one of those audiences, usually by accident. Prices appear only in sterling, delivery pages say nothing about the Republic, the Business Profile lists a single service area, and Google shows the site mainly to searchers in Northern Ireland. Customers in Dublin or Manchester who would happily buy never find it.",
      "We look at where your customers actually are, then set the site, content and profiles up to reach each group properly. For local service businesses that means strong local SEO across Belfast and the surrounding towns. For e-commerce, B2B and professional firms it often means deliberately targeting Ireland and Great Britain as well.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Belfast Businesses",
      cards: [
        { icon: "🌍", title: "UK and Ireland Targeting", text: "Clear currency, delivery and contact details for each market, and the right technical signals so Google shows the right pages." },
        { icon: "📍", title: "Local SEO in Northern Ireland", text: "Business Profile, reviews and pages for the towns and counties you really serve." },
        { icon: "🛒", title: "Cross-Border E-commerce", text: "Product and delivery pages that answer the questions customers in both markets ask." },
        { icon: "🔍", title: "Technical SEO", text: "Speed, indexing, schema and clean structure so every page can rank." },
      ],
    },
    guideTitle: "How We Run SEO for Belfast Businesses",
    guide: [
      {
        heading: "Decide which markets each page is for",
        content:
          "Not every page needs to target every market. A plumber in Lisburn needs local searches; an online retailer in Belfast may sell more in Dublin and Glasgow than in Belfast itself. We start by checking where your sales and enquiries come from and where your Search Console impressions are, then agree which pages target Northern Ireland, which target the Republic, and which target the whole of the UK.",
      },
      {
        heading: "Make prices, delivery and contact details clear",
        content:
          "Irish customers want to see euro prices, delivery times and costs to the Republic, and return terms that apply to them. Customers in Great Britain want to know delivery is UK-wide. Showing this clearly helps people buy and also helps Google understand who the page serves. Where it makes sense, we set up separate sections or pages for each market with correct hreflang tags, rather than duplicating the whole site.",
      },
      {
        heading: "Local SEO across Belfast and the six counties",
        content:
          "For businesses that serve customers locally, the Google Business Profile does most of the work: correct categories, service areas such as Belfast, Lisburn, Newtownabbey and Bangor, photos of real work, regular posts and a steady flow of reviews. We set it up, manage it monthly and build website pages only for the places you genuinely cover.",
      },
      {
        heading: "Content that reflects local terms",
        content:
          "Searchers in Northern Ireland, the Republic and Great Britain sometimes describe the same need differently, and regulations, grants and terms can differ too. We check the real search terms in each market and write content that uses the words your customers use, without pretending to be local where you are not.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Belfast. We keep UK hours for calls, share a log of every change, and send a monthly report from your own Google accounts showing results for each market you target.",
      },
    ],
    servicesTitle: "SEO Services for Belfast",
    services: [
      { icon: "📍", title: "Local SEO", text: "Business Profile, reviews and town pages across Northern Ireland." },
      { icon: "🌍", title: "UK & Ireland SEO", text: "Market targeting, hreflang and cross-border content." },
      { icon: "🛒", title: "E-commerce SEO", text: "Shopify and WooCommerce stores selling into both markets." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, schema, indexing and migrations." },
      { icon: "🖥", title: "Website Builds", text: "Fast sites with multi-currency checkout.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear answers that AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SEO, E-commerce and Irish Projects",
    caseStudyIds: ["quickdoctor-ie", "doughi", "productboxeswholesale", "progenius-students-seo", "rankmora", "acutepharmacy"],
    pricingTitle: "SEO Plans for Belfast Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews, town pages, technical fixes"],
      ["UK & Ireland SEO", "6 – 12 months", "Monthly fee in GBP", "Market targeting, hreflang, cross-border content and links"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Belfast and Northern Ireland",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely work.",
    areas: ["Belfast City Centre", "Titanic Quarter", "Cathedral Quarter", "Lisburn", "Newtownabbey", "Bangor", "Holywood", "Carrickfergus", "Antrim", "Newry", "Armagh", "Derry", "Coleraine", "Dublin"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-dublin/", label: "SEO Agency Dublin" },
      { href: "/seo-agency-glasgow/", label: "SEO Agency Glasgow" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Can one website rank in both Northern Ireland and the Republic of Ireland?", answer: "Yes. Show clear prices, delivery and contact details for each market, and where needed use separate sections with hreflang tags so Google shows the right version to each searcher." },
      { question: "Should I show prices in euro as well as sterling?", answer: "If you sell to customers in the Republic, yes. Euro prices and clear delivery terms make buying easier and help Google understand the page serves Irish customers." },
      { question: "How much does SEO cost for a Belfast business?", answer: "A fixed monthly fee in GBP depending on the number of markets and the size of your site. You get the figure in writing after a free audit." },
      { question: "Do you work with service businesses as well as online shops?", answer: "Yes. Local service firms mostly need Business Profile work, reviews and town pages; online shops and B2B firms usually need wider UK and Ireland targeting." },
      { question: "Are you based in Belfast?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Northern Ireland office." },
    ],
    ctaTitle: "Get a free SEO audit for your business",
  },

  /* ---------------- Dublin ---------------- */
  {
    ...base,
    slug: "seo-agency-dublin",
    path: "/seo-agency-dublin/",
    navLabel: "SEO Agency Dublin",
    metaTitle: "SEO Agency Dublin | SEO Services Ireland",
    metaDescription:
      "SEO for Dublin and Irish businesses: technical SEO, local SEO across Ireland, healthcare and professional services content, GDPR-aware tracking. Fixed EUR fee.",
    keywords: ["seo agency dublin", "seo dublin", "seo company dublin", "seo services dublin", "seo services ireland", "seo company ireland", "seo agency ireland", "seo cork"],
    placeLabel: "Dublin",
    areaServed: ["Dublin", "Cork", "Galway", "Limerick", "Ireland"],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Europe", path: "/europe/" },
      { name: "SEO Agency Dublin", path: "/seo-agency-dublin/" },
    ],
    pricingColumns: ["Plan", "Typical Timeframe", "How It's Priced", "What's Included"],
    badge: "SEO for Irish businesses",
    h1Before: "SEO Agency for",
    h1Highlight: "Dublin",
    h1After: "& Ireland",
    quickAnswer:
      "DEVSYNX provides SEO for businesses in Dublin and across Ireland, including Cork, Galway and Limerick. We fix technical problems, build pages around what Irish customers search on Google, handle local SEO and set up GDPR-aware tracking, for a fixed monthly fee in euro. We have built an Irish telehealth platform, QuickDoctor, so we know the trust and privacy standards Irish users expect. Our team works remotely from Rawalpindi, Pakistan, on Irish business hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my business in Ireland.",
    introTag: "Dublin",
    introTitle: "Ranking in Ireland Is Not the Same as Ranking in the UK",
    intro: [
      "Irish customers search on Google with Irish results: Irish businesses, .ie domains, Irish directories and Irish news sites. A site that ranks well in the UK can still be almost invisible in Ireland if it shows only sterling prices, has no Irish address or service areas, and is linked to mainly from British websites. The reverse is also true for Irish companies trying to sell into the UK.",
      "Dublin itself is a competitive search market. Many large technology, pharmaceutical and financial companies have their European headquarters in the city, so agencies, recruiters, consultancies and B2B suppliers all compete for the same searches. Outside Dublin, competition in Cork, Galway and Limerick is usually lower, and a well-built local presence can win quickly.",
      "We build SEO around the Irish market specifically: euro pricing, Irish terms and regulations, Irish directories and publications for links, and local SEO for the counties you serve. Because the Irish Data Protection Commission is the lead GDPR regulator for many large tech firms, Irish users and businesses are also more alert to privacy, so we set up analytics and consent properly from the start.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Irish Businesses",
      cards: [
        { icon: "🌍", title: "Irish Market Targeting", text: "Euro prices, Irish contact details and service areas, .ie or Irish-section set-up, and Irish search terms." },
        { icon: "🩺", title: "Healthcare & Professional SEO", text: "Expert-reviewed content for clinics, telehealth, legal and financial firms, where Google is strictest." },
        { icon: "📍", title: "Local SEO Across Ireland", text: "Business Profiles, reviews and pages for Dublin areas and towns across the country." },
        { icon: "🔒", title: "GDPR-Aware Tracking", text: "Consent-respecting analytics and conversion tracking that still shows which searches bring enquiries." },
      ],
    },
    guideTitle: "How We Run SEO for Dublin and Irish Businesses",
    guide: [
      {
        heading: "Make Google see you as an Irish business",
        content:
          "Google decides which country a site serves from many signals: the domain, the language and spelling, the currency, the address and phone details, the service areas on the Business Profile and the sites that link to it. We check each one and fix the gaps, whether that means moving content to a .ie domain, adding an Irish section with hreflang, or simply making euro pricing and Irish delivery terms visible.",
      },
      {
        heading: "Target the searches Irish customers use",
        content:
          "Irish searchers often use different terms from British ones, and many services depend on Irish rules: tax, planning, health insurance, employment and grants all differ. Content written for the UK and lightly edited rarely ranks in Ireland. We research Irish search terms and write pages that reflect the Irish situation, checked by your team for accuracy.",
      },
      {
        heading: "Healthcare and trust-sensitive sectors",
        content:
          "We built QuickDoctor, an Irish online doctor and prescription platform, so we understand the standard of clarity and trust that healthcare pages need. For clinics, pharmacies, telehealth services and professional firms, we publish content reviewed by qualified staff, show credentials and registrations clearly, and mark them up with structured data so Google can connect the content to real experts.",
      },
      {
        heading: "Local SEO beyond Dublin",
        content:
          "Searches such as 'SEO Cork' or 'accountant Galway' are often far less competitive than their Dublin equivalents. If you serve customers around the country, we build a strong Business Profile for each real location, a steady review routine and pages for the counties and towns you genuinely cover. We do not create pages for places you do not serve.",
      },
      {
        heading: "Working with a remote team",
        content:
          "Our team is in Rawalpindi, Pakistan, 4 to 5 hours ahead of Dublin, so your morning is our afternoon. We hold calls in Irish business hours, share a log of every change, and send a monthly report from your own Google accounts. You own every account and every page we create.",
      },
    ],
    servicesTitle: "SEO Services in Ireland",
    services: [
      { icon: "🔍", title: "Technical SEO", text: "Speed, indexing, schema, migrations and domain moves." },
      { icon: "📍", title: "Local SEO", text: "Business Profiles and reviews in Dublin, Cork, Galway and beyond." },
      { icon: "🩺", title: "Healthcare SEO", text: "Clinics, pharmacies and telehealth services." },
      { icon: "🛒", title: "E-commerce SEO", text: "Irish online stores and cross-border sellers." },
      { icon: "🖥", title: "Website Builds", text: "Fast, GDPR-ready websites.", href: "/europe/", linkLabel: "Services Across Europe" },
      { icon: "🤖", title: "AI Search Visibility", text: "Content AI assistants can understand and cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "Irish, Healthcare and SEO Projects",
    caseStudyIds: ["quickdoctor-ie", "acutepharmacy", "progenius-students-seo", "rankmora", "doughi", "mdt-control"],
    pricingTitle: "SEO Plans for Irish Businesses",
    pricingNote: "Fixed monthly fees in EUR, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in EUR", "Business Profile, reviews, area pages, technical fixes"],
      ["Growth SEO", "6 – 12 months", "Monthly fee in EUR", "Irish market targeting, content plan, links from Irish sites, conversion tracking"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price in EUR", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas We Cover in Ireland",
    areasNote: "Remote SEO for businesses anywhere in Ireland; local pages only for areas you genuinely serve.",
    areas: ["Dublin City Centre", "Docklands", "Sandyford", "Dún Laoghaire", "Swords", "Tallaght", "Blanchardstown", "Bray", "Cork", "Galway", "Limerick", "Waterford", "Kilkenny", "Athlone"],
    related: [
      { href: "/europe/", label: "Services Across Europe" },
      { href: "/seo-agency-belfast/", label: "SEO Agency Belfast" },
      { href: "/web-development-dublin/", label: "Web Development Dublin" },
      { href: "/app-development-ireland/", label: "App Development Ireland" },
    ],
    faqs: [
      { question: "Do I need a .ie domain to rank in Ireland?", answer: "Not always, but it helps. A .ie domain is a strong signal that the site serves Irish customers. A .com can also rank in Ireland if it shows euro prices, Irish contact details and Irish service areas, and is linked to by Irish websites." },
      { question: "How much does SEO cost in Ireland with DEVSYNX?", answer: "A fixed monthly fee in euro based on the size of your site and how competitive your sector is. You get the figure in writing after a free audit. Because our team is in Pakistan, it is usually well below Dublin agency retainers." },
      { question: "Is it easier to rank in Cork or Galway than in Dublin?", answer: "Usually, yes. Local searches outside Dublin tend to have fewer strong competitors, so a complete Business Profile, good reviews and a clear local page can reach the top results faster." },
      { question: "Is your tracking GDPR compliant?", answer: "We set up analytics and conversion tracking with a proper consent banner and only the data you need, so you can measure results without breaching GDPR." },
      { question: "Are you based in Dublin?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in Irish business hours. We do not claim an Irish office." },
    ],
    ctaTitle: "Get a free SEO audit for your Irish business",
  },
  /* ---------------- Newcastle ---------------- */
  {
    ...base,
    slug: "seo-agency-newcastle",
    path: "/seo-agency-newcastle/",
    navLabel: "SEO Agency Newcastle",
    metaTitle: "SEO Agency Newcastle | B2B & Industrial SEO",
    metaDescription:
      "SEO for Newcastle and North East manufacturers, engineering firms and B2B suppliers: product and capability pages, technical SEO and enquiry tracking. Fixed GBP fee.",
    keywords: ["seo agency newcastle", "seo newcastle", "seo company newcastle", "seo services newcastle", "b2b seo north east", "industrial seo uk"],
    placeLabel: "Newcastle",
    areaServed: ["Newcastle upon Tyne", "Gateshead", "Sunderland", "Tyne and Wear", "North East England"],
    breadcrumbs: crumbs("SEO Agency Newcastle", "/seo-agency-newcastle/"),
    badge: "SEO for North East industry",
    h1Before: "SEO Agency for",
    h1Highlight: "Newcastle",
    h1After: "B2B & Industrial Firms",
    quickAnswer:
      "DEVSYNX provides SEO for Newcastle and North East manufacturers, engineering companies, industrial suppliers and other B2B firms. We turn technical capabilities into pages that buyers and engineers search for, fix the technical problems common on older industrial websites, and track which searches lead to quote requests. You pay a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like to discuss SEO for our North East business.",
    introTag: "Newcastle",
    introTitle: "Buyers Search for Capabilities, Not Company Names",
    intro: [
      "The North East has a long industrial history and a strong base of manufacturers, fabricators, engineering consultancies, energy and offshore suppliers, and specialist service firms. Many of them sell to buyers across the UK and abroad, yet their websites were built years ago as online brochures, with a few pages about the company and a list of industries served.",
      "Procurement teams and engineers rarely search for a supplier's name. They search for what they need: 'stainless steel fabrication North East', 'CNC machining 5-axis UK', 'control panel manufacturer', 'ATEX certified enclosures'. If the website has no page that describes that capability in detail, with materials, tolerances, certifications and examples, it will not appear, however good the company is.",
      "We help industrial and B2B firms put that knowledge on the page. We interview your engineers or estimators, document each capability properly, and build the technical foundations so Google can crawl and understand the site. We have built software for industrial clients, including MDT Control Systems in Germany, so we are comfortable with technical subject matter.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "SEO Built for B2B and Industrial Buyers",
      cards: [
        { icon: "⚙", title: "Capability Pages", text: "One detailed page per process, product or service, with specifications, materials, standards and photos of real work." },
        { icon: "📄", title: "Technical Documents", text: "Datasheets, case studies and certifications presented so Google indexes them and buyers can find them." },
        { icon: "🔍", title: "Legacy Site Fixes", text: "Slow pages, missing titles, duplicate content and PDFs that hide your best information from search." },
        { icon: "📈", title: "Quote Tracking", text: "Forms and calls tracked back to the searches and pages that produced them." },
      ],
    },
    guideTitle: "How We Run SEO for North East B2B Firms",
    guide: [
      {
        heading: "Turn what you do into searchable pages",
        content:
          "We start with a list of everything you make, machine, test, install or service, then check how buyers search for each one. Each important capability gets its own page covering what it is, the materials and sizes you handle, tolerances or standards you meet, industries that use it, typical lead times and photos of real jobs. These pages bring in buyers who are already looking for exactly what you do.",
      },
      {
        heading: "Get your expertise out of PDFs",
        content:
          "Industrial websites often keep their most useful information in PDF brochures and datasheets. Google can read PDFs, but they rank poorly and give visitors no clear way to enquire. We move the key content into proper web pages, keep the PDFs as downloads, and add structured data so search engines understand your products and organisation.",
      },
      {
        heading: "Fix the technical basics",
        content:
          "Older sites built on outdated platforms often have slow pages, broken links, missing or repeated titles, and no mobile layout. Buyers increasingly research on phones, even for industrial purchases. We audit the site, fix the problems in priority order, or recommend a rebuild if the platform cannot be fixed economically.",
      },
      {
        heading: "Show the trust signals buyers check",
        content:
          "B2B buyers look for certifications such as ISO 9001, industry accreditations, health and safety records, years in business and examples of similar work. We make sure these are visible, accurate and consistent across your site and directory listings, so both buyers and Google see a credible supplier.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Newcastle. Interviews with your engineers take place by video call in UK hours, drafts are sent for technical review, and you receive a monthly report on enquiries, rankings and traffic from your own Google accounts.",
      },
    ],
    servicesTitle: "SEO Services for Newcastle",
    services: [
      { icon: "⚙", title: "Industrial SEO", text: "Capability, product and sector pages for manufacturers." },
      { icon: "🏢", title: "B2B SEO", text: "Professional and technical services firms." },
      { icon: "🔍", title: "Technical SEO", text: "Audits, speed, indexing and migrations." },
      { icon: "📍", title: "Local SEO", text: "Business Profile and reviews for North East customers." },
      { icon: "🖥", title: "Website Rebuilds", text: "Modern sites for industrial firms.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Automation", text: "Automate quotes and order handling.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
    ],
    caseStudiesTitle: "Industrial, B2B and SEO Work",
    caseStudyIds: ["mdt-control", "productboxeswholesale", "contractor-leads", "progenius-students-seo", "rankmora", "qualified-leads-x"],
    pricingTitle: "SEO Plans for North East Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["B2B SEO", "6 – 12 months", "Monthly fee in GBP", "Capability pages, technical fixes, trust signals, quote tracking, monthly content"],
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews and North East area pages"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across the North East",
    areasNote: "Remote SEO for businesses across Tyne and Wear, Northumberland, Durham and Teesside.",
    areas: ["Newcastle City Centre", "Quayside", "Gateshead", "Team Valley", "North Shields", "South Shields", "Sunderland", "Washington", "Cramlington", "Durham", "Hexham", "Middlesbrough", "Stockton-on-Tees", "Darlington"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/seo-agency-edinburgh/", label: "SEO Agency Edinburgh" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Does SEO work for manufacturers and engineering firms?", answer: "Yes. Buyers and engineers search for specific capabilities, materials and standards. Detailed pages for each capability regularly bring in enquiries from buyers who were not aware of the company before." },
      { question: "Our best information is in PDF brochures. Is that a problem?", answer: "Often, yes. PDFs rank poorly and have no clear enquiry path. We move the key content into web pages and keep the PDFs as downloads." },
      { question: "How much does SEO cost for a Newcastle business?", answer: "A fixed monthly fee in GBP depending on the number of capabilities, the size of the site and how competitive your sector is. You get the figure in writing after a free audit." },
      { question: "Will our engineers need to write content?", answer: "No. We interview them for 30 minutes per topic, write the drafts and ask them only to check technical accuracy." },
      { question: "Are you based in Newcastle?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a North East office." },
    ],
    ctaTitle: "Get a free SEO audit for your business",
  },

  /* ---------------- Cardiff ---------------- */
  {
    ...base,
    slug: "seo-agency-cardiff",
    path: "/seo-agency-cardiff/",
    navLabel: "SEO Agency Cardiff",
    metaTitle: "SEO Agency Cardiff | Bilingual & Local SEO Wales",
    metaDescription:
      "SEO for Cardiff and Welsh businesses: bilingual Welsh and English websites set up correctly for Google, local SEO across South Wales and technical fixes. GBP fee.",
    keywords: ["seo agency cardiff", "seo cardiff", "seo company cardiff", "seo services cardiff", "seo wales", "bilingual seo wales"],
    placeLabel: "Cardiff",
    areaServed: ["Cardiff", "Newport", "Swansea", "Vale of Glamorgan", "Wales"],
    breadcrumbs: crumbs("SEO Agency Cardiff", "/seo-agency-cardiff/"),
    badge: "SEO for Welsh businesses",
    h1Before: "SEO Agency for",
    h1Highlight: "Cardiff",
    h1After: "& South Wales",
    quickAnswer:
      "DEVSYNX provides SEO for Cardiff and South Wales businesses, including organisations that publish in both Welsh and English. We set bilingual sites up so Google shows the right language to each searcher, handle local SEO across Cardiff, Newport, Swansea and the Valleys, and fix the technical side, for a fixed monthly fee in GBP. Welsh-language text comes from you or your translator; we handle the structure and optimisation. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Cardiff business.",
    introTag: "Cardiff",
    introTitle: "Two Languages, One Website",
    intro: [
      "Cardiff is the capital of Wales and the centre of a busy South Wales economy: public bodies and their suppliers, universities, media and creative companies, professional firms, hospitality and a large number of small businesses across the Valleys and the coast. Many of these organisations publish in both Welsh and English, either because they are required to or because their customers expect it.",
      "Bilingual websites are often built in ways that confuse search engines. Welsh and English versions sit on the same URL and switch with a button, or the Welsh pages are missing language tags, or each language links only to the homepage of the other. Google then shows the wrong language, treats the two versions as duplicates, or ignores the Welsh content altogether.",
      "We fix that structure so each language can rank on its own. For businesses that publish only in English, we focus on local SEO across Cardiff and South Wales, with pages and profiles for the areas you really serve.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Welsh Businesses",
      cards: [
        { icon: "🌍", title: "Bilingual Site Structure", text: "Separate URLs for Welsh and English, correct language tags and hreflang, and language switchers that link page to page." },
        { icon: "📍", title: "Local SEO in South Wales", text: "Business Profiles, reviews and area pages for Cardiff, Newport, Swansea and the Valleys." },
        { icon: "🏢", title: "Public-Sector Suppliers", text: "Clear service, accreditation and case study pages that buyers and procurement teams look for." },
        { icon: "🔍", title: "Technical SEO", text: "Speed, accessibility, indexing and schema fixes." },
      ],
    },
    guideTitle: "How We Run SEO for Cardiff and Welsh Businesses",
    guide: [
      {
        heading: "Give each language its own address",
        content:
          "Google needs a separate URL for each language version of a page, for example /en/ and /cy/ sections or separate subdomains. Each page then declares its language and points to its translation with hreflang tags. Visitors who switch language should land on the same page in the other language, not the homepage. We audit how your site handles this now and restructure it if needed, with redirects so nothing is lost.",
      },
      {
        heading: "Research search terms in both languages",
        content:
          "People do search in Welsh, but volumes and wording differ from English, and many Welsh speakers search in English too. We check what searchers actually type for your services in each language and adjust titles and headings to match. Welsh-language text is written or checked by you or your translator; we never machine-translate content and publish it as final.",
      },
      {
        heading: "Local SEO across South Wales",
        content:
          "For businesses that serve local customers, the Google Business Profile is the most important page you have. We set the right categories and service areas, keep hours and services accurate, add photos of real work and set up a simple review routine. Where you have genuine work in several towns, such as Newport, Bridgend or Pontypridd, we build area pages with information specific to each.",
      },
      {
        heading: "Content for buyers and procurement teams",
        content:
          "Many Cardiff firms supply public bodies, universities or larger companies. Their buyers look for clear service descriptions, accreditations, policies, case studies and social value commitments. We make sure this information is easy to find, accurate and marked up so search engines understand it.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Cardiff. We hold calls in UK hours, share a log of every change, and send a monthly report from your own Google accounts, with results for each language where your site has both.",
      },
    ],
    servicesTitle: "SEO Services for Cardiff",
    services: [
      { icon: "🌍", title: "Bilingual SEO", text: "Welsh and English structure, hreflang and language tags." },
      { icon: "📍", title: "Local SEO", text: "Profiles, reviews and South Wales area pages." },
      { icon: "🔍", title: "Technical SEO", text: "Audits, speed, accessibility and schema." },
      { icon: "📝", title: "Content", text: "Service and case study pages in English, with your Welsh translations." },
      { icon: "🖥", title: "Website Builds", text: "Bilingual websites built correctly from day one.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear answers that AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "SEO and Website Projects",
    caseStudyIds: ["progenius-students-seo", "rankmora", "quickdoctor-ie", "doughi", "saviored", "acutepharmacy"],
    pricingTitle: "SEO Plans for Cardiff Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews, area pages, technical fixes"],
      ["Bilingual SEO", "4 – 9 months", "Monthly fee in GBP", "Language structure, hreflang, keyword research in both languages, content plan"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, including bilingual set-up, with prioritised fixes"],
    ],
    areasTitle: "Areas Across Cardiff and South Wales",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely work.",
    areas: ["Cardiff City Centre", "Cardiff Bay", "Canton", "Roath", "Llandaff", "Penarth", "Barry", "Newport", "Caerphilly", "Pontypridd", "Bridgend", "Swansea", "Merthyr Tydfil", "Cwmbran"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-bristol/", label: "SEO Agency Bristol" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "How should a bilingual Welsh and English website be set up for Google?", answer: "Each language needs its own URL, a language tag on every page and hreflang tags linking each page to its translation. The language switcher should go to the same page in the other language, not the homepage." },
      { question: "Do you write content in Welsh?", answer: "No. Welsh text comes from you or your translator. We handle the structure, keyword research and optimisation, and we never publish machine translation as final content." },
      { question: "How much does SEO cost for a Cardiff business?", answer: "A fixed monthly fee in GBP depending on the size of the site, the number of languages and how competitive your sector is. You get the figure in writing after a free audit." },
      { question: "Can you help us win more public-sector work?", answer: "SEO can make it easier for buyers to find and check you. We make service, accreditation and case study pages clear and complete, but tenders themselves are outside our work." },
      { question: "Are you based in Cardiff?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Welsh office." },
    ],
    ctaTitle: "Get a free SEO audit for your business",
  },

  /* ---------------- Nottingham ---------------- */
  {
    ...base,
    slug: "seo-agency-nottingham",
    path: "/seo-agency-nottingham/",
    navLabel: "SEO Agency Nottingham",
    metaTitle: "SEO Agency Nottingham | Healthcare & Clinic SEO",
    metaDescription:
      "SEO for Nottingham pharmacies, clinics, dentists and health businesses: expert-reviewed content, local SEO and booking tracking within advertising rules. GBP fee.",
    keywords: ["seo agency nottingham", "seo nottingham", "seo company nottingham", "seo services nottingham", "pharmacy seo uk", "clinic seo nottingham"],
    placeLabel: "Nottingham",
    areaServed: ["Nottingham", "Beeston", "West Bridgford", "Derby", "East Midlands"],
    breadcrumbs: crumbs("SEO Agency Nottingham", "/seo-agency-nottingham/"),
    badge: "SEO for health businesses",
    h1Before: "SEO Agency for",
    h1Highlight: "Nottingham",
    h1After: "Healthcare Businesses",
    quickAnswer:
      "DEVSYNX provides SEO for Nottingham and East Midlands pharmacies, clinics, dentists, physiotherapists, aesthetics practices and other health businesses. We build treatment and service pages reviewed by your clinicians, handle local SEO for each location, track bookings, and keep content within healthcare advertising rules. You pay a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for our clinic or pharmacy.",
    introTag: "Nottingham",
    introTitle: "Health Searches Need Trustworthy Answers",
    intro: [
      "The East Midlands has a large healthcare and life sciences sector, and Nottingham has a big community of independent pharmacies, dental practices, physiotherapy and sports clinics, private GPs, opticians and aesthetics clinics. Patients find most of them the same way: by searching for a symptom, a treatment or a service near them.",
      "Google is particularly careful with health searches. Its guidelines treat medical topics as areas where poor information can cause real harm, so it favours pages written or reviewed by qualified people, from businesses with clear credentials and good reputations. Generic, unattributed treatment pages copied from suppliers rarely rank, and health businesses also have to keep their content within advertising rules for medicines and treatments.",
      "We have built health platforms ourselves. We developed QuickDoctor, an Irish online doctor and prescription service, and ran healthcare SEO for Acute Pharmacy, a licensed US online pharmacy. We bring that understanding to SEO: accurate, clinician-reviewed pages, clear credentials, and local SEO that brings patients to each location.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "SEO Built for Health Businesses",
      cards: [
        { icon: "🩺", title: "Treatment & Service Pages", text: "One page per treatment or service, written in plain English and reviewed by your clinicians before publishing." },
        { icon: "🏥", title: "Credentials on Show", text: "Clinician profiles, registrations with bodies such as the GPhC, GDC or HCPC, and Person schema." },
        { icon: "📍", title: "Local SEO per Location", text: "Business Profiles, reviews and accurate services for each pharmacy or clinic." },
        { icon: "📅", title: "Booking Tracking", text: "Online bookings and calls tracked back to the pages and searches that brought them." },
      ],
    },
    guideTitle: "How We Run SEO for Nottingham Health Businesses",
    guide: [
      {
        heading: "Pages patients actually search for",
        content:
          "Patients search for their situation: 'travel vaccinations Nottingham', 'emergency dentist West Bridgford', 'sports massage Beeston', 'private blood test Nottingham'. We map your services to these searches and give each important one a page explaining what it involves, who it suits, how long it takes, what to expect afterwards and how to book.",
      },
      {
        heading: "Reviewed by your clinicians",
        content:
          "Every treatment page is checked by a qualified member of your team before it goes live and shows who reviewed it and when. This protects patients, meets the standard Google expects for health content, and gives patients more confidence to book. We schedule reviews so pages stay accurate when guidance changes.",
      },
      {
        heading: "Stay within advertising rules",
        content:
          "Prescription-only medicines cannot be promoted to the public in the UK, and claims about treatments must be accurate. We keep pages factual, focus on services and consultations rather than named prescription products, and send every page to you for sign-off, so your team can check it against the rules that apply to you.",
      },
      {
        heading: "Local SEO for every location",
        content:
          "For multi-site pharmacies and clinic groups, each location needs its own accurate Business Profile with the right services, opening hours and photos, plus reviews from its own patients. We set these up, manage them monthly and give your staff a simple way to ask happy patients for reviews within professional guidelines.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Nottingham. We hold calls in UK hours, send drafts for clinical review, and provide a monthly report on bookings, calls and rankings from your own Google accounts. We do not need access to patient records.",
      },
    ],
    servicesTitle: "SEO Services for Nottingham",
    services: [
      { icon: "💊", title: "Pharmacy SEO", text: "Service pages, travel clinics and local profiles." },
      { icon: "🩺", title: "Clinic & Dental SEO", text: "Treatment pages reviewed by clinicians." },
      { icon: "📍", title: "Local SEO", text: "Profiles and reviews for each location." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, accessibility, schema and indexing." },
      { icon: "🖥", title: "Healthcare Websites", text: "Booking-ready, accessible sites.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear health answers AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "Healthcare and SEO Projects",
    caseStudyIds: ["quickdoctor-ie", "acutepharmacy", "progenius-students-seo", "rankmora", "saviored", "doughi"],
    pricingTitle: "SEO Plans for Health Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Clinical review time from your team is the only input we need beyond sign-off.",
    pricing: [
      ["Single Location", "4 – 9 months", "Monthly fee in GBP", "Treatment pages, Business Profile, reviews, technical fixes, booking tracking"],
      ["Multi-Location Group", "6 – 12 months", "Monthly fee in GBP, by number of sites", "Everything above for each location, plus content plan and links"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Nottingham and the East Midlands",
    areasNote: "Remote SEO for health businesses in these areas; location pages only for sites you operate.",
    areas: ["Nottingham City Centre", "West Bridgford", "Beeston", "Arnold", "Carlton", "Hucknall", "Bulwell", "Clifton", "Long Eaton", "Mansfield", "Newark", "Derby", "Loughborough", "Leicester"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Why is SEO different for pharmacies and clinics?", answer: "Google applies stricter standards to health topics, so pages need clinician review, clear credentials and accurate information. Health businesses also have to follow advertising rules, so content must stay factual." },
      { question: "Can you promote prescription medicines on our website?", answer: "No. Prescription-only medicines cannot be advertised to the public in the UK. We focus on services and consultations and send every page to you for sign-off." },
      { question: "How much does SEO cost for a Nottingham clinic or pharmacy?", answer: "A fixed monthly fee in GBP depending on the number of services and locations. You get the figure in writing after a free audit." },
      { question: "Do you need access to patient data?", answer: "No. We work on the website, Business Profiles and analytics only. We never need patient records." },
      { question: "Are you based in Nottingham?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim an East Midlands office." },
    ],
    ctaTitle: "Get a free SEO audit for your practice",
  },

  /* ---------------- Southampton ---------------- */
  {
    ...base,
    slug: "seo-agency-southampton",
    path: "/seo-agency-southampton/",
    navLabel: "SEO Agency Southampton",
    metaTitle: "SEO Agency Southampton | Logistics & Marine SEO",
    metaDescription:
      "SEO for Southampton and Solent logistics, marine, freight and trade businesses: service and route pages, technical SEO and quote tracking. Fixed monthly GBP fee.",
    keywords: ["seo agency southampton", "seo southampton", "seo company southampton", "seo services southampton", "logistics seo uk", "marine business seo"],
    placeLabel: "Southampton",
    areaServed: ["Southampton", "Portsmouth", "Eastleigh", "Winchester", "Hampshire"],
    breadcrumbs: crumbs("SEO Agency Southampton", "/seo-agency-southampton/"),
    badge: "SEO for Solent businesses",
    h1Before: "SEO Agency for",
    h1Highlight: "Southampton",
    h1After: "& the Solent",
    quickAnswer:
      "DEVSYNX provides SEO for Southampton and Solent businesses, with a focus on logistics, freight, marine and trade services as well as local firms across Hampshire. We build service and route pages that match how shippers and boat owners search, fix technical problems and track which searches lead to quote requests, for a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Southampton business.",
    introTag: "Southampton",
    introTitle: "A Port Economy Searches Differently",
    intro: [
      "Southampton is one of the UK's major ports, with a busy container terminal, cruise terminals and a large cluster of marine and maritime businesses around the Solent. Around them sit freight forwarders, customs agents, hauliers, warehouses, boatyards, marine engineers, chandleries and yacht services, alongside the usual mix of local trades, retailers and professional firms across Hampshire.",
      "Customers of these businesses search in very specific ways. A shipper looks for 'freight forwarder Southampton to Jeddah', 'customs clearance Southampton port' or 'container haulage Hampshire'. A boat owner looks for 'outboard engine servicing Hamble', 'antifouling Southampton' or 'boat storage Solent'. Generic pages that simply say 'we offer logistics solutions' or 'marine services' do not match any of these searches.",
      "We build the specific pages these customers are looking for: one per service, route, vessel type or location you genuinely cover. We have built logistics and supply chain software, including a produce logistics platform for Egg Produce, so we understand how these businesses work and what their customers need to know before they ask for a quote.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Solent Businesses",
      cards: [
        { icon: "🚚", title: "Logistics & Freight", text: "Service, route, cargo type and customs pages that match how shippers search." },
        { icon: "🚢", title: "Marine Services", text: "Pages for repairs, servicing, storage and refits, by vessel type and marina." },
        { icon: "📍", title: "Local SEO in Hampshire", text: "Business Profiles, reviews and area pages for Southampton, Portsmouth and the Solent." },
        { icon: "📈", title: "Quote Tracking", text: "Forms and calls tracked back to the searches that produced them." },
      ],
    },
    guideTitle: "How We Run SEO for Southampton Businesses",
    guide: [
      {
        heading: "Match pages to specific services and routes",
        content:
          "We list every service you provide and, for logistics firms, the routes, cargo types and modes you handle. Then we check what customers search for and build pages for the combinations that have real demand and that you genuinely offer, such as a page for sea freight to the Gulf or for refrigerated haulage. Each page explains how the service works, typical transit or turnaround times, documents needed and how to get a quote.",
      },
      {
        heading: "Answer the questions that come before a quote",
        content:
          "Shippers want to know about customs, duties, insurance and transit times. Boat owners want to know about lift-out, storage, winter servicing and lead times in the busy season. Pages that answer these questions clearly rank better and bring in enquiries that are ready to proceed. We write these answers with your team so they reflect how you actually work.",
      },
      {
        heading: "Plan around seasons and peaks",
        content:
          "Marine businesses have a clear season: lift-outs and winter work in the autumn, antifouling and launches in spring. Logistics has its own peaks before holidays and year-end. We publish and update the relevant pages and Business Profile posts a few weeks before each peak, when customers start searching.",
      },
      {
        heading: "Local SEO across the Solent",
        content:
          "Many Solent businesses serve customers at several marinas, ports or towns. We set up the Business Profile with accurate service areas, keep services and hours current, add photos of real work and set up a review routine. Separate profiles are created only for genuine separate locations.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Southampton. We hold calls in UK hours, share a log of every change, and send a monthly report on enquiries, rankings and traffic from your own Google accounts.",
      },
    ],
    servicesTitle: "SEO Services for Southampton",
    services: [
      { icon: "🚚", title: "Logistics SEO", text: "Freight, haulage, customs and warehousing." },
      { icon: "🚢", title: "Marine SEO", text: "Boatyards, engineers, chandleries and yacht services." },
      { icon: "📍", title: "Local SEO", text: "Profiles, reviews and Hampshire area pages." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, indexing, schema and migrations." },
      { icon: "🖥", title: "Website Builds", text: "Quote-ready sites for trade and logistics firms.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Automation", text: "Automate quotes, bookings and tracking updates.", href: "/ai-automation-agency-uk/", linkLabel: "AI Automation UK" },
    ],
    caseStudiesTitle: "Logistics, Lead-Generation and SEO Work",
    caseStudyIds: ["egg-produce", "contractor-leads", "productboxeswholesale", "progenius-students-seo", "rankmora", "mdt-control"],
    pricingTitle: "SEO Plans for Southampton Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews, area pages, technical fixes"],
      ["Logistics & Marine SEO", "6 – 12 months", "Monthly fee in GBP", "Service and route pages, seasonal content, quote tracking, links"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Southampton and the Solent",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely work.",
    areas: ["Southampton City Centre", "Ocean Village", "Woolston", "Shirley", "Totton", "Eastleigh", "Hamble", "Hythe", "Lymington", "Portsmouth", "Gosport", "Fareham", "Winchester", "Isle of Wight"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-bristol/", label: "SEO Agency Bristol" },
      { href: "/seo-agency-cardiff/", label: "SEO Agency Cardiff" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Does SEO work for freight forwarders and logistics firms?", answer: "Yes. Shippers search for specific routes, cargo types and services. Pages that match those searches and answer customs and transit questions bring in enquiries that are ready to quote." },
      { question: "Should we create a page for every route we serve?", answer: "Only for routes and services with real search demand that you genuinely handle. A smaller number of detailed pages works better than many thin ones." },
      { question: "How much does SEO cost for a Southampton business?", answer: "A fixed monthly fee in GBP depending on the size of the site and the number of services. You get the figure in writing after a free audit." },
      { question: "Can you help marine businesses with seasonal demand?", answer: "Yes. We plan content and Business Profile posts around lift-out, winter servicing and spring launch periods, so pages are ready before customers start searching." },
      { question: "Are you based in Southampton?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Hampshire office." },
    ],
    ctaTitle: "Get a free SEO audit for your business",
  },
  /* ---------------- Leicester ---------------- */
  {
    ...base,
    slug: "seo-agency-leicester",
    path: "/seo-agency-leicester/",
    navLabel: "SEO Agency Leicester",
    metaTitle: "SEO Agency Leicester | Retail, Food & Fashion SEO",
    metaDescription:
      "SEO for Leicester retailers, food brands, fashion stores and wholesalers: product and collection pages, local SEO and online sales tracking. Fixed monthly GBP fee.",
    keywords: ["seo agency leicester", "seo leicester", "seo company leicester", "seo services leicester", "ecommerce seo leicester", "local seo leicester"],
    placeLabel: "Leicester",
    areaServed: ["Leicester", "Leicestershire", "Loughborough", "Hinckley", "East Midlands"],
    breadcrumbs: crumbs("SEO Agency Leicester", "/seo-agency-leicester/"),
    badge: "SEO for Leicester retail",
    h1Before: "SEO Agency for",
    h1Highlight: "Leicester",
    h1After: "Retailers & Online Stores",
    quickAnswer:
      "DEVSYNX provides SEO for Leicester retailers, food producers, fashion and textile brands and wholesalers. We build category and product pages that match what shoppers and trade buyers search for, fix the technical problems that hold online stores back, run local SEO for shops on busy high streets, and track which searches turn into orders. You pay a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Leicester business.",
    introTag: "Leicester",
    introTitle: "From the Golden Mile to Online Orders",
    intro: [
      "Leicester has one of the most varied retail economies in the UK. Jewellers, sari and fashion shops, sweet centres and restaurants line Belgrave Road and the Golden Mile; the city still has textile and clothing makers; food manufacturers and wholesalers supply shops across the country; and many family businesses that started as one shop now sell online as well.",
      "These businesses often face the same search problems. Their online store has hundreds of products but only a handful of category pages, so Google has little to rank for searches like 'bridal lehenga UK' or 'Indian sweets delivery'. Product descriptions are copied from suppliers, so they look the same as every competitor's. And the shop's Google Business Profile has the wrong category or old opening hours, so it does not appear when people nearby search.",
      "We work with exactly this kind of business. We have built online stores for South Asian fashion brands such as Silayi Pret, for UK food brands such as Doughi Cookies, and for packaging wholesalers such as Top Custom Boxes and Product Boxes Wholesale. We bring the same mix of store development and SEO to Leicester businesses.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Leicester Businesses",
      cards: [
        { icon: "🛍", title: "Online Store SEO", text: "Collection and product pages built around what shoppers search for, with product schema and fast mobile pages." },
        { icon: "🍽", title: "Food & Sweet Brands", text: "Pages for products, gift boxes, occasions and delivery areas, timed for Diwali, Eid, Christmas and wedding season." },
        { icon: "📦", title: "Wholesale & Trade", text: "Trade pages, minimum order details and product ranges that B2B buyers search for." },
        { icon: "📍", title: "High Street Local SEO", text: "Business Profiles, reviews and photos for shops on Belgrave Road, the city centre and across Leicestershire." },
      ],
    },
    guideTitle: "How We Run SEO for Leicester Businesses",
    guide: [
      {
        heading: "Build the categories shoppers search for",
        content:
          "Shoppers search for types of product, not product codes. We research how people search for what you sell, for example by occasion, style, fabric, size or dietary need, and build category pages to match: 'Eid outfits for women', 'party wear sarees', 'eggless sweets', 'wedding favour boxes'. Each category page gets a short helpful introduction, clear filters and links to related ranges, so it can rank on its own.",
      },
      {
        heading: "Write product pages that are your own",
        content:
          "Supplier descriptions appear on dozens of other stores, so Google has no reason to rank yours. We rewrite descriptions for your best-selling and most profitable products with the details buyers care about: fabric and care, sizes and fit, ingredients and allergens, delivery times and gift options. We add product schema so prices, stock and reviews can show in search results.",
      },
      {
        heading: "Plan around festivals and seasons",
        content:
          "For many Leicester businesses, a few weeks around Diwali, Eid, Christmas and the wedding season bring a large share of the year's sales. Searches for these occasions start rising weeks before. We prepare and update the relevant collection pages and Business Profile posts in advance, so they are already ranking when demand arrives, and keep them live between seasons so they build strength each year.",
      },
      {
        heading: "Fix the technical side of the store",
        content:
          "Large stores on Shopify or WooCommerce often have duplicate pages from filters and variants, slow image-heavy pages and broken links from old products. Our developers fix these directly: tidy URLs and canonical tags, compressed images, and redirects for discontinued products. Faster pages also convert better on phones, where most shoppers browse.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Leicester. Calls are held in UK hours, product and page changes are logged, and you receive a monthly report from your own Google Search Console and Analytics showing traffic, orders and enquiries from search.",
      },
    ],
    servicesTitle: "SEO Services for Leicester",
    services: [
      { icon: "🛍", title: "E-commerce SEO", text: "Shopify and WooCommerce stores, collections and products." },
      { icon: "📍", title: "Local SEO", text: "Profiles and reviews for shops and restaurants." },
      { icon: "📦", title: "B2B & Wholesale SEO", text: "Trade buyers searching for suppliers and ranges." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, duplicate pages, schema and migrations." },
      { icon: "🖥", title: "Store Builds", text: "Fast online stores built for search.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear product answers AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "Fashion, Food and Wholesale Stores",
    caseStudyIds: ["silayi-pret", "doughi", "topcustomboxes", "productboxeswholesale", "progenius-students-seo", "rankmora"],
    pricingTitle: "SEO Plans for Leicester Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews, photos, local pages, technical fixes"],
      ["E-commerce SEO", "6 – 12 months", "Monthly fee in GBP", "Collection and product pages, schema, seasonal content, speed and technical fixes"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written store audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Leicester and Leicestershire",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely trade.",
    areas: ["Leicester City Centre", "Belgrave", "Rushey Mead", "Highfields", "Evington", "Oadby", "Wigston", "Braunstone", "Beaumont Leys", "Birstall", "Loughborough", "Hinckley", "Market Harborough", "Melton Mowbray"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-nottingham/", label: "SEO Agency Nottingham" },
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "Can SEO help a Leicester shop that already sells on Instagram?", answer: "Yes. Social media brings people who already follow you; search brings new customers who are looking for what you sell. A store with strong category pages gets orders from both." },
      { question: "Should we rewrite all our product descriptions?", answer: "Not at once. We start with best-sellers and the products with the best margins, then work through the rest each month." },
      { question: "How much does SEO cost for a Leicester business?", answer: "A fixed monthly fee in GBP depending on the size of the store and how competitive your products are. You get the figure in writing after a free audit." },
      { question: "Can you help with festival and wedding season sales?", answer: "Yes. We prepare occasion pages and Business Profile posts weeks before each season, when searches start rising." },
      { question: "Are you based in Leicester?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Leicester office." },
    ],
    ctaTitle: "Get a free SEO audit for your store",
  },

  /* ---------------- Sheffield ---------------- */
  {
    ...base,
    slug: "seo-agency-sheffield",
    path: "/seo-agency-sheffield/",
    navLabel: "SEO Agency Sheffield",
    metaTitle: "SEO Agency Sheffield | Education & Lettings SEO",
    metaDescription:
      "SEO for Sheffield training providers, tutors, student lettings and hospitality: course and property pages, local SEO and enquiry tracking. Fixed monthly GBP fee.",
    keywords: ["seo agency sheffield", "seo sheffield", "seo company sheffield", "seo services sheffield", "education seo uk", "student lettings seo"],
    placeLabel: "Sheffield",
    areaServed: ["Sheffield", "Rotherham", "Barnsley", "Doncaster", "South Yorkshire"],
    breadcrumbs: crumbs("SEO Agency Sheffield", "/seo-agency-sheffield/"),
    badge: "SEO for Sheffield businesses",
    h1Before: "SEO Agency for",
    h1Highlight: "Sheffield",
    h1After: "Education & Student Markets",
    quickAnswer:
      "DEVSYNX provides SEO for Sheffield businesses that serve students and learners: training providers, tutoring companies, language schools, student lettings agents and landlords, and the cafés, gyms and services around the universities. We build course and property pages that match how people search, plan content around the academic year, handle local SEO and track enquiries and bookings, for a fixed monthly fee in GBP. Our team works remotely from Rawalpindi, Pakistan, on UK hours for calls.",
    whatsappText: "Hi DEVSYNX, I'd like help with SEO for my Sheffield business.",
    introTag: "Sheffield",
    introTitle: "A City That Runs on the Academic Year",
    intro: [
      "Sheffield is home to two large universities and tens of thousands of students, plus colleges, apprenticeship providers and private training companies. A large part of the local economy follows the academic calendar: lettings agents fill houses for September, tutors are busiest before exams, training providers recruit for new intakes, and cafés, gyms and takeaways around Broomhill, Crookes and the city centre depend on term time.",
      "Search follows the same rhythm. Students start looking for next year's house months in advance, parents search for tutors in the spring, and adults look for courses and qualifications in January and September. Businesses whose pages are ready before each peak get the enquiries; those that update their website when the rush has already started usually miss it.",
      "We have run SEO and built platforms for education businesses, including a technical SEO overhaul for the education site ProGenius Students and the Saviored Learning e-learning platform. We bring that experience to Sheffield training providers and the businesses that serve the student market.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "Where We Help Sheffield Businesses",
      cards: [
        { icon: "🎓", title: "Courses & Training", text: "One page per course or qualification, with entry requirements, dates, fees policy and outcomes." },
        { icon: "🏠", title: "Student Lettings", text: "Property, area and house-share pages for the streets students actually search for." },
        { icon: "📅", title: "Academic-Year Planning", text: "Content and Business Profile posts published ahead of each intake, exam season and house-hunting peak." },
        { icon: "📍", title: "Local SEO", text: "Business Profiles and reviews for venues and services around the universities and city centre." },
      ],
    },
    guideTitle: "How We Run SEO for Sheffield Businesses",
    guide: [
      {
        heading: "Give every course its own page",
        content:
          "People search for a specific qualification or skill: 'AAT level 3 Sheffield', 'IELTS preparation course', 'forklift training South Yorkshire', 'GCSE maths tutor S10'. If all your courses sit on one long page, none of them ranks well. We create a page for each course with who it is for, entry requirements, format, dates, how assessment works, what learners go on to do and how to enrol, and add Course schema so search engines understand it.",
      },
      {
        heading: "Help students find the right house",
        content:
          "Students search by area, house size and university: 'student houses Crookes', '5 bed student house Sheffield', 'student flats near Sheffield Hallam'. We build area and property-type pages with real information about each street area, walking times to campus, bills policies and viewing arrangements, and make sure available properties are crawlable rather than hidden behind a search box.",
      },
      {
        heading: "Publish ahead of each peak",
        content:
          "We plan a calendar around your busiest periods: house hunting from late autumn, course intakes in September and January, exam preparation in spring, and freshers' week for venues and services. Pages and posts are updated a few weeks before each peak, so they are already ranking when people start searching.",
      },
      {
        heading: "Reviews and trust",
        content:
          "Parents, students and adult learners read reviews before they book or sign. We set up a simple routine to ask happy learners and tenants for reviews on Google, make accreditations and memberships visible on your site, and answer common questions clearly, which helps both conversions and rankings.",
      },
      {
        heading: "Working with a remote team",
        content:
          "We are based in Rawalpindi, Pakistan, 4 to 5 hours ahead of Sheffield. Calls are held in UK hours, changes are logged, and a monthly report from your own Google accounts shows enquiries, bookings and rankings, with comparisons to the same period last year so seasonal patterns are clear.",
      },
    ],
    servicesTitle: "SEO Services for Sheffield",
    services: [
      { icon: "🎓", title: "Education SEO", text: "Training providers, tutors and language schools." },
      { icon: "🏠", title: "Lettings SEO", text: "Student and residential lettings agents and landlords." },
      { icon: "📍", title: "Local SEO", text: "Profiles and reviews for venues and services." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, schema, indexing and site migrations." },
      { icon: "🖥", title: "Website Builds", text: "Course and booking sites built for search.", href: "/web-development-company-uk/", linkLabel: "Web Development UK" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear answers AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO Agency" },
    ],
    caseStudiesTitle: "Education and SEO Projects",
    caseStudyIds: ["progenius-students-seo", "saviored", "rankmora", "contractor-leads", "doughi", "quickdoctor-ie"],
    pricingTitle: "SEO Plans for Sheffield Businesses",
    pricingNote: "Fixed monthly fees in GBP, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local SEO", "3 – 6 months", "Monthly fee in GBP", "Business Profile, reviews, local pages, technical fixes"],
      ["Education or Lettings SEO", "6 – 12 months", "Monthly fee in GBP", "Course or property pages, schema, seasonal calendar, enquiry tracking"],
      ["Technical Audit Only", "1 – 2 weeks", "One-off fixed price", "Written audit, prioritised fixes and a walkthrough call"],
    ],
    areasTitle: "Areas Across Sheffield and South Yorkshire",
    areasNote: "Remote SEO for businesses in these areas; area pages only where you genuinely work.",
    areas: ["Sheffield City Centre", "Broomhill", "Crookes", "Ecclesall Road", "Kelham Island", "Walkley", "Sharrow", "Hillsborough", "Meadowhall", "Crystal Peaks", "Rotherham", "Barnsley", "Doncaster", "Chesterfield"],
    related: [
      { href: "/seo-services-uk/", label: "SEO Services UK" },
      { href: "/seo-agency-leeds/", label: "SEO Agency Leeds" },
      { href: "/seo-agency-manchester/", label: "SEO Agency Manchester" },
      { href: "/europe/", label: "Services Across Europe" },
    ],
    faqs: [
      { question: "When should a student lettings agent start SEO?", answer: "Ideally several months before house hunting begins in late autumn, so property and area pages are indexed and ranking when students start searching." },
      { question: "Can you add Course schema to our course pages?", answer: "Yes. We add Course and Organization structured data where it fits, so search engines understand your courses and provider details." },
      { question: "How much does SEO cost for a Sheffield business?", answer: "A fixed monthly fee in GBP depending on the number of courses or properties and how competitive your market is. You get the figure in writing after a free audit." },
      { question: "Do you work with tutoring companies?", answer: "Yes. We build subject and area pages, set up review routines and plan content around exam seasons." },
      { question: "Are you based in Sheffield?", answer: "No. We are a remote team in Rawalpindi, Pakistan, holding calls in UK business hours. We do not claim a Sheffield office." },
    ],
    ctaTitle: "Get a free SEO audit for your business",
  },
];
