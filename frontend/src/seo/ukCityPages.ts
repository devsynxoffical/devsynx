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
      { href: "/seo-agency-birmingham/", label: "SEO Agency Birmingham" },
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
];
