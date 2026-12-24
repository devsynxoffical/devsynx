/**
 * SEO pages for Pakistani cities that had a software house page but no SEO page
 * (owner request 24 Dec 2026, "Build city SEO pages").
 * Verified Pakistan volumes (OpenSEO, 24 Dec 2026): seo services in faisalabad 70 + seo faisalabad 30
 * + seo company faisalabad 10; seo services in sialkot 50 + seo sialkot 20; seo services in multan 50.
 * Peshawar, Gujranwala, Quetta etc. returned no measurable volume and were not built.
 * Each page takes a different angle: Faisalabad = textile manufacturers and exporters, Sialkot =
 * export manufacturers selling to foreign buyers, Multan = local services, agri trade and
 * regional products. DEVSYNX is in Rawalpindi; these cities are served remotely.
 */
import type { LocalPage } from "./localPages";

const COLS: [string, string, string, string] = ["Package", "Typical Timeframe", "Monthly Price (PKR)", "What's Included"];
const base = {
  group: "pakistan" as const,
  areaType: "City" as const,
  serviceName: "SEO Services",
  priceRange: "PKR 25,000 - 75,000 per month",
  pricingColumns: COLS,
};
const crumbs = (name: string, path: string) => [
  { name: "Home", path: "/" },
  { name: "SEO Services Pakistan", path: "/seo-services-pakistan/" },
  { name, path },
];

export const pakistanSeoCityPages: LocalPage[] = [
  /* ---------------- Faisalabad ---------------- */
  {
    ...base,
    slug: "seo-services-faisalabad",
    path: "/seo-services-faisalabad/",
    navLabel: "SEO Services Faisalabad",
    metaTitle: "SEO Services in Faisalabad | Textile & Export SEO",
    metaDescription:
      "SEO services in Faisalabad for textile mills, garment and home-textile exporters and local businesses: export buyer SEO, Google Maps and product pages. From PKR 25,000/mo.",
    keywords: ["seo services in faisalabad", "seo faisalabad", "seo company faisalabad", "seo expert faisalabad", "textile seo pakistan", "export seo pakistan"],
    placeLabel: "Faisalabad",
    areaServed: ["Faisalabad", "Punjab", "Pakistan"],
    breadcrumbs: crumbs("SEO Services Faisalabad", "/seo-services-faisalabad/"),
    badge: "SEO for Faisalabad manufacturers and exporters",
    h1Before: "SEO Services in",
    h1Highlight: "Faisalabad",
    h1After: "for Textile Exporters & Local Businesses",
    quickAnswer:
      "DEVSYNX provides SEO services in Faisalabad for textile mills, garment and home-textile manufacturers, exporters and local businesses. For exporters we build English product and capability pages that foreign buyers find on Google; for local businesses we handle Google Maps, reviews and area pages across the city. Plans start at PKR 25,000 a month. Our office is in Rawalpindi, and Faisalabad clients work with us over video calls and WhatsApp.",
    whatsappText: "Hi DEVSYNX, I need SEO services for my business in Faisalabad.",
    stats: [
      { value: "PKR 25k", label: "Plans From / mo" },
      { value: "English", label: "Export Pages for Foreign Buyers" },
      { value: "Monthly", label: "Reports From Your Own Google Accounts" },
      { value: "3 Months", label: "Minimum, Then Month to Month" },
    ],
    introTag: "Faisalabad",
    introTitle: "Pakistan's Textile City Sells to the World, But Rarely Through Google",
    intro: [
      "Faisalabad is the centre of Pakistan's textile industry: spinning and weaving mills, processing and dyeing units, home-textile makers producing towels and bed linen, and garment factories supplying brands in Europe, the UK and the US. Most of these companies win orders through trade fairs, agents and long-standing buyers. Their websites are usually a few pages with a company profile and a gallery, and they rarely appear when a new buyer abroad searches Google for a supplier.",
      "Buyers search for what they need, in English, with specific details: 'terry towel manufacturer Pakistan', 'organic cotton bed sheets supplier', 'private label hoodies manufacturer', 'denim fabric mill Pakistan'. A website without a page for each product line, its fabric options, certifications, minimum order quantities and lead times has nothing for Google to show for these searches.",
      "At the same time, Faisalabad has a large local market of hospitals and clinics, schools and colleges, showrooms, restaurants, property dealers and service businesses, whose customers search on their phones in English, Urdu and Roman Urdu. We work with both: export SEO for manufacturers and local SEO for city businesses.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "How We Do SEO for Faisalabad Businesses",
      cards: [
        { icon: "🏭", title: "Export Product Pages", text: "A page for each product line with fabrics, GSM, sizes, finishes, certifications, MOQ and lead times, written for foreign buyers." },
        { icon: "🌍", title: "Country Targeting", text: "Pages and content aimed at buyers in the UK, Europe, the US or the Gulf, depending on where you want new orders." },
        { icon: "📍", title: "Google Maps in Faisalabad", text: "Business Profile, reviews and area pages for D Ground, Peoples Colony, Madina Town, Susan Road and beyond." },
        { icon: "📈", title: "Enquiry Tracking", text: "RFQ forms, emails and WhatsApp clicks tracked back to the searches and pages that produced them." },
      ],
    },
    guideTitle: "Export SEO for Faisalabad Manufacturers: How It Works",
    guide: [
      {
        heading: "Start with the products buyers search for",
        content:
          "We list every product you make and check how buyers search for each one in your target countries. Some lines have steady search demand, such as towels, bed sheets, workwear or fleece garments; others are bought mainly through agents. We build detailed pages for the lines with real demand first, so the effort goes where new enquiries can come from.",
      },
      {
        heading: "Show what a buyer checks before sending an RFQ",
        content:
          "Foreign buyers compare suppliers on facts: fabric compositions and weights, production capacity, in-house processes such as dyeing or stitching, certifications such as OEKO-TEX, GOTS or BSCI where you hold them, minimum orders, sampling time and shipping terms. We put this information on the page clearly, with real photos of your factory and products, and an RFQ form that asks for the details your sales team needs.",
      },
      {
        heading: "Make the site fast and trustworthy abroad",
        content:
          "A slow site hosted on a cheap shared server, with broken pages and a free email address, puts buyers off. Our developers fix speed and technical problems, set up proper company email and HTTPS, and add Organization and Product structured data so Google understands who you are and what you make.",
      },
      {
        heading: "Build authority through real mentions",
        content:
          "Links and mentions from trade directories, exhibition listings, industry associations and the brands you supply carry weight with Google and with buyers. We help you claim and complete these listings and turn real projects into short case studies, without buying spam links that can get a site penalised.",
      },
      {
        heading: "Local SEO for Faisalabad's city businesses",
        content:
          "For clinics, schools, showrooms and service businesses, most new customers come from the Google Maps results. We set the right categories and services on your Business Profile, add real photos, set up a simple review routine on WhatsApp and create pages for the areas you serve, from Gulberg and Kohinoor City to Satiana Road and Jaranwala Road.",
      },
    ],
    servicesTitle: "SEO Services in Faisalabad",
    services: [
      { icon: "🏭", title: "Export & B2B SEO", text: "Product and capability pages for mills and garment exporters." },
      { icon: "📍", title: "Local Maps SEO", text: "Business Profile, reviews and area pages in Faisalabad." },
      { icon: "🛍", title: "E-commerce SEO", text: "Online stores for lawn, bedding and fashion brands.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce" },
      { icon: "🔍", title: "Technical SEO", text: "Speed, indexing, schema and site fixes by our developers." },
      { icon: "🖥", title: "Export Websites", text: "Fast, credible company websites for buyers abroad.", href: "/software-house-faisalabad/", linkLabel: "Software House Faisalabad" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear facts that ChatGPT and AI Overviews can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO" },
    ],
    caseStudiesTitle: "SEO, Product and Fashion Projects",
    caseStudyIds: ["productboxeswholesale", "topcustomboxes", "silayi-pret", "progenius-students-seo", "rankmora", "google-review-removal"],
    pricingTitle: "SEO Packages in Faisalabad",
    pricingNote: "Fixed monthly fees in PKR, quoted after a free audit. Three-month minimum, then month to month. Paid directory or exhibition listings are not included.",
    pricing: [
      ["Local Maps SEO (one location)", "3 – 6 Months", "PKR 25,000 / mo", "Business Profile, reviews routine, area pages, on-page fixes, monthly report"],
      ["Export SEO (one target market)", "6 – 12 Months", "PKR 45,000 / mo", "Product line pages, RFQ form, technical fixes, schema, directory and association listings"],
      ["Export SEO (several markets)", "6 – 12 Months", "PKR 75,000 / mo", "Everything above for several countries, content each month, case studies, link building"],
    ],
    areasTitle: "Areas We Serve in Faisalabad",
    areasNote: "Remote SEO for businesses across the city and its industrial areas; area pages only where you genuinely work.",
    areas: ["D Ground", "Peoples Colony", "Madina Town", "Susan Road", "Kohinoor City", "Gulberg", "Satiana Road", "Jaranwala Road", "Canal Road", "Samanabad", "Millat Town", "Sargodha Road", "Batala Colony", "Ghulam Muhammad Abad"],
    related: [
      { href: "/seo-services-pakistan/", label: "SEO Services Pakistan" },
      { href: "/seo-services-lahore/", label: "SEO Services Lahore" },
      { href: "/software-house-faisalabad/", label: "Software House Faisalabad" },
      { href: "/seo-services-sialkot/", label: "SEO Services Sialkot" },
    ],
    faqs: [
      { question: "Can SEO bring foreign buyers to a Faisalabad textile company?", answer: "Yes, for product lines that buyers search for online. Detailed English pages for each line, with specifications, certifications and an RFQ form, bring enquiries from buyers who have not met you at a fair." },
      { question: "How much do SEO services cost in Faisalabad?", answer: "Local Maps SEO for one location is PKR 25,000 a month. Export SEO is PKR 45,000 for one target market and PKR 75,000 for several, with the monthly work written in the proposal." },
      { question: "Do we need a new website for export SEO?", answer: "Not always. If the current site is fast enough and can take new pages, we improve it. If it is very old or slow, we recommend a rebuild and quote it separately." },
      { question: "Can you show certifications we do not hold yet?", answer: "No. We only list certifications, capacities and clients you can prove. False claims lose buyers' trust and can create legal problems." },
      { question: "Do you have an office in Faisalabad?", answer: "No. Our office is on Old Airport Road in Rawalpindi. Faisalabad clients work with us over video calls and WhatsApp, with a monthly report and review call." },
    ],
    ctaTitle: "Get a Free SEO Audit for Your Faisalabad Business",
  },

  /* ---------------- Sialkot ---------------- */
  {
    ...base,
    slug: "seo-services-sialkot",
    path: "/seo-services-sialkot/",
    navLabel: "SEO Services Sialkot",
    metaTitle: "SEO Services in Sialkot | SEO for Exporters",
    metaDescription:
      "SEO services in Sialkot for sports goods, surgical and dental instrument, leather and glove exporters: product catalogue SEO, buyer enquiries and Google Maps. From PKR 25,000/mo.",
    keywords: ["seo services in sialkot", "seo sialkot", "seo company sialkot", "seo expert sialkot", "seo for exporters pakistan", "b2b seo pakistan"],
    placeLabel: "Sialkot",
    areaServed: ["Sialkot", "Daska", "Sambrial", "Punjab", "Pakistan"],
    breadcrumbs: crumbs("SEO Services Sialkot", "/seo-services-sialkot/"),
    badge: "SEO for Sialkot exporters",
    h1Before: "SEO Services in",
    h1Highlight: "Sialkot",
    h1After: "for Export Manufacturers",
    quickAnswer:
      "DEVSYNX provides SEO services in Sialkot for export manufacturers of sports goods, surgical and dental instruments, beauty instruments, leather gloves and garments, and other products sold to buyers abroad. We turn your product catalogue into pages that importers, distributors and brands find on Google, track every enquiry, and handle Google Maps for local businesses. Plans start at PKR 25,000 a month. Our office is in Rawalpindi, and Sialkot clients work with us over video calls and WhatsApp.",
    whatsappText: "Hi DEVSYNX, I need SEO for my export business in Sialkot.",
    stats: [
      { value: "PKR 25k", label: "Plans From / mo" },
      { value: "Catalogue", label: "Every Product Line Indexed" },
      { value: "RFQ", label: "Enquiries Tracked to Each Page" },
      { value: "3 Months", label: "Minimum, Then Month to Month" },
    ],
    introTag: "Sialkot",
    introTitle: "A City of Exporters Competing With Factories Worldwide",
    intro: [
      "Sialkot is one of Pakistan's most export-focused cities. Thousands of manufacturers make footballs and other sports goods, surgical, dental and beauty instruments, leather gloves for sport, work and motorcycling, leather garments, martial arts equipment and musical instruments, and ship them to distributors and brands around the world.",
      "Much of this trade still comes from repeat buyers, agents and exhibitions. When a new importer in Germany, the US or Australia looks for a supplier, though, they start on Google with searches such as 'surgical instruments manufacturer', 'custom goalkeeper gloves manufacturer', 'private label boxing gloves' or 'dental extraction forceps supplier'. The results are crowded with manufacturers from Pakistan, China and India, and the ones that win the enquiry are those with clear, detailed product pages and a site that loads fast and looks credible.",
      "We help Sialkot exporters compete for these searches. We have run product SEO for B2B suppliers such as Product Boxes Wholesale and Top Custom Boxes, where most enquiries come from product and category pages, and we apply the same approach to Sialkot catalogues.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "What Export SEO Covers in Sialkot",
      cards: [
        { icon: "📦", title: "Catalogue to Search Pages", text: "Category and product pages for each instrument range or product type, with specifications, materials and customisation options." },
        { icon: "🏷", title: "Private Label & OEM Pages", text: "Clear pages for custom branding, logos, packaging and minimum orders, which many buyers search for directly." },
        { icon: "🌍", title: "Target Markets", text: "Content for the countries you want to sell to, including regulatory notes buyers ask about." },
        { icon: "📈", title: "Enquiry Tracking", text: "RFQ forms, emails and WhatsApp messages tracked to the page and search that brought them." },
      ],
    },
    guideTitle: "How We Run SEO for Sialkot Exporters",
    guide: [
      {
        heading: "Organise the catalogue the way buyers search",
        content:
          "Many Sialkot websites list hundreds of products under item codes in one long gallery. Buyers search by product type and use: 'Metzenbaum scissors', 'orthodontic pliers', 'match football size 5', 'cut resistant work gloves'. We restructure the catalogue into clear categories and sub-categories, give each important product its own page with a proper name, and link related products together so Google can crawl and understand the whole range.",
      },
      {
        heading: "Write product details that win the RFQ",
        content:
          "Each product page covers what buyers check: materials and grades such as German stainless steel or full-grain leather, sizes and variants, finishing options, packaging, customisation and logo options, minimum order quantity, sample policy and production lead time. Where you hold certifications such as ISO 13485 or CE marking for instruments, we present them clearly; we never add claims you cannot prove.",
      },
      {
        heading: "Fix duplicate and thin pages",
        content:
          "Catalogues copied between several company websites, or product pages with only a photo and an item code, are treated as thin or duplicate content by Google. We rewrite the pages that matter, merge near-identical ones, and make sure each company website has its own content rather than repeating a sister company's catalogue.",
      },
      {
        heading: "Earn trust from buyers and Google",
        content:
          "Listings on trade directories and exhibition sites, membership of the chamber of commerce and industry associations, and case studies of real orders build authority. We help you complete these profiles consistently and turn genuine projects into short case studies, without buying spam links.",
      },
      {
        heading: "Local SEO for Sialkot businesses",
        content:
          "For shops, clinics, schools and service businesses in Sialkot Cantt, Paris Road, Kashmir Road or Daska, we handle the Google Business Profile, reviews and area pages, so you appear in the map results when people nearby search.",
      },
    ],
    servicesTitle: "SEO Services in Sialkot",
    services: [
      { icon: "📦", title: "Product Catalogue SEO", text: "Categories and products structured for buyer searches." },
      { icon: "🏭", title: "B2B Export SEO", text: "OEM, private label and capability pages." },
      { icon: "🔍", title: "Technical SEO", text: "Speed, duplicate content, schema and indexing." },
      { icon: "📍", title: "Local Maps SEO", text: "Business Profile and reviews for Sialkot businesses." },
      { icon: "🖥", title: "Export Websites", text: "Fast catalogue sites with RFQ forms.", href: "/software-house-sialkot/", linkLabel: "Software House Sialkot" },
      { icon: "🤖", title: "AI Search Visibility", text: "Clear product facts AI assistants can cite.", href: "/ai-seo-agency/", linkLabel: "AI SEO" },
    ],
    caseStudiesTitle: "B2B Product SEO and Store Projects",
    caseStudyIds: ["productboxeswholesale", "topcustomboxes", "rankmora", "progenius-students-seo", "acutepharmacy", "google-review-removal"],
    pricingTitle: "SEO Packages in Sialkot",
    pricingNote: "Fixed monthly fees in PKR, quoted after a free audit. Three-month minimum, then month to month. Paid directory listings and exhibitions are not included.",
    pricing: [
      ["Local Maps SEO (one location)", "3 – 6 Months", "PKR 25,000 / mo", "Business Profile, reviews routine, area pages, on-page fixes, monthly report"],
      ["Catalogue SEO (up to 3 product ranges)", "6 – 12 Months", "PKR 45,000 / mo", "Category restructure, product pages, RFQ tracking, schema, technical fixes"],
      ["Full Export SEO", "6 – 12 Months", "PKR 75,000 / mo", "Whole catalogue, OEM and market pages, content each month, case studies, link building"],
    ],
    areasTitle: "Areas We Serve in Sialkot",
    areasNote: "Remote SEO for exporters and local businesses across Sialkot district.",
    areas: ["Sialkot Cantt", "Paris Road", "Kashmir Road", "Defence Road", "Model Town", "Small Industries Estate", "Ugoki", "Airport Road", "Wazirabad Road", "Sambrial", "Daska", "Pasrur", "Sialkot City", "Shahabpura"],
    related: [
      { href: "/seo-services-pakistan/", label: "SEO Services Pakistan" },
      { href: "/seo-services-faisalabad/", label: "SEO Services Faisalabad" },
      { href: "/software-house-sialkot/", label: "Software House Sialkot" },
      { href: "/seo-services-lahore/", label: "SEO Services Lahore" },
    ],
    faqs: [
      { question: "Can SEO bring new international buyers to a Sialkot exporter?", answer: "Yes, for products that buyers search for online. Clear category and product pages with specifications, customisation options and an RFQ form bring enquiries from importers who do not know you yet." },
      { question: "How much do SEO services cost in Sialkot?", answer: "Local Maps SEO is PKR 25,000 a month. Catalogue SEO for up to three product ranges is PKR 45,000, and full export SEO is PKR 75,000, with the monthly work written in the proposal." },
      { question: "We run several websites with the same catalogue. Is that a problem?", answer: "Usually, yes. Google tends to show only one version of duplicate content. We recommend giving each site its own content or focusing on one main site." },
      { question: "Can you handle medical instrument regulations on our pages?", answer: "We present the certifications and compliance information you hold, accurately. We do not give regulatory advice or add claims you cannot prove." },
      { question: "Do you have an office in Sialkot?", answer: "No. Our office is on Old Airport Road in Rawalpindi. Sialkot clients work with us over video calls and WhatsApp, with a monthly report and review call." },
    ],
    ctaTitle: "Get a Free SEO Audit for Your Sialkot Business",
  },

  /* ---------------- Multan ---------------- */
  {
    ...base,
    slug: "seo-services-multan",
    path: "/seo-services-multan/",
    navLabel: "SEO Services Multan",
    metaTitle: "SEO Services in Multan | Google Maps & Local SEO",
    metaDescription:
      "SEO services in Multan for clinics, schools, agri dealers, property and mango or handicraft sellers: Google Maps ranking, Urdu and English pages and online orders. From PKR 25,000/mo.",
    keywords: ["seo services in multan", "seo multan", "seo company multan", "seo expert multan", "local seo multan", "google maps ranking multan"],
    placeLabel: "Multan",
    areaServed: ["Multan", "South Punjab", "Pakistan"],
    breadcrumbs: crumbs("SEO Services Multan", "/seo-services-multan/"),
    badge: "Local SEO for Multan and South Punjab",
    h1Before: "SEO Services in",
    h1Highlight: "Multan",
    h1After: "for Local Businesses & Regional Brands",
    quickAnswer:
      "DEVSYNX provides SEO services in Multan for clinics and hospitals, schools and academies, agri input dealers, property businesses, and sellers of mangoes, blue pottery and other regional products. We get you into the Google Maps results across Multan, build pages in English and Urdu that match how people search, and help regional brands take orders from across Pakistan. Plans start at PKR 25,000 a month. Our office is in Rawalpindi, and Multan clients work with us over video calls and WhatsApp.",
    whatsappText: "Hi DEVSYNX, I need SEO services for my business in Multan.",
    stats: [
      { value: "PKR 25k", label: "Plans From / mo" },
      { value: "Urdu + English", label: "Pages for How Multan Searches" },
      { value: "Maps", label: "Calls, Directions & WhatsApp Tracked" },
      { value: "3 Months", label: "Minimum, Then Month to Month" },
    ],
    introTag: "Multan",
    introTitle: "South Punjab's Hub Searches on Its Phone",
    intro: [
      "Multan is the main city of South Punjab and serves a wide region around it. Patients travel in for hospitals and specialist clinics, families compare schools, academies and colleges, farmers buy seed, fertiliser, pesticides and machinery from dealers along Vehari Road and Khanewal Road, and new housing schemes and DHA Multan have made property one of the busiest local markets.",
      "Most of these customers search on their phones, often in Urdu or Roman Urdu, with searches like 'child specialist Multan', 'best academy in Gulgasht', 'tractor dealer Multan' or 'plots in DHA Multan'. Google answers most of them with the Maps results first. Businesses with a complete Google Business Profile, recent reviews and a clear website take most of the calls; those without one are invisible, however long they have been trading.",
      "Multan is also known across Pakistan for its mangoes, blue pottery, khussa and other crafts. Sellers of these products can reach customers in Lahore, Karachi and Islamabad through an online store and search, especially in the mango season. We handle both: local SEO for city businesses and product SEO for regional brands.",
    ],
    highlights: {
      tag: "Focus Areas",
      title: "How We Do SEO for Multan Businesses",
      cards: [
        { icon: "📍", title: "Google Maps Across Multan", text: "Business Profile, categories, photos and reviews so you appear for searches in Cantt, Gulgasht, Bosan Road and beyond." },
        { icon: "🩺", title: "Clinics & Hospitals", text: "Doctor, specialty and treatment pages with timings and booking on WhatsApp." },
        { icon: "🌾", title: "Agri Dealers", text: "Product, brand and crop pages for seed, fertiliser, pesticide and machinery dealers." },
        { icon: "🛍", title: "Regional Products Online", text: "Store and seasonal pages for mangoes, blue pottery, khussa and crafts, delivered nationwide." },
      ],
    },
    guideTitle: "Local SEO in Multan: What We Do Each Month",
    guide: [
      {
        heading: "Get the Business Profile right",
        content:
          "We choose the right main category, list every service, write a clear description, add real photos of your premises and team at work, and keep opening hours accurate, including Ramadan and Eid timings. Small details such as the right category or a missing service often decide whether a business appears in the top three on the map.",
      },
      {
        heading: "Pages in the language people use",
        content:
          "Many Multan customers search in Urdu or Roman Urdu as well as English. We check which terms people actually use for your services and build pages that match: clear English pages with Urdu headings or summaries where that helps, and Business Profile posts in the language your customers read.",
      },
      {
        heading: "Reviews, every week",
        content:
          "Reviews are one of the strongest map ranking signals and the first thing customers read. We give your staff a simple WhatsApp message to send after each visit or sale, and reply to every review, so your rating and review count keep growing month by month.",
      },
      {
        heading: "Seasonal pages for regional products",
        content:
          "Searches for Multani mangoes rise sharply from late May, and wedding season brings demand for khussa and gifts. We prepare product and delivery pages before each season, with variety, box size, delivery cities and how to order, so they are already ranking when customers start searching.",
      },
      {
        heading: "Area pages for South Punjab",
        content:
          "Where you genuinely serve customers outside the city, such as Shujabad, Khanewal, Vehari or Muzaffargarh, we create area pages with real information about delivery, visits or service there. We never create copies of the same page with only the town name changed.",
      },
    ],
    servicesTitle: "SEO Services in Multan",
    services: [
      { icon: "📍", title: "Local Maps SEO", text: "Business Profile, reviews and area pages." },
      { icon: "🩺", title: "Clinic & Hospital SEO", text: "Doctor and treatment pages with WhatsApp booking." },
      { icon: "🎓", title: "School & Academy SEO", text: "Admissions, courses and campus pages." },
      { icon: "🌾", title: "Agri Business SEO", text: "Dealer, brand and product pages." },
      { icon: "🛍", title: "E-commerce SEO", text: "Mango, pottery and fashion stores.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce" },
      { icon: "🖥", title: "Website Development", text: "Fast websites built for search.", href: "/software-house-multan/", linkLabel: "Software House Multan" },
    ],
    caseStudiesTitle: "Local SEO, Education and Store Projects",
    caseStudyIds: ["progenius-students-seo", "google-review-removal", "silayi-pret", "ustaad-ae", "rankmora", "acutepharmacy"],
    pricingTitle: "SEO Packages in Multan",
    pricingNote: "Fixed monthly fees in PKR, quoted after a free audit. Three-month minimum, then month to month.",
    pricing: [
      ["Local Maps SEO (one location)", "3 – 6 Months", "PKR 25,000 / mo", "Business Profile, reviews routine, area pages, on-page fixes, monthly calls report"],
      ["Clinic, School or Property SEO", "4 – 9 Months", "PKR 45,000 / mo", "Service, doctor or project pages, technical fixes, 4 articles / mo, local links"],
      ["E-commerce SEO (nationwide)", "6 – 12 Months", "PKR 75,000 / mo", "Product and seasonal pages, schema, speed fixes, 8 articles / mo, link building"],
    ],
    areasTitle: "Areas We Serve in Multan",
    areasNote: "Remote SEO for businesses across Multan and South Punjab; area pages only where you genuinely serve customers.",
    areas: ["Multan Cantt", "Gulgasht Colony", "Bosan Road", "Shah Rukn-e-Alam Colony", "Model Town", "Mumtazabad", "New Multan", "DHA Multan", "Wapda Town", "Vehari Road", "Khanewal Road", "Old City", "Shujabad", "Muzaffargarh"],
    related: [
      { href: "/seo-services-pakistan/", label: "SEO Services Pakistan" },
      { href: "/seo-services-lahore/", label: "SEO Services Lahore" },
      { href: "/software-house-multan/", label: "Software House Multan" },
      { href: "/seo-services-faisalabad/", label: "SEO Services Faisalabad" },
    ],
    faqs: [
      { question: "How do I get my Multan business on top of Google Maps?", answer: "Complete your Google Business Profile with the right category, services and real photos, collect genuine reviews every week, and make sure your name, address and phone match everywhere online. We set all of this up and manage it monthly." },
      { question: "How much do SEO services cost in Multan?", answer: "Local Maps SEO for one location is PKR 25,000 a month, clinic, school or property SEO is PKR 45,000, and nationwide e-commerce SEO is PKR 75,000, with the monthly work written in the proposal." },
      { question: "Should my website be in Urdu or English?", answer: "Usually English with Urdu where it helps, because people search in both. We check the real search terms for your services before deciding." },
      { question: "Can you help us sell Multani mangoes online?", answer: "Yes. We build or improve the store, prepare seasonal product and delivery pages before the season starts, and track orders from search." },
      { question: "Do you have an office in Multan?", answer: "No. Our office is on Old Airport Road in Rawalpindi. Multan clients work with us over video calls and WhatsApp, with a monthly report and review call." },
    ],
    ctaTitle: "Get a Free SEO Audit for Your Multan Business",
  },
];
