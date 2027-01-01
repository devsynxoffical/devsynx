/**
 * City-specific content for Pakistani city pages, so that pages for different
 * cities are not near-duplicates of each other. Applied in seo/localPages.ts.
 *
 * keepFaqs: indexes of the page's generated FAQs to keep (the rest are shared
 * boilerplate across cities and are dropped in favour of `faqs`).
 */
import type { LocalPage } from "./localPages";

export type LocalPageOverride = {
  metaTitle?: string;
  metaDescription?: string;
  h1Before?: string;
  extraKeywords?: string[];
  highlights?: LocalPage["highlights"];
  guideTitle?: string;
  /** Extra guide sections appended after the page's existing guide. */
  guideExtra?: { heading: string; content: string }[];
  guide?: LocalPage["guide"];
  caseStudyIds?: string[];
  keepFaqs?: number[];
  faqs?: { question: string; answer: string }[];
  servicesTitle?: string;
  services?: LocalPage["services"];
  pricing?: LocalPage["pricing"];
};

export const localPageOverrides: Record<string, LocalPageOverride> = {
  /* ---------------- Software house pages ---------------- */
  "software-house-lahore": {
    metaTitle: "Software House in Lahore | Web, App & ERP Systems",
    metaDescription: "Software house for Lahore businesses in Gulberg, Johar Town, Model Town and DHA: web development, mobile apps, ERP and Shopify stores. Fixed PKR price.",
    guideExtra: [{"heading": "Software for Lahore businesses in Model Town, Johar Town and Gulberg", "content": "Lahore's commercial areas each have their own mix: retail and services in Model Town and Faisal Town, offices, academies and IT companies around Johar Town and Arfa Software Technology Park, and brands, restaurants and agencies in Gulberg and DHA. We build the systems these businesses run on: stock and billing for retailers, admission and fee systems for academies, booking for clinics and salons, and online stores for fashion brands."}, {"heading": "How we work with Lahore clients", "content": "Our office is in Rawalpindi, so Lahore projects run over video calls and WhatsApp with a live preview link and a demo every week. Prices are fixed in PKR per milestone, and you own the source code, domain and data from day one."}, {"heading": "A web development and software house for Lahore", "content": "Most Lahore businesses that search for a software house need one of four things: a website or online store that brings orders, a mobile app for their customers, a management system that replaces spreadsheets, or an ERP that links branches and warehouses. We build all four with one team, so your website, app and back-office system share the same data instead of being built by three different vendors. See our Lahore web development page for website packages and the SEO Lahore page for getting those pages found on Google."}],
    caseStudyIds: ["silayi-pret", "luxora-women", "mizn-abayas", "ai-calling-agent", "alpha-ahead-real-estate", "superhuman-mail"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Fashion Store (Shopify or custom)", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Catalogue, size charts, COD confirmation, courier booking, sale-day caching"],
      ["Restaurant Ordering App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Menu, delivery zones across Lahore, rider app, kitchen screen, WhatsApp updates"],
      ["Housing Society Portal", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Plot inventory, file transfers, installments, member logins and dealer leads"],
      ["School ERP", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Admissions, fee vouchers, results, attendance and parent app"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Lahore Brands and Businesses",
    services: [
          {
                icon: "🛍️",
                title: "Shopify & Custom Stores",
                text: "Stores for Lahore labels with COD confirmation, courier booking with TCS, Leopards or PostEx, and sale-day load planning.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "📲",
                title: "Customer Apps",
                text: "Loyalty, ordering and booking apps for restaurants, salons and gyms across Gulberg, DHA and Johar Town.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🏘️",
                title: "Housing Society Software",
                text: "Plot inventory, file transfers, installment schedules and member portals for developers on Raiwind Road and Bahria Town."
          },
          {
                icon: "🏫",
                title: "School & Academy Portals",
                text: "Admissions, fee vouchers, results and parent apps for schools and tuition academies."
          },
          {
                icon: "🌐",
                title: "Business Websites",
                text: "Fast Next.js or WordPress sites for Lahore firms that need enquiries, not just a brochure.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "🤖",
                title: "WhatsApp Order Automation",
                text: "Automatic order confirmations, abandoned-cart reminders and delivery updates on WhatsApp.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    highlights: {
      tag: "Lahore Industries",
      title: "What Lahore Businesses Ask Us to Build",
      cards: [
        { icon: "👗", title: "Fashion & Apparel E-commerce", text: "Shopify and headless stores for Lahore clothing brands, built to stay online during sale launches, with size charts, COD confirmation calls and courier booking." },
        { icon: "🍽️", title: "Restaurants & Food Delivery", text: "Ordering websites and apps with menu management, delivery zones across Lahore, kitchen order screens and WhatsApp order updates." },
        { icon: "🏗️", title: "Real Estate & Housing Projects", text: "Project websites, plot inventory and booking portals, installment tracking and lead management for developers and dealers." },
        { icon: "🎓", title: "Schools, Academies & Clinics", text: "Admission and fee management, online classes, appointment booking and patient records with role-based access for staff." },
      ],
    },
    faqs: [
      { question: "Can you handle high traffic during a Lahore brand's sale launch?", answer: "Yes. We plan for launch-day load with caching, a CDN, queue-based order processing and load testing before the sale. Silayi Pret's store handled thousands of orders during festive launches on infrastructure we set up." },
      { question: "Can we meet in person in Lahore?", answer: "For larger projects we travel to Lahore for the kickoff workshop and key milestone reviews. Day-to-day work runs over WhatsApp, Google Meet and a shared project board." }, {"question": "Do you work with businesses in Model Town and Johar Town?", "answer": "Yes. We work with businesses across Lahore, including Model Town, Johar Town, Gulberg, DHA and Bahria Town, remotely from our Rawalpindi office."}, {"question": "Is your office in Lahore?", "answer": "No. Our office is in Rawalpindi. Lahore clients work with us through video calls, WhatsApp and weekly demos."}],
  },
  "software-house-karachi": {
    guideExtra: [{"heading": "Software houses in Karachi: how to compare them", "content": "Karachi has hundreds of software houses, from large firms on Shahrah-e-Faisal and in Clifton to small teams in Gulshan and PECHS. To compare them, ask each for two projects similar to yours that you can open and use, a written scope listing every screen, report and integration, a fixed price for each phase, and the name of the developer who will actually build your system. Ask how bugs are handled after launch and whether you receive the source code and server access. A software house that answers all of these in writing is safer than one that only shows a portfolio slideshow."}, {"heading": "Websites, apps and online stores for Karachi businesses", "content": "Besides business systems, we build company and B2B websites (PKR 35,000 to 120,000, two to three weeks), online stores with COD confirmation and courier booking, and Android and iPhone apps in Flutter. Delivery and fleet apps for Karachi distributors start at PKR 200,000. Each project has a fixed price per milestone, a live preview link and weekly demos over video call."}, {"heading": "Comparing software houses in Karachi", "content": "Karachi has many software houses, from freelancers working alone to large teams serving foreign clients. For a local business the useful questions are: have they built software for your type of business, will the price be fixed in writing, who owns the code and data, and what happens after launch. Ask to speak to the developer who will work on your project, not only the sales person, and ask for a short demo of a similar system."}, {"heading": "Support after launch", "content": "Most Karachi clients keep a monthly maintenance plan from PKR 25,000. It covers monitoring, security updates, backups, bug fixes and small changes, so the system keeps running when staff, prices or tax rules change. You can also take the documented code to your own team at any time."}, {"heading": "What a software house does, and when you need one", "content": "A software house is a company that plans, designs, builds and then maintains software for other businesses: websites, Android and iPhone apps, and internal systems such as inventory, billing, CRM and HR. Unlike a single freelancer, it has designers, developers and a project lead, so work continues when one person is away, and unlike off-the-shelf software, the system follows how your business actually works. A Karachi business usually needs one when spreadsheets and WhatsApp groups can no longer keep up with orders, stock, staff or customers, or when an off-the-shelf tool forces the team into workarounds every day."}, {"heading": "Instalment and device-finance software", "content": "Many Karachi mobile and electronics shops sell on instalments, and recovering missed payments is their biggest problem. We built InstallmentGuard, an Android device-management and lock platform for retailers and lenders that sell phones on instalments: the customer's schedule is tracked, reminders go out automatically and the device can be restricted when a payment is overdue and unlocked when it is paid. The same kind of system can be built for appliance and motorcycle dealers, with customer KYC documents, guarantor details and recovery reports in one place."}],
    guideTitle: "Choosing a Software House in Karachi: What Matters",
    guide: [
      { heading: "Software for trading, import and export", content: "Karachi is Pakistan's port city, and many of its businesses buy, ship and sell goods. Inventory with batch and container tracking, purchase and sales orders, landed-cost calculations and dealer portals save hours of spreadsheet work. Ask any software house to show how it would handle your stock and order flow before you sign." },
      { heading: "Online stores that handle Karachi's delivery reality", content: "Karachi is home to many of Pakistan's largest online brands. A store needs cash on delivery with order confirmation, courier booking with TCS, Leopards, PostEx or Trax, return handling and fast mobile pages, because most customers shop on their phones over mobile data." },
      { heading: "FBR-integrated POS and invoicing", content: "Retailers covered by FBR's point-of-sale integration must report sales in real time. If you need a POS, ERP or billing system, confirm that the software house has planned for FBR integration and tax-ready invoices rather than adding it later." },
      { heading: "Meeting your team", content: "Our office is in Rawalpindi, so Karachi clients work with us online through video calls, WhatsApp and a shared project board, with a live preview link every week. Large projects can include on-site visits for workshops and training." },
      { heading: "What to ask before hiring", content: "Ask for live projects you can open, the names of the developers who will work on yours, a written fixed price with milestones, and confirmation that the code, domain and hosting will be in your name." },
    ],
    metaTitle: "Software House in Karachi from PKR 35,000",
    metaDescription: "Software house serving Karachi: websites from PKR 35,000, apps, ERP and AI automation. Fixed PKR price, full code ownership. Free quote in 48 hours.",
    caseStudyIds: ["installmentguard", "rbo-accounting", "employee-security-crm", "top-performance", "whatsapp-business-api", "nw-canvas"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Import & Distribution System", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Shipments, landed cost, godown stock, distributor orders and credit"],
      ["Delivery & Fleet App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Rider and driver apps, proof of delivery, routes and live tracking"],
      ["Lending / Installment Platform", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Applications, KYC documents, schedules, repayments and recovery reports"],
      ["B2B Ordering Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Wholesale price lists, online orders and WhatsApp enquiry buttons"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Karachi Traders, Importers and Lenders",
    services: [
          {
                icon: "📦",
                title: "Import & Distribution Systems",
                text: "Shipments, landed cost, godown stock and distributor orders in one system for Saddar, SITE and Korangi traders."
          },
          {
                icon: "🚚",
                title: "Fleet & Delivery Apps",
                text: "Rider and driver apps with proof of delivery, route planning and live tracking across the city.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "💳",
                title: "Lending & Installment Platforms",
                text: "Loan and installment origination, KYC, repayment schedules and recovery dashboards."
          },
          {
                icon: "🏬",
                title: "Multi-Branch POS",
                text: "Point of sale with central stock, transfers and branch-wise profit for retail chains."
          },
          {
                icon: "🛒",
                title: "B2B Ordering Portals",
                text: "Wholesale buyers order online at their own price lists and credit terms.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🤖",
                title: "Finance & Ops Automation",
                text: "Bank reconciliation, invoice reading and daily reports produced automatically.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    highlights: {
      tag: "Karachi Industries",
      title: "Software for Karachi's Trading, Logistics and Finance Businesses",
      cards: [
        { icon: "🚢", title: "Import, Export & Distribution", text: "Order management, landed-cost calculation, warehouse stock and dealer portals for importers and distributors working out of the port and SITE." },
        { icon: "🚚", title: "Logistics & Fleet", text: "Dispatch, route and proof-of-delivery apps for drivers, with live tracking and customer notifications." },
        { icon: "💳", title: "Finance & Installments", text: "Installment and credit tracking, payment reminders and customer portals, like our InstallmentGuard platform." },
        { icon: "🏬", title: "Retail Chains", text: "Multi-branch POS, central inventory and loyalty programs for retail chains across Karachi." },
      ],
    },
    faqs: [ {"question": "Is DEVSYNX based in Karachi?", "answer": "No. Our office is in Rawalpindi, and we work with Karachi businesses online through WhatsApp, video calls and weekly demo links. Prices are fixed in PKR and agreed in writing before work starts."}, 
      { question: "Do you build B2B ordering portals for distributors?", answer: "Yes. Dealers log in, see their own prices and credit limits, place orders and track deliveries, while your team approves orders and syncs them with inventory and accounts." },
      { question: "Can you connect our WhatsApp to our order system?", answer: "Yes. Through the WhatsApp Business API we send order confirmations, delivery updates and payment reminders automatically, and can let customers place or track orders by chat." }, {"question": "How do I compare software houses in Karachi?", "answer": "Check whether they have built software for your type of business, get a fixed price in writing, confirm you will own the code and data, ask about support after launch, and speak to the developer who will build your project."}, {"question": "Do you provide support after the software goes live?", "answer": "Yes. Our monthly maintenance plan starts at PKR 25,000 and covers monitoring, security updates, backups, bug fixes and small changes."}, {"question": "What is a software house?", "answer": "A software house is a company that builds and maintains custom software for other businesses, such as websites, mobile apps, ERP, POS, CRM and HR systems. DEVSYNX is a software house that works with Karachi businesses online, with a fixed written price and full code ownership."}, {"question": "How much does custom software cost in Karachi?", "answer": "With DEVSYNX, a B2B ordering website costs about PKR 35,000 to 120,000, a lending or instalment platform about PKR 150,000 to 500,000 and an import and distribution system about PKR 250,000 to 1,100,000, depending on features. Monthly maintenance starts from PKR 25,000."}],
  },
  "software-house-faisalabad": {
    guideExtra: [{"heading": "Software for Faisalabad beyond textiles", "content": "Alongside mills and exporters, Faisalabad has a large base of traders, distributors, schools, colleges, hospitals and clinics. We build stock and distribution systems for wholesalers in the city's markets, school management systems with fee vouchers and parent apps, and appointment and patient-record systems for clinics, as well as business websites that bring enquiries from Google."}, {"heading": "Choosing a software house in Faisalabad (FSD)", "content": "Whether you hire a local software house in FSD or a team elsewhere in Pakistan, compare them on live projects you can test, a written fixed price per milestone, who owns the source code and how support works after launch. Ask to meet the developers who will build your system, and start with a small paid phase if you are unsure."}, {"heading": "Serving Faisalabad, Jhang, Chiniot, Toba Tek Singh and Jaranwala", "content": "Faisalabad division is more than the city. Power looms and processing units in Jaranwala and Samundri, furniture makers in Chiniot, rice and grain traders in Jhang and agri-dealers in Toba Tek Singh all run on registers, WhatsApp groups and spreadsheets. We build the same production, stock, dealer and payroll systems for them as for mills on Sargodha Road or in M-3 Industrial City, online and with a fixed PKR price."}, {"heading": "What a software project with a Faisalabad business looks like", "content": "1. A free call to see the spreadsheet or paper process that costs you the most time. 2. A written proposal within 48 hours with a fixed PKR price per milestone. 3. Screens you approve before any code is written. 4. A working preview every week that your managers can test. 5. Staff training in Urdu, data migration from your old sheets and 30 days of free bug fixes after launch. Larger ERP projects are rolled out one department at a time so production never stops."}],
    metaTitle: "Software House in Faisalabad from PKR 35,000",
    metaDescription: "Software house serving Faisalabad: websites from PKR 35,000, textile ERP, payroll and mobile apps. Fixed PKR price, full code ownership. Quote in 48 hours.",
    guideTitle: "Software for Faisalabad Businesses: A Practical Guide",
    guide: [
      { heading: "Built for the textile industry", content: "Faisalabad is Pakistan's textile centre, from spinning and weaving units to garment exporters. The software that helps most is practical: yarn and fabric inventory, production and loom tracking, order costing, dispatch and export documentation. We start by mapping one department's workflow and replacing the spreadsheet that causes the most mistakes." },
      { heading: "B2B websites that win export enquiries", content: "International buyers search for fabric types, certifications and capacity before they contact a mill. Product catalogues with specifications, certifications and a request-for-quote form, available in English and fast on any device, turn those searches into enquiries." },
      { heading: "ERP for mills and traders", content: "Many Faisalabad companies run accounts, stock and payroll in separate systems. An ERP that connects purchasing, production, inventory, sales and HR, with FBR-ready invoicing, gives owners one set of numbers. We usually implement it department by department to avoid disrupting production." },
      { heading: "Payroll and attendance for large workforces", content: "Factories with shifts and hundreds of workers need biometric attendance, overtime rules and payroll that match their policies. Our own HR and attendance system shows how we approach this." },
      { heading: "Working with us from Faisalabad", content: "Our office is in Rawalpindi. Faisalabad clients work with us through video calls, WhatsApp and weekly preview links, and larger projects can include visits for workshops and staff training." },
    ],
    caseStudyIds: ["odoo-service", "mdt-control", "devsynx-attendance-hr", "ra-enterprise-contractor", "entiix", "signature-design-by-ashley"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Mill Production ERP", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Lots, stages, wastage, efficiency per shift and dispatch"],
      ["Export Order & LC Tracker", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Buyer POs, samples, LC terms, shipment status and documents"],
      ["Exporter Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Product range, capacity, certifications and RFQ form for foreign buyers"],
      ["Owner Dashboard App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Production, dispatch and receivables on the owner's phone"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Faisalabad Mills and Exporters",
    services: [
          {
                icon: "🧵",
                title: "Mill Production Software",
                text: "Spinning, weaving and processing stages tracked by lot, with wastage and efficiency per shift."
          },
          {
                icon: "📑",
                title: "Export Order & LC Tracking",
                text: "Buyer POs, samples, LC terms and shipment status visible to merchandisers and owners."
          },
          {
                icon: "🌍",
                title: "Buyer-Facing B2B Websites",
                text: "Product and capability sites that bring enquiries from importers in Europe and the US.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "👷",
                title: "Payroll for Piece-Rate Workers",
                text: "Piece-rate, overtime and attendance for large workforces, with biometric integration."
          },
          {
                icon: "📱",
                title: "Owner Dashboards",
                text: "Daily production, dispatch and receivables on the owner's phone.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🤖",
                title: "Document Automation",
                text: "Commercial invoices, packing lists and certificates generated from order data.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    highlights: {
      tag: "Faisalabad Industries",
      title: "Systems Built for Textile Mills and Exporters",
      cards: [
        { icon: "🧵", title: "Production Tracking", text: "Track lots from yarn to finished fabric or garments, with machine-wise output, wastage and shift reports instead of paper registers." },
        { icon: "📦", title: "Export Order Management", text: "Buyer orders, sampling, approvals, shipment schedules and document checklists in one place, with status visible to merchandisers." },
        { icon: "🌍", title: "Buyer-Facing Websites", text: "Product catalogues and RFQ forms that help international buyers find you and request quotes in their own terms." },
        { icon: "👷", title: "Workforce & Payroll", text: "Attendance, piece-rate wages and payroll for large factory teams using our HRMS." },
      ],
    },
    faqs: [
      { question: "Do you work with mills and traders outside Faisalabad city?", answer: "Yes. We work with businesses across Faisalabad division, including Jaranwala, Samundri, Chiniot, Jhang and Toba Tek Singh, online with weekly preview links. Factory projects can include an on-site visit for the workflow study and staff training." },
      { question: "Can you replace our Excel costing sheets with a system?", answer: "Yes. We turn your existing costing logic into a web app with approvals, version history and reports, starting with the sheets your team uses most." },
      { question: "Do you set up Odoo for manufacturers?", answer: "Yes. We implement Odoo manufacturing, inventory and accounting modules and build custom add-ons where your process differs from the standard." }, {"question": "Are you a software company in Faisalabad?", "answer": "Our office is in Rawalpindi and we work with Faisalabad businesses remotely through video calls, WhatsApp and weekly demos, with visits for key milestones when needed."}, {"question": "Can you build a school management system for a Faisalabad school?", "answer": "Yes. We build admission, fee voucher, attendance, results and parent app systems for schools, colleges and academies."}],
  },
  "software-house-multan": {
    guideExtra: [{"heading": "Choosing a software house in Multan", "content": "Ask each company to show live systems it has built for businesses like yours, give a written fixed price per milestone, confirm that you will own the source code and data, and explain how support works after launch. A short paid first phase is a low-risk way to test a new team before committing the full budget."}, {"heading": "Systems for Multan clinics, hospitals and pharmacies", "content": "Multan is a healthcare hub for South Punjab. We build appointment booking with SMS or WhatsApp reminders, patient records, lab report delivery and pharmacy stock systems with expiry tracking, so staff spend less time on registers and patients get quicker service."}, {"heading": "Serving Multan, Khanewal, Vehari, Lodhran and Muzaffargarh", "content": "We work with businesses across Multan division and nearby districts, not only Multan city. Commission agents in Khanewal and Vehari, cotton ginners and traders on the Vehari and Lodhran roads, schools in Muzaffargarh and clinics that serve patients from across South Punjab all need the same things: records that are not lost, statements customers can trust and a phone app staff can actually use. Distance makes no difference to how we work, because every project runs on WhatsApp, video calls and a live preview link."}, {"heading": "What a software project with a Multan business looks like", "content": "1. A free call on WhatsApp or Google Meet to understand the register, spreadsheet or problem you want to replace. 2. A written proposal within 48 hours with a fixed PKR price per milestone and a timeline. 3. Design screens you approve before coding starts. 4. A working preview link every week, so you can test on your own phone. 5. Training for your staff in Urdu and a launch with 30 days of free bug fixes. You own the source code and data at each paid milestone."}],
    guideTitle: "Software and Websites for Multan Businesses",
    guide: [
      { heading: "Agriculture, mangoes and cotton", content: "Multan's economy runs on farming and agri-trade, from mango orchards and cotton to grain and fertiliser dealers. Simple systems for purchase records, grower payments, stock and dealer orders replace registers and spreadsheets, and work on a phone in the field or the mandi." },
      { heading: "Wholesale and retail trade", content: "Multan's wholesale markets serve all of South Punjab. Inventory with credit tracking, dealer ledgers, purchase and sales invoices and FBR-ready billing help traders know exactly what they have and what they are owed." },
      { heading: "Schools, colleges and academies", content: "With a large university and many colleges and academies, Multan needs admission forms, fee collection, results portals and online classes that parents and students can use on their phones." },
      { heading: "Selling beyond Multan", content: "Mango exporters, handicraft makers and local brands can now sell across Pakistan and abroad. An online store with cash on delivery, courier booking and WhatsApp ordering, or an export-ready product catalogue, reaches buyers far beyond the city." },
      { heading: "Working with us from Multan", content: "Our office is in Rawalpindi. Multan clients work with us through WhatsApp, video calls and weekly preview links, with a fixed PKR price agreed in writing before work starts." },
    ],
    metaTitle: "Software House in Multan from PKR 35,000",
    metaDescription: "Software house serving Multan: websites from PKR 35,000, apps, ERP and AI automation. Fixed PKR price, full code ownership. Free quote in 48 hours.",
    caseStudyIds: ["egg-produce", "saviored", "quickdoctor-ie", "google-workspace-security", "zahh-beverages", "ag-plumbing-murah"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Commission Agent System", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Grower and buyer ledgers, daily mandi rates, bilties and SMS statements"],
      ["Mango Export Tracking", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Orchard purchases, grading, packing and consignments to buyers"],
      ["College Management System", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Admissions, fees, exams, attendance and parent alerts"],
      ["Clinic or Lab Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Doctor profiles, online reports and appointment booking"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Multan and South Punjab",
    services: [
          {
                icon: "🌾",
                title: "Commission Agent Software",
                text: "Grower and buyer accounts, daily mandi rates, bilties and settlement statements."
          },
          {
                icon: "🥭",
                title: "Mango & Produce Supply Chain",
                text: "Orchard purchases, grading, packing and export orders tracked by consignment."
          },
          {
                icon: "🎓",
                title: "College & School Management",
                text: "Admissions, fee collection, exams and attendance with parent SMS alerts."
          },
          {
                icon: "🩺",
                title: "Clinic & Lab Systems",
                text: "Patient registration, lab reports online and appointment booking for Nishtar Road practices."
          },
          {
                icon: "🌐",
                title: "Websites for Local Businesses",
                text: "Sites that rank for Multan searches and send enquiries to WhatsApp.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "📱",
                title: "Field Staff Apps",
                text: "Apps for sales and collection staff working across south Punjab districts.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          }
    ],
    highlights: {
      tag: "Multan Industries",
      title: "Software for South Punjab's Agri, Education and Healthcare Sectors",
      cards: [
        { icon: "🌾", title: "Agri-Trading & Commission Agents", text: "Purchase and sale records, grower and buyer ledgers, daily rate updates and SMS or WhatsApp statements." },
        { icon: "🥭", title: "Produce Supply Chains", text: "Order, grading and dispatch tracking for produce businesses, similar to the supply-chain platform we built for Egg Produce." },
        { icon: "🎓", title: "Schools & Colleges", text: "Admissions, fee collection, attendance, results and parent communication in one system." },
        { icon: "🩺", title: "Clinics & Labs", text: "Appointments, patient records, lab reports and billing with secure access for doctors and staff." },
      ],
    },
    faqs: [
      { question: "Do you work with businesses in Khanewal, Vehari or Muzaffargarh?", answer: "Yes. We serve the whole Multan division and nearby districts online, with the same fixed PKR pricing, weekly preview links and Urdu training for your staff. For larger projects we can arrange an in-person kickoff." },
      { question: "Can the system send statements by SMS or WhatsApp?", answer: "Yes. We integrate SMS gateways and the WhatsApp Business API to send ledgers, fee reminders, reports and appointment confirmations automatically." },
      { question: "Will it work with slow internet connections?", answer: "We design lightweight interfaces and, where needed, offline-capable mobile apps that save data locally and sync when the connection returns." }, {"question": "Are you a software house located in Multan?", "answer": "Our office is in Rawalpindi and we work with Multan businesses remotely through video calls, WhatsApp and weekly demos, with visits for key milestones when needed."}, {"question": "Can you build a pharmacy or clinic system for Multan?", "answer": "Yes. We build appointment, patient record, lab report and pharmacy stock systems, usable on a computer and on the phone."}],
  },
  "software-house-peshawar": {
    metaTitle: "Software House in Peshawar | Trade Software & Apps",
    metaDescription: "Software house for Peshawar traders and businesses: multi-currency trading accounts, stock systems, Urdu and Pashto apps and websites. Fixed PKR prices.",
    guideExtra: [{"heading": "Clear multi-currency accounts for import and transit traders", "content": "Traders in Peshawar's wholesale markets often deal in rupees, dollars and dirhams in the same week, with goods on credit and payments arriving in parts. We build ledger systems where every party has a running account, each payment is recorded against the right bill and currency, and the owner sees who owes what at the end of the day. Statements can be sent on WhatsApp, and the same system tracks consignments from the border or port to the godown."}, {"heading": "How to choose a software house in Peshawar", "content": "Peshawar has freelancers, small local firms and teams in other cities that serve KP businesses. To compare them, ask each one to show a working system with a login, not screenshots. Get a written price for every stage, a delivery date, and confirmation that the source code and data are yours. Ask what happens after launch: who fixes problems, how fast, and at what cost. If your staff prefer Urdu or Pashto screens, ask for that at the start, because adding a language later costs more."}],
    guideTitle: "Software and Websites for Peshawar Businesses",
    guide: [
      { heading: "Trade and wholesale", content: "Peshawar is a major trading city with links to the rest of Khyber Pakhtunkhwa and across the border. Inventory, dealer ledgers, multi-branch stock and FBR-ready invoicing help wholesalers and traders keep accurate records across shops and warehouses." },
      { heading: "Urdu, English and Pashto audiences", content: "Many Peshawar customers prefer Urdu or Pashto. Websites and apps with Urdu interfaces, clear icons and WhatsApp contact options reach far more people than English-only sites." },
      { heading: "Healthcare, education and services", content: "Hospitals, clinics, schools and training institutes in Hayatabad, University Town and across the city need appointment booking, admissions, fee collection and patient or student portals that work on mobile phones." },
      { heading: "Online stores and local brands", content: "Peshawar brands in clothing, dry fruits, handicrafts and food can sell nationwide with an online store, cash on delivery, courier booking and WhatsApp ordering." },
      { heading: "Working with us from Peshawar", content: "Our office is in Rawalpindi, about two hours away by motorway. Peshawar clients work with us online through WhatsApp, video calls and weekly preview links, and larger projects can include on-site visits." },
    ],
    caseStudyIds: ["zeparty", "purrchase-ai", "rankmora", "ai-video-production", "installmentguard", "quickdoctor-ie"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Wholesale Trading Software", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Stock, credit customers, supplier ledgers and daily cash"],
      ["Hospital Information System", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "OPD, admissions, pharmacy, lab and billing"],
      ["Startup MVP", "4 – 8 Weeks", "PKR 150,000 – 500,000", "First product version with logins, payments and an admin panel"],
      ["Bilingual Business Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "English and Urdu pages, WhatsApp enquiries and local SEO"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Peshawar Businesses",
    services: [
          {
                icon: "🏪",
                title: "Wholesale Trading Software",
                text: "Stock, credit customers and supplier ledgers for traders in Karkhano and the city markets."
          },
          {
                icon: "🏥",
                title: "Hospital Information Systems",
                text: "OPD, admissions, pharmacy and billing for hospitals and diagnostic centres on University Road."
          },
          {
                icon: "🎓",
                title: "University & College Portals",
                text: "Student portals, online fee payment and exam results."
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "A first version of a product in about 30 days for founders from local incubators.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          },
          {
                icon: "🌐",
                title: "Bilingual Websites",
                text: "English and Urdu websites that reach customers in Khyber Pakhtunkhwa and beyond.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "🚛",
                title: "Cross-Border Logistics Tools",
                text: "Consignment, customs document and transporter tracking for traders shipping to Afghanistan and Central Asia."
          }
    ],
    highlights: {
      tag: "Peshawar Industries",
      title: "Software for Peshawar's Traders, Hospitals and Startups",
      cards: [
        { icon: "🏪", title: "Wholesale & Trading", text: "Inventory, credit ledgers and multi-currency invoicing for wholesalers and traders dealing across the region." },
        { icon: "🏥", title: "Hospitals & Diagnostic Centres", text: "Patient registration, OPD queues, lab reports and billing, with Urdu and English interfaces for staff." },
        { icon: "🎓", title: "Universities & Colleges", text: "Student portals, fee management and online learning for institutions in University Town and beyond." },
        { icon: "🚀", title: "Startups", text: "MVPs for founders from Peshawar's incubators, built to launch quickly and scale without a rewrite." },
      ],
    },
    faqs: [
      { question: "Can you visit Peshawar for project meetings?", answer: "Yes. Peshawar is about two hours from our Rawalpindi office by motorway, so we can hold kickoff workshops and milestone reviews on-site." },
      { question: "Do you build multi-currency invoicing?", answer: "Yes. We build invoicing and ledgers that handle multiple currencies with exchange rates recorded per transaction." },
      { question: "Can the software screens be in Urdu or Pashto for our staff?", answer: "Yes. We can build the screens your staff use every day in Urdu or Pashto, with English for reports and accounts, so counter and godown staff can work without translation." },
    ],
  },


  "software-house-gujranwala": {
    metaTitle: "Software House in Gujranwala | Factory ERP & Apps",
    metaDescription: "Software house for Gujranwala manufacturers and dealers: factory ERP, dealer ordering apps, warranty systems and catalogue websites. Fixed PKR prices.",
    guideExtra: [{"heading": "Warranty and after-sales service for fan and appliance makers", "content": "Gujranwala's fan, electrical and appliance manufacturers sell through dealers across Pakistan, and after-sales service is where they win or lose repeat customers. We build warranty systems where the buyer registers a product by scanning a QR code on the box, complaints arrive by WhatsApp or a web form, the nearest technician is assigned, and every visit, part used and repair time is recorded. Management can then see which models fail most, which dealers sell the most and how fast complaints are closed, instead of guessing from phone calls."}, {"heading": "Being found by dealers and buyers online", "content": "Shopkeepers and contractors now search Google before they call a dealer, and many buyers abroad find manufacturers the same way. A Gujranwala company needs a fast catalogue website with every product, its specifications and a WhatsApp button, a verified Google Business Profile for the factory or showroom on GT Road, and pages for the cities where its dealers are. We build and set up all three, so enquiries come in directly instead of only through middlemen."}],
    guideTitle: "Software and Websites for Gujranwala Businesses",
    guide: [
      { heading: "Software for manufacturers", content: "Gujranwala is one of Pakistan's busiest manufacturing cities, known for fans, electric motors, sanitary fittings, cutlery and metal products. Inventory of raw materials and finished goods, production tracking, dealer orders and costing help factories know their real margins and avoid stock shortages." },
      { heading: "Dealer and distributor networks", content: "Many Gujranwala manufacturers sell through dealers across Pakistan. A dealer portal or mobile app for orders, price lists, credit limits and delivery status saves hours of phone calls and reduces order mistakes." },
      { heading: "Export-ready catalogues", content: "Buyers in the Gulf, Africa and Europe search online for products and specifications. An English product catalogue with photos, specifications and a request-for-quote form helps Gujranwala exporters receive enquiries directly." },
      { heading: "Payroll and attendance", content: "Factories with shifts and piece-rate workers need attendance, overtime and payroll that follow their own rules. Our HR and attendance system shows how we approach this." },
      { heading: "Working with us from Gujranwala", content: "Our office is in Rawalpindi. Gujranwala clients work with us online through WhatsApp, video calls and weekly preview links, and larger projects can include on-site visits for workshops and training." },
    ],
    caseStudyIds: ["rizki-akbar-enterprise", "whatsapp-business-api", "installmentguard", "smart-links-cabling", "zahh-beverages", "odoo-service"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Factory ERP", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Purchase, production, finished goods, dispatch and costing"],
      ["Dealer Ordering App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Dealers check stock and prices and order from their phones"],
      ["Dealer Credit & Warranty System", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Credit limits, recoveries, statements and warranty claims"],
      ["Product Catalogue Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Full product range with specifications and dealer enquiry forms"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Gujranwala Manufacturers",
    services: [
          {
                icon: "🏭",
                title: "Factory ERP",
                text: "Purchase, production, finished goods and dispatch for fan, steel and ceramics units."
          },
          {
                icon: "🧾",
                title: "Dealer Credit Ledgers",
                text: "Credit limits, recoveries and statements for hundreds of dealers, sent on WhatsApp."
          },
          {
                icon: "📦",
                title: "Dealer Ordering App",
                text: "Dealers check stock and prices and order from their phones.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "📚",
                title: "Product Catalogue Websites",
                text: "Full catalogues with specifications and dealer enquiry forms.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "🔧",
                title: "After-Sales & Warranty",
                text: "Warranty registration, complaints and technician visits tracked to closure."
          },
          {
                icon: "📊",
                title: "Costing & Margin Reports",
                text: "Raw material prices, production cost and margin per product, updated daily."
          }
    ],
    highlights: {
      tag: "Gujranwala Industries",
      title: "Software for Gujranwala's Manufacturers and Traders",
      cards: [
        { icon: "🌀", title: "Fans & Electrical Goods", text: "Dealer portals, seasonal production planning and warranty registration for fan and appliance makers." },
        { icon: "🚿", title: "Sanitary Ware & Ceramics", text: "Product catalogues with finishes and sizes, showroom enquiries and dealer pricing." },
        { icon: "🔪", title: "Cutlery & Steel", text: "Order tracking for domestic and export buyers, with costing per batch." },
        { icon: "🧾", title: "Dealer Credit & Ledgers", text: "Credit limits, payment reminders on WhatsApp and dealer statements." },
      ],
    },
    faqs: [
      { question: "Do you visit Gujranwala for meetings?", answer: "Gujranwala is within easy reach of our Rawalpindi office by motorway, so we can hold kickoff workshops on-site for larger projects. Day-to-day work runs on WhatsApp and video calls." },
      { question: "Can you set up Odoo for a manufacturing company?", answer: "Yes. We implement Odoo manufacturing, inventory, sales and accounting modules and build custom add-ons where your process differs." }, {"question": "Can customers register a warranty by scanning a QR code?", "answer": "Yes. We build warranty systems where each product carries a QR code. The customer scans it to register, complaints are logged by WhatsApp or web form, and technicians are assigned and tracked until the job is closed."}],
  },
  "software-house-bahawalpur": {
    metaDescription: "Software house for Bahawalpur businesses: websites, online stores, school and agri-trade software, mobile apps and Google Maps SEO. Fixed PKR prices, work online with our team.",
    metaTitle: "Software House in Bahawalpur | Websites & Apps",
    guideExtra: [{"heading": "Software for Bahawalpur schools, colleges and academies", "content": "Schools and academies in Bahawalpur ask us most often for fee management, admissions and results. A simple system lets the office record fees, print or WhatsApp receipts, see which families owe money, and publish results that parents open on their phone. Online admission forms cut the queue at the start of each session, and attendance can be marked on a phone by teachers. These systems are built in phases, so a school can start with fees and results and add more later."}, {"heading": "Systems for agri-traders, dealers and commission agents", "content": "Grain, cotton and fertiliser traders around Bahawalpur often run on notebooks and WhatsApp messages. We build simple record systems for purchases from growers, advance payments, stock in the godown, dealer orders and outstanding balances, with reports that show who owes what at a glance. They work on a phone and a basic laptop, and can send payment reminders on WhatsApp. Prices are fixed in PKR before work starts."}, {"heading": "Choosing between a local and an online software house", "content": "A software house in Bahawalpur lets you visit the office; an online team gives you a wider choice of developers and often faster delivery. What matters more than location is whether you can see working examples, get a written scope with a fixed price, and own the code and accounts at the end. We are an SECP-registered company working from Rawalpindi, and Bahawalpur clients see progress every week through preview links and video calls."}, {"heading": "What makes the best software house for a Bahawalpur business", "content": "The best software house for you is the one whose finished work you can open and use, not the one with the biggest office. Before hiring, ask to see live websites and apps, get a fixed price in PKR with milestones in writing, and confirm that the code, domain and hosting will be registered in your name. Also ask who will train your staff, whether the system works on ordinary mobile data and older Android phones, and what support costs after launch. A software house that answers all of this in writing before you pay is far less risky than one that only shows a brochure."}, {"heading": "Clinics, labs and pharmacies", "content": "Bahawalpur's clinics, diagnostic labs and pharmacies serve patients from across the division, and much of their admin is still on paper. We build appointment booking with WhatsApp reminders, patient records that doctors can open on a phone, lab systems that send reports to patients by WhatsApp or SMS, and pharmacy stock with batch and expiry alerts so medicines are not sold or wasted past their date. Each system is set up for the way your front desk already works, and staff are trained in Urdu."}],
    guideTitle: "Software and Websites for Bahawalpur Businesses",
    guide: [
      { heading: "Agriculture and agri-trade", content: "Bahawalpur's economy is closely tied to agriculture, from cotton and wheat to livestock and agri-trading. Simple tools for purchase records, stock, payments to growers and dealer orders replace notebooks and spreadsheets, and work on a phone in the field." },
      { heading: "Education and training", content: "With a large university and many colleges, schools and academies, Bahawalpur needs admission forms, fee management, results portals and online classes. A good school system lets parents pay fees and see results on their phone without visiting the office." },
      { heading: "Local shops that sell online", content: "Shops and brands in Bahawalpur can now sell across Pakistan. A simple online store with cash on delivery, courier booking and WhatsApp ordering reaches customers far beyond the city at low cost." },
      { heading: "Being found on Google", content: "When people in Bahawalpur, Ahmadpur East or Hasilpur search for a service, Google Maps results appear first. A complete Google Business Profile, a fast website and reviews from real customers are often the quickest way to get more calls." },
      { heading: "Working with us from Bahawalpur", content: "Our office is in Rawalpindi, and Bahawalpur clients work with us online through WhatsApp, video calls and weekly preview links, with fixed PKR prices agreed in writing before work starts." },
    ],
    caseStudyIds: ["luxora-women", "saviored", "fix-it-bilal", "scale-with-ads", "google-review-removal", "whatsapp-business-api"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Cotton & Grain Trading Software", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Grower purchases, ginning, bales, buyer sales and daily rates"],
      ["School Fee & Results System", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Fee collection, attendance and results on low-cost phones"],
      ["First Online Store", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Products, COD, courier booking and WhatsApp orders"],
      ["Offline-Ready Mobile App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Works on slow connections and syncs when signal returns"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Bahawalpur and Cholistan Businesses",
    services: [
          {
                icon: "🌱",
                title: "Cotton & Grain Trading Software",
                text: "Purchases from growers, ginning, bales and buyer sales with daily rates."
          },
          {
                icon: "🏫",
                title: "Simple School Software",
                text: "Fee collection, attendance and results that work on cheap Android phones."
          },
          {
                icon: "🩺",
                title: "Clinic Booking & Records",
                text: "Appointments, prescriptions and patient history for small clinics."
          },
          {
                icon: "🛍️",
                title: "First Online Store",
                text: "A low-cost store with COD and courier booking for shops selling online for the first time.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🌐",
                title: "Local Business Websites",
                text: "Websites that show up for Bahawalpur searches and link to WhatsApp.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "📱",
                title: "Mobile-First Apps",
                text: "Apps designed for slow connections and offline use in rural areas.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          }
    ],
    highlights: {
      tag: "Bahawalpur Industries",
      title: "What Bahawalpur Businesses Ask Us to Build",
      cards: [
        { icon: "🌱", title: "Agri-Trading & Cotton", text: "Purchase records, ginning and stock tracking, buyer and grower ledgers." },
        { icon: "🎓", title: "Schools & Academies", text: "Admissions, fee collection, attendance and results with SMS and WhatsApp alerts." },
        { icon: "🩺", title: "Clinics & Labs", text: "Appointments, patient records, lab reports and billing." },
        { icon: "🛍️", title: "Online Stores", text: "Shopify and WooCommerce stores with COD, courier booking and order confirmation." },
      ],
    },
    faqs: [ {"question": "Can you build a school fee and results system in Bahawalpur?", "answer": "Yes. We build fee records, receipts, results and admission forms that parents and staff use on their phones, starting with the most urgent part and adding more later, at a fixed price in PKR."}, 
      { question: "Is custom software affordable for a small business in Bahawalpur?", answer: "We start with the one workflow that costs you the most time and build it as a small, fixed-price project. You can add modules later as the business grows." },
      { question: "Will the system work on mobile phones?", answer: "Yes. We design mobile-first, and where staff work in the field we build apps that keep working offline." }, {"question": "How do we work together if your office is in Rawalpindi?", "answer": "Most Bahawalpur clients work with us through video calls and WhatsApp. You get a preview link every week to see progress, a fixed written quote before work starts, and training for your staff once the system is ready."}],
  },
  "software-house-sialkot": {
    metaTitle: "Software House in Sialkot | Export ERP & Websites",
    metaDescription: "Software house for Sialkot exporters: export order and sample tracking, piece-rate payroll, B2B catalogue websites and apps. Fixed PKR prices, own your code.",
    guideExtra: [{"heading": "Piece-rate wages and workshop attendance", "content": "Many Sialkot manufacturers pay stitchers, packers and finishers by the piece, and work is often spread across the main unit and outside workshops. Calculating these wages from registers takes days each month and leads to disputes. We build attendance and payroll systems where supervisors record completed pieces per worker and per operation on a phone, rates are set per product, and the monthly payroll, advances and deductions are calculated automatically. Our own HR system already handles attendance, leave and payroll, so this is built on software that is in daily use, not written from scratch."}, {"heading": "Tracking buyer enquiries, samples and quotes", "content": "Export sales depend on following up: a buyer asks for prices, samples are sent, quotes are revised and the order may come months later. When this lives in email and WhatsApp, enquiries are lost when a salesperson leaves. A simple export CRM keeps every buyer, enquiry, sample shipment, quote version and follow-up date in one place, sends reminders, and shows which buyers and products bring the most orders. It can connect to your website enquiry form so new leads arrive in the system automatically."}, {"heading": "Choosing a software house in Sialkot", "content": "Sialkot exporters often ask whether to hire a local developer or a larger team in another city. What matters more than location is proof: ask for a working system you can sign in to, references from other manufacturers or exporters, and a written price for each stage. Check that the team understands export paperwork and buyer audits, because a general website builder will not. Make sure the source code and your data stay with you, and agree in writing how support and changes are charged after launch."}],
    guideTitle: "Software and Websites for Sialkot Exporters and Businesses",
    guide: [
      { heading: "Built for exporters", content: "Sialkot is one of Pakistan's biggest export hubs, known for sports goods, surgical instruments, leather and gloves. Exporters need English product catalogues with specifications and certifications, request-for-quote forms and fast websites that international buyers trust." },
      { heading: "Order and production tracking", content: "Export orders move through cutting, stitching, finishing, quality checks and packing. Simple production tracking, order status for buyers and sample management replace spreadsheets and endless email threads." },
      { heading: "Documents and compliance", content: "Buyers in Europe and the US ask for certifications, test reports and traceability. A secure document area for each customer and product saves time and makes audits easier." },
      { heading: "Selling online, B2B and B2C", content: "Some Sialkot makers now sell directly to customers through Shopify or Amazon, or to retailers through B2B portals with wholesale pricing. We build the store or portal and connect it to your stock." },
      { heading: "Working with us from Sialkot", content: "Our office is in Rawalpindi. Sialkot clients work with us online through WhatsApp, video calls and weekly preview links, with fixed prices in PKR or USD agreed in writing." },
    ],
    caseStudyIds: ["nw-canvas", "doughi", "rebecca-minkoff", "solettos", "horizon-sole", "million-dollar-funnels"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Export Catalogue & RFQ Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Specifications, certifications and RFQ forms for importers"],
      ["Sample & Order Tracker", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Samples, approvals, bulk orders and buyer deadlines"],
      ["Export ERP with Documentation", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Orders, production, QC records, invoices and packing lists"],
      ["Wholesale B2B Store", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Buyer logins, price tiers, repeat orders and online payments"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Sialkot Exporters",
    services: [
          {
                icon: "⚽",
                title: "Export Catalogue & RFQ",
                text: "Product catalogues with specifications and RFQ forms that reach importers abroad.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          },
          {
                icon: "🧪",
                title: "Sample & Order Tracking",
                text: "Every sample, approval and bulk order tracked against buyer deadlines."
          },
          {
                icon: "🛃",
                title: "Shipment Documentation",
                text: "Invoices, packing lists and certificates of origin generated per shipment."
          },
          {
                icon: "✅",
                title: "Quality & Compliance Records",
                text: "Inspection results, batch traceability and audit files for surgical and sports goods buyers."
          },
          {
                icon: "🛒",
                title: "B2B Store for Wholesale",
                text: "Online wholesale ordering for repeat buyers with their own price tiers.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🤖",
                title: "Buyer Email Automation",
                text: "Enquiry replies, follow-ups and quotation drafts handled with AI.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    highlights: {
      tag: "Sialkot Exporters",
      title: "Software for Sialkot's Export Industries",
      cards: [
        { icon: "⚽", title: "Sports Goods", text: "Catalogues for balls, gloves and teamwear with custom-order and branding requests." },
        { icon: "🩺", title: "Surgical & Dental Instruments", text: "Product catalogues with specifications, certifications and distributor enquiries." },
        { icon: "👜", title: "Leather & Apparel", text: "Sample tracking, buyer approvals and production status for every order." },
        { icon: "📦", title: "Shipment Documentation", text: "Order, invoice and shipping document management so nothing is missed at dispatch." },
      ],
    },
    faqs: [
      { question: "Can international buyers place orders through the website?", answer: "Yes. We build RFQ and custom-order forms, distributor logins with their own prices, and order status pages buyers can check themselves." },
      { question: "Do you also handle SEO for export websites?", answer: "Yes. We optimise product and category pages for the searches buyers in Europe and North America make, and build the site to load fast worldwide." }, {"question": "Can the software calculate piece-rate wages for our workers?", "answer": "Yes. Supervisors record completed pieces per worker and operation, rates are set per product, and the system calculates monthly wages, advances and deductions automatically, for the main unit and outside workshops."}, {"question": "Do you work with Sialkot companies without an office in the city?", "answer": "Yes. Our office is in Rawalpindi and we work with Sialkot businesses through video calls, WhatsApp and weekly preview links. For larger systems we can visit for the first workshop and for staff training."}],
  },
  "software-house-sargodha": {
    metaTitle: "Software House in Sargodha | Websites, Apps & ERP",
    metaDescription: "Software house for Sargodha kinnow traders, growers and shops: grower ledgers, stock systems, websites and apps. Fixed PKR prices and full code ownership.",
    guideExtra: [{"heading": "Grower payments and advances", "content": "Kinnow factories and commission agents in Sargodha pay hundreds of growers, many of whom take advances before the season. Keeping this in registers leads to disputes when the fruit is weighed and graded. We build a grower ledger where each advance, each delivery with its weight and grade, and each payment is recorded once, and the balance is always visible. Growers can receive a statement on WhatsApp, and the owner can see total advances outstanding before deciding on new ones."}, {"heading": "Choosing a software house in Sargodha", "content": "Most Sargodha businesses work with a software team outside the city, so judge them on how they work rather than where they sit. Ask for a demonstration of a system already in use, a fixed price in writing for each stage, and ownership of the code and data. For seasonal businesses the timing matters most: agree a delivery date well before the season starts, with time to train staff, and ask who will be on call during the busiest weeks."}],
    guideTitle: "Software and Websites for Sargodha Businesses",
    guide: [
      { heading: "Kinnow and citrus trade", content: "Sargodha is Pakistan's citrus centre, and kinnow growers, processors and exporters handle large seasonal volumes in a short window. Tools for grower purchases, grading, packing house stock, dispatch and export documents help keep the season organised." },
      { heading: "Agriculture and dealers", content: "Seed, fertiliser, pesticide and machinery dealers across the district manage stock and customer credit. A simple inventory and ledger system with SMS or WhatsApp payment reminders reduces errors and late payments." },
      { heading: "Education", content: "Sargodha's university, colleges and private academies need admission, fee and results systems, plus websites that rank when parents and students search." },
      { heading: "Local businesses on Google", content: "Clinics, shops and service businesses in Sargodha, Bhalwal and Kot Momin win more calls with a complete Google Business Profile, a fast website and regular reviews from real customers." },
      { heading: "Working with us from Sargodha", content: "Our office is in Rawalpindi. Sargodha clients work with us online through WhatsApp, video calls and weekly preview links, with fixed PKR prices agreed before work starts." },
    ],
    caseStudyIds: ["egg-produce", "subdiv", "zingo-assist", "motion-graphic-explainers", "top-performance", "devsynx-platform"],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Kinnow Factory System", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Fruit intake, grading lines, cartons, containers and margins per lot"],
      ["Cold Storage Management", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Chambers, client stock, rent and release slips"],
      ["Farm & Packing Staff App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Offline data entry for farm and packing teams"],
      ["Exporter Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Orchards, capacity and certifications for foreign buyers"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Sargodha's Kinnow and Agri Businesses",
    services: [
          {
                icon: "🍊",
                title: "Kinnow Factory Software",
                text: "Fruit intake, waxing and grading lines, carton stock and export containers per season."
          },
          {
                icon: "❄️",
                title: "Cold Storage Management",
                text: "Chamber occupancy, client stock, rent and release slips."
          },
          {
                icon: "🚛",
                title: "Season Dispatch Tracking",
                text: "Trucks, drivers and deliveries to Karachi port and domestic buyers."
          },
          {
                icon: "📱",
                title: "Offline Farm Apps",
                text: "Data entry apps for farm and packing staff that sync when signal returns.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🎓",
                title: "Academy Management",
                text: "Admissions, fees and attendance for colleges and academies around University Road."
          },
          {
                icon: "🌐",
                title: "Exporter Websites",
                text: "Websites that present your orchards, capacity and certifications to foreign buyers.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          }
    ],
    highlights: {
      tag: "Sargodha Industries",
      title: "Software for Sargodha's Citrus, Agri and Education Sectors",
      cards: [
        { icon: "🍊", title: "Kinnow Processing & Export", text: "Grower purchases, grading, packing lines, cold storage and export orders in one system." },
        { icon: "🚚", title: "Season Logistics", text: "Truck dispatch, delivery tracking and buyer updates during the peak season." },
        { icon: "🎓", title: "Colleges & Academies", text: "Admissions, fees, attendance and parent communication." },
        { icon: "🏪", title: "Retail & Wholesale", text: "POS, stock across branches and credit customer ledgers." },
      ],
    },
    faqs: [
      { question: "Can the system handle the busy season?", answer: "Yes. We design for peak weeks: fast data entry screens, offline mobile apps for packing and farm staff, and daily summary reports for owners." },
      { question: "Can you track profit per lot or per buyer?", answer: "Yes. We record costs from purchase through packing and freight so you can see margins per lot, per buyer and per season." },
      { question: "Can growers and buyers get their statements on WhatsApp?", answer: "Yes. The system can send each grower or buyer a statement with deliveries, payments and the remaining balance on WhatsApp or as a printed slip." },
    ],
  },

  "software-house-gujrat": {
    metaTitle: "Software House in Gujrat | Websites, Apps & ERP",
    metaDescription: "Software house for Gujrat, Lalamusa and Kharian businesses: websites, mobile apps, dealer and stock systems and ERP, with fixed PKR pricing and full code ownership.",
    guideExtra: [{"heading": "Serving Gujrat, Lalamusa and Kharian", "content": "We work with businesses across Gujrat district, including Lalamusa, Kharian and Sarai Alamgir, as well as Gujrat city itself. Our office is in Rawalpindi, on the GT Road route, so projects run online through WhatsApp, video calls and a weekly demo link. An in-person kick-off meeting can be arranged at our Rawalpindi office. Many families in the district have relatives abroad, so we also build websites and apps that let overseas customers order, pay and track deliveries back home."}, {"heading": "What a software house project in Gujrat looks like", "content": "Most projects start with a short call about the problem: lost dealer orders, stock that does not match, or no website that shows up on Google. We then send a written scope listing every screen and report, a fixed price for each phase and a timeline. You see working screens every week on a test link, and nothing goes live until you approve it. After launch you get the source code, the server and domain logins, and a support period for fixes."}, {"heading": "Dealer orders and stock for fan and furniture makers", "content": "Fan, furniture and ceramics makers in Gujrat usually sell through dealers in other cities, and orders arrive by phone and WhatsApp at all hours. A simple dealer ordering system lets each dealer sign in, see current prices and available stock, place an order and check what they still owe. The factory sees every order in one list, plans production against it and prints dispatch notes, so nothing depends on one person's phone or memory."}, {"heading": "How to choose a software house in Gujrat", "content": "There are few software companies inside Gujrat itself, so most businesses here work with a team in Rawalpindi, Islamabad or Lahore. Whoever you choose, ask to try a system they have already delivered, get the price and delivery date in writing for each stage, and make sure the code, domain and data will belong to you. Ask how support works after launch and who answers when something breaks. Starting with one small, paid first stage is a sensible way to test a new company before a larger project."}],
    guideTitle: "Software and Websites for Gujrat Businesses",
    guide: [
      { heading: "Furniture, ceramics and fans", content: "Gujrat is known for furniture, ceramics, pottery and electric fans. Online catalogues with clear photos, sizes and prices, plus WhatsApp ordering, help these makers reach customers across Pakistan and overseas buyers." },
      { heading: "Families abroad and remittances", content: "Many Gujrat families have relatives in Europe and the Gulf. Websites for property, schools and services often serve both local customers and overseas Pakistanis, so they need clear English and Urdu content and WhatsApp contact that works across time zones." },
      { heading: "Education and training", content: "The city's university, colleges and private academies need admission forms, fee collection and results portals that parents and students can use on their phones." },
      { heading: "Getting found on Google Maps", content: "For shops, clinics and service businesses in Gujrat, Kharian and Lalamusa, a complete Google Business Profile, a fast website and regular reviews are often the quickest way to get more calls." },
      { heading: "Working with us from Gujrat", content: "Our office is in Rawalpindi, a short drive away. Gujrat clients work with us online through WhatsApp, video calls and weekly preview links, with fixed PKR prices agreed in writing." },
    ],
    caseStudyIds: ["alpha-ahead-real-estate", "entiix", "employee-security-crm", "ai-calling-agent", "rbo-accounting", "google-workspace-security"],
    servicesTitle: "What We Build for Gujrat Companies",
    services: [
      { icon: "📦", title: "Dealer & Distributor Portals", text: "Dealers in other cities see their prices, credit limit and stock, place orders and track dispatch from a phone." },
      { icon: "🏭", title: "Production & Inventory", text: "Raw material, work-in-progress and finished goods for fan, furniture and ceramics units, with seasonal planning." },
      { icon: "🛋️", title: "Catalogue & Showroom Websites", text: "Product catalogues with sizes, finishes and prices that bring enquiries from Lahore, Islamabad and abroad.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
      { icon: "📱", title: "Owner Apps for Overseas Families", text: "Android and iOS apps that show sales, rent, expenses and site photos to owners living in Europe or the Gulf.", href: "/services/mobile-app-development/", linkLabel: "Mobile Apps" },
      { icon: "🏠", title: "Installment & Rent Management", text: "Property installments, tenant rent, receipts and automatic reminders by SMS or WhatsApp." },
      { icon: "🤖", title: "WhatsApp & AI Automation", text: "Order confirmations, payment reminders and enquiry replies handled automatically.", href: "/ai-automation-agency/", linkLabel: "AI Automation" },
    ],
    keepFaqs: [0, 1, 3],
    pricing: [
      ["Dealer & Distributor Portal", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Dealer logins, prices, credit, orders and dispatch tracking"],
      ["Fan or Furniture Factory ERP", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Production, inventory, warranty claims and costing"],
      ["Overseas Owner App", "6 – 12 Weeks", "PKR 200,000 – 700,000", "Sales, rent, expenses and site photos for owners abroad"],
      ["Showroom Catalogue Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Products, finishes and prices with WhatsApp enquiries"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    highlights: {
      tag: "Gujrat Industries",
      title: "Software for Gujrat's Fan, Furniture and Overseas-Owned Businesses",
      cards: [
        { icon: "🌀", title: "Fan Manufacturers", text: "Dealer ordering, seasonal production planning, warranty claims and spare-parts stock." },
        { icon: "🪑", title: "Furniture & Ceramics", text: "Online catalogues with finishes and sizes, custom order tracking and showroom stock." },
        { icon: "✈️", title: "Overseas Owners", text: "Phone dashboards for sales, rent, expenses and construction progress, with WhatsApp alerts." },
        { icon: "🏘️", title: "Property & Installments", text: "Plot and house installment plans, receipts, reminders and buyer statements." },
      ],
    },
    faqs: [ {"question": "Do you work with businesses in Lalamusa and Kharian?", "answer": "Yes. We work with clients across Gujrat district, including Lalamusa and Kharian, online through WhatsApp and video calls, with prices fixed in PKR before work starts."},
      { question: "Can you manage warranty claims for a fan manufacturer?", answer: "Yes. Dealers or customers register a claim with the serial number and photos, your service team tracks it to repair or replacement, and you see which models and batches cause the most claims." },
      { question: "Can buyers abroad pay installments for a property in Gujrat?", answer: "Yes. We build installment systems with payment schedules, online or bank receipts, automatic reminders and statements that buyers living abroad can check at any time." },
      { question: "Can our dealers place orders online instead of by phone?", answer: "Yes. Each dealer gets a login to see prices and stock, place orders and view their balance, while your team sees all orders in one place and prints dispatch notes from them." },
    ],
  },

  "software-house-abbottabad": {
    metaTitle: "Software House in Abbottabad | Websites & Apps",
    metaDescription: "Software house for Abbottabad hotels, schools and businesses: booking websites, management systems and mobile apps. Fixed PKR prices, work online with us.",
    guideExtra: [{"heading": "Getting found on Google in Abbottabad", "content": "Visitors heading to Nathia Gali and the Galiyat, students and families from across Hazara all search on Google before they call. For a hotel, school, clinic or shop in Abbottabad, the first step is a verified Google Business Profile with the right category, photos and genuine reviews, followed by a fast website with a WhatsApp button and a page for each service. We set up both and show you, from your own Search Console and Business Profile, how many people found you and called."}, {"heading": "Choosing a software house for an Abbottabad business", "content": "Abbottabad has fewer software companies than Islamabad, so many businesses hire a freelancer or a company elsewhere. Whoever you choose, ask to see live work, get a fixed price in PKR with milestones, make sure the domain, hosting and code are registered in your name, and agree in writing what support costs after launch. Our office is in Rawalpindi, about two to three hours away, and most of our work with Abbottabad clients happens over video calls and WhatsApp, with visits for training when needed."}],
    guideTitle: "Software and Websites for Abbottabad Businesses",
    guide: [
      { heading: "Tourism and hospitality", content: "Abbottabad sits on the route to Nathia Gali, Murree and the northern areas. Hotels, guest houses and tour operators need booking websites with availability, online payment or deposits, WhatsApp contact and pages that rank when travellers search." },
      { heading: "Schools and colleges", content: "Abbottabad is known for its schools, colleges and military institutions. Admission forms, fee management, results portals and parent apps reduce office work and make communication easier." },
      { heading: "Healthcare", content: "Hospitals, clinics and labs serving Hazara Division can offer appointment booking, report downloads and WhatsApp reminders through a simple patient portal." },
      { heading: "Local shops and services", content: "Shops, restaurants and service businesses in Abbottabad, Mansehra and Havelian win more customers with a fast website, a complete Google Business Profile and regular reviews." },
      { heading: "Working with us from Abbottabad", content: "Our office is in Rawalpindi, about two hours away. Abbottabad clients work with us online through WhatsApp, video calls and weekly preview links, and larger projects can include on-site visits." },
    ],
    caseStudyIds: ["ygi-holiday-homes", "saviored", "quickdoctor-ie", "alphamedi-assist", "devsynx-attendance-hr", "google-review-removal"],
    keepFaqs: [0, 2, 3],
    pricing: [
      ["Hotel & Guest House Booking", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Live availability, seasonal rates, advance payments and WhatsApp confirmations"],
      ["School or College Portal", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Admissions, hostel, fees, results and parent app"],
      ["Clinic Appointment System", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Online booking, patient records, prescriptions and reminders"],
      ["Tourism or Business Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Photo galleries, maps, reviews and WhatsApp enquiries"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Abbottabad and Hazara",
    services: [
      { icon: "🏔️", title: "Hotel & Guest House Booking", text: "Direct bookings for properties in Nathia Gali, Thandiani and Abbottabad, so you pay less commission to booking sites." },
      { icon: "🎓", title: "School, College & Hostel Systems", text: "Admissions, hostel allocation, fees and results for institutions that take students from across Pakistan." },
      { icon: "🩺", title: "Hospital & Clinic Software", text: "OPD queues, appointments, lab reports and billing for hospitals and clinics serving Hazara." },
      { icon: "🗺️", title: "Tourism Websites", text: "Tour operator and resort sites with packages, galleries and enquiry forms that rank for travel searches.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
      { icon: "📱", title: "Mobile Apps", text: "Booking, student and patient apps for Android and iOS built in Flutter.", href: "/services/mobile-app-development/", linkLabel: "Mobile Apps" },
      { icon: "⭐", title: "Reviews & Reputation", text: "Automatic review requests after a stay or visit, and alerts when a new review appears." },
    ],
    highlights: {
      tag: "Abbottabad Sectors",
      title: "Software for Abbottabad's Tourism, Education and Healthcare",
      cards: [
        { icon: "🏨", title: "Seasonal Tourism", text: "Handle summer and snowfall peaks with online bookings, deposits and channel calendars." },
        { icon: "🏫", title: "Education Hub", text: "Portals for schools, colleges and academies, including hostel and transport fees." },
        { icon: "🏥", title: "Regional Healthcare", text: "Systems for hospitals and clinics that see patients from across Hazara." },
        { icon: "🛍️", title: "Local Retail", text: "POS and stock for shops in Supply Bazaar and Mandian, with online orders." },
      ],
    },
    faqs: [
      { question: "Can a school or college take admission forms and fees online?", answer: "Yes. Students apply online, upload documents and pay fees through bank or mobile wallet payments, and your office reviews applications and issues fee vouchers from one dashboard." },
      { question: "Do you visit Abbottabad for meetings?", answer: "Yes. Abbottabad is about two hours from our Islamabad team, so we can hold the kickoff and key reviews in person. Weekly progress calls happen online." }, {"question": "How much does a website cost for an Abbottabad business?", "answer": "With DEVSYNX, a business website with five to ten pages and a WhatsApp button starts from about PKR 35,000, an online store from about PKR 60,000, and custom systems such as school or booking software from about PKR 150,000, with a fixed written quote."}],
  },

  "software-house-hyderabad": {
    metaTitle: "Software House in Hyderabad Sindh | Web & Apps",
    metaDescription: "Software house for Hyderabad, Sindh: Urdu and English websites, trading and stock systems and mobile apps. Fixed PKR prices, quote in 48 hours.",
    guideTitle: "Software and Websites for Hyderabad Businesses",
    guide: [
      { heading: "Trade, bangles and local industry", content: "Hyderabad's businesses range from the bangle industry and wholesale markets to agriculture and food processing across interior Sindh. Inventory, dealer ledgers and order tracking help traders and manufacturers keep accurate stock and credit records." },
      { heading: "Sindhi, Urdu and English audiences", content: "Customers in Hyderabad and interior Sindh often prefer Urdu or Sindhi. Websites with Urdu content, clear icons and WhatsApp contact reach far more people than English-only sites." },
      { heading: "Education and healthcare", content: "Universities, colleges, schools, hospitals and clinics need admissions, fee collection, appointment booking and results portals that work smoothly on mobile phones." },
      { heading: "Selling online", content: "Local brands, from bangles and clothing to food products, can reach customers across Pakistan with an online store, cash on delivery, courier booking and WhatsApp ordering." },
      { heading: "Working with us from Hyderabad", content: "Our office is in Rawalpindi. Hyderabad clients work with us online through WhatsApp, video calls and weekly preview links, with fixed PKR prices agreed before work starts." },
    ],
    caseStudyIds: ["egg-produce", "employee-security-crm", "installmentguard", "saviored", "top-performance", "whatsapp-business-api"],
    keepFaqs: [0, 2, 3],
    pricing: [
      ["Wholesale & Salesman Order System", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Route order booking app, warehouse dispatch, shop balances and recoveries"],
      ["Factory Stock & Orders (SITE / Kotri)", "6 – 16 Weeks", "PKR 250,000 – 1,100,000", "Raw material, production, finished goods and buyer orders"],
      ["Student & Fee Portal", "4 – 8 Weeks", "PKR 150,000 – 500,000", "Admissions, fee vouchers, results and parent SMS"],
      ["Business Website", "2 – 3 Weeks", "PKR 35,000 – 120,000", "Products or services, Sindhi/Urdu/English text, WhatsApp enquiries"],
      ["Monthly Maintenance & SLA", "Ongoing", "From PKR 25,000 / mo", "Monitoring, security patches, bug fixes, backups, small feature changes"],
    ],
    servicesTitle: "Services for Hyderabad and Interior Sindh",
    services: [
      { icon: "🚚", title: "Salesman Route Apps", text: "Order booking, shop visits and cash recovery on Android phones for distributors covering interior Sindh.", href: "/services/mobile-app-development/", linkLabel: "Mobile Apps" },
      { icon: "🏬", title: "Wholesale & Dealer Ledgers", text: "Credit limits, daily rates and statements for grain, cotton and general traders." },
      { icon: "💍", title: "Bangle & Handicraft Sellers", text: "Online catalogues and stores that let Hyderabad makers sell bangles and crafts across Pakistan and abroad.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce" },
      { icon: "🏭", title: "Factory Systems for SITE & Kotri", text: "Stock, production and buyer orders for textile, food and packaging units." },
      { icon: "🎓", title: "Student & Fee Portals", text: "Admissions, fee collection and results for colleges and academies near Jamshoro." },
      { icon: "🌐", title: "Multilingual Websites", text: "Sites in English, Urdu and Sindhi that reach customers across the province.", href: "/services/custom-web-development/", linkLabel: "Web Development" },
    ],
    highlights: {
      tag: "Hyderabad Sectors",
      title: "Software for Hyderabad's Trade, Industry and Education",
      cards: [
        { icon: "🌾", title: "Grain & Produce Trade", text: "Purchase, storage and sale records with daily market rates." },
        { icon: "🛣️", title: "Karachi Supply Chains", text: "Order and dispatch tracking for suppliers delivering to Karachi buyers." },
        { icon: "🏫", title: "Education Sector", text: "Systems for colleges, academies and hostels serving Jamshoro's students." },
        { icon: "🛍️", title: "Retail & Online Sales", text: "POS for shops in Saddar and Latifabad, plus online stores." },
      ],
    },
    faqs: [
      { question: "Can a factory in Kotri or the SITE area track stock and buyer orders online?", answer: "Yes. We build systems that record raw material, production and finished goods, link them to buyer orders and show owners what is ready, pending and late, on a computer or a phone." },
    ],
  },

  "app-development-company-dallas": {
    guideExtra: [{"heading": "What an app costs for a Dallas business", "content": "Most apps we build cost about $700 to $2,500 at a fixed USD price per milestone. A simple booking or lead app with login and a few screens sits at the lower end; an app with payments, a technician view, maps and a web admin panel sits at the upper end. Dallas–Fort Worth app agencies typically quote tens of thousands of dollars for similar scope because local rates are $100 to $200 an hour. Use our app cost calculator for an estimate based on your own features."}],
    metaTitle: "App Development Company in Dallas | iOS & Android",
    metaDescription: "App development for Dallas–Fort Worth businesses: iOS and Android apps for contractors, field service and bookings. Fixed USD price, most apps $700–2,500.",
    guideTitle: "Planning a Mobile App for a Dallas–Fort Worth Business",
    guide: [{"heading": "Start with the job the app must do", "content": "The apps that succeed solve one clear job: letting a customer book and pay, letting a technician close a job on site, or letting a sales rep check stock and place an order. We start by mapping that job with you, then design only the screens it needs for the first release."}, {"heading": "iOS, Android or both", "content": "Most Dallas businesses need both, because their customers and staff use both. We build one cross-platform app in React Native or Flutter, which keeps cost and maintenance close to a single app while still feeling native on each phone."}, {"heading": "The back office matters as much as the app", "content": "Behind every app is a web dashboard where your office team manages bookings, jobs, users and payments. We build both on one backend so data stays consistent, and connect them to tools you already use such as QuickBooks, HubSpot, Stripe or your CRM."}, {"heading": "Costs and timeline", "content": "A focused app MVP usually takes six to ten weeks and is quoted as a fixed USD price per milestone after a free call. Larger apps with several user types, payments and integrations take three to four months and are released in stages."}, {"heading": "Working with an offshore team from Dallas", "content": "Pakistan is 10 to 11 hours ahead of Central Time. Our team covers the early Dallas morning for calls and works while Dallas sleeps, so new builds are ready to test at the start of your day. All code lives in your GitHub organisation and all IP is assigned to your company."}],
    caseStudyIds: ["contractor-leads", "roofing-systems", "ai-calling-agent", "ballchart", "zingo-assist", "qualified-leads-x"],
    highlights: { tag: "DFW Apps", title: "Apps Dallas\u2013Fort Worth Businesses Ask Us For", cards: [
            {
                  icon: "🛠️",
                  title: "Contractors & Roofers",
                  text: "Lead capture, estimates and job tracking from the first call to the final invoice."
            },
            {
                  icon: "🏥",
                  title: "Healthcare Practices",
                  text: "Patient booking, reminders and secure messaging for clinics across the metroplex."
            },
            {
                  icon: "🏢",
                  title: "Corporate Teams",
                  text: "Internal apps for sales, inspections and approvals at Dallas headquarters."
            },
            {
                  icon: "🛍️",
                  title: "Retail & Restaurants",
                  text: "Ordering, loyalty and push campaigns for local and franchise brands."
            }
      ] },
    servicesTitle: "App Development Services in Dallas",
    services: [
          {
                icon: "🧰",
                title: "Field Service & Dispatch Apps",
                text: "Job scheduling, technician routing, photos, signatures and invoices for DFW contractors and home-service firms.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "📞",
                title: "AI Call Answering",
                text: "Voice agents that answer, qualify and book callers after hours, so leads from your app and ads are never missed.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "🏈",
                title: "Sports & Fan Apps",
                text: "Stats, schedules, live scores and team management, like the BallChart platform we built."
          },
          {
                icon: "🏪",
                title: "Franchise & Multi-Location Apps",
                text: "Ordering, loyalty and location finders shared across many DFW branches."
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "A first iOS and Android release in about 30 days for founders in Dallas and Plano.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          },
          {
                icon: "🎨",
                title: "App UX Design",
                text: "Clickable prototypes tested with real users before a line of code is written.",
                href: "/services/ui-ux-design/",
                linkLabel: "UI/UX Design"
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in USD, paid per milestone", "Core features, admin panel, store submission"],
      ["Field Service App", "8 – 14 Weeks", "Fixed price in USD, paid per milestone", "Scheduling, dispatch, offline mode, invoicing"],
      ["Dedicated App Developer", "Monthly, min. 1 month", "Flat monthly rate in USD", "Flutter or React Native engineer in your team"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in USD", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [ {"question": "Do you build apps for businesses across Dallas–Fort Worth?", "answer": "Yes. We work with businesses in Dallas, Fort Worth, Plano, Frisco, Arlington and Irving, remotely with live overlap each Central Time morning and a fixed USD price."},{ question: "Can the app send leads straight into our CRM?", answer: "Yes. Quote requests, bookings and calls captured in the app can go directly into HubSpot, Salesforce, GoHighLevel or your own CRM, with notifications to your sales team." }, { question: "Do you publish the app to the App Store and Google Play for us?", answer: "Yes. We prepare store listings, screenshots and privacy details, submit the app under your own developer accounts and handle reviewer questions until it is approved." }, { question: "Can my app work for technicians without signal on a job site?", answer: "Yes. We build offline-first apps that save job notes, photos and signatures on the phone and sync them automatically when the technician is back in coverage." }, {"question": "Is DEVSYNX located in Dallas?", "answer": "No. We are an offshore app development company based in Pakistan, serving Dallas–Fort Worth clients remotely with live overlap in the Central Time morning and fixed USD pricing."}, {"question": "How much does it cost to build an app for a Dallas business?", "answer": "It depends on features and integrations. A focused MVP is a fixed-price project of six to ten weeks; our app cost calculator gives a first estimate and you receive a written quote after a free call."}],
  },

  "app-development-company-houston": {
    caseStudyIds: ["sigma-smart-tech", "egg-produce", "alphamedi-assist", "quickdoctor-ie", "employee-security-crm", "roofing-systems"],
    highlights: { tag: "Houston Apps", title: "Apps for Houston's Energy, Medical and Logistics Sectors", cards: [
            {
                  icon: "⛑️",
                  title: "Safety & Compliance",
                  text: "Digital permits, toolbox talks and incident reports instead of paper."
            },
            {
                  icon: "🩺",
                  title: "Patient Experience",
                  text: "Booking, reminders and secure messaging for clinics and specialists."
            },
            {
                  icon: "📦",
                  title: "Distribution",
                  text: "Route planning, delivery photos and customer notifications."
            },
            {
                  icon: "🔌",
                  title: "Connected Devices",
                  text: "Bluetooth and Wi-Fi device apps for equipment and smart homes."
            }
      ] },
    servicesTitle: "App Development Services in Houston",
    services: [
          {
                icon: "🛢️",
                title: "Industrial Field Apps",
                text: "Inspections, safety checklists and asset logs for energy and industrial crews, with offline mode.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🏥",
                title: "Healthcare & Telehealth Apps",
                text: "Appointment, telehealth and patient apps for practices around the Texas Medical Center."
          },
          {
                icon: "🚢",
                title: "Logistics & Delivery Apps",
                text: "Driver apps, proof of delivery and shipment tracking for Houston's port and distribution businesses."
          },
          {
                icon: "🏠",
                title: "Smart Home & IoT Apps",
                text: "Device control and monitoring apps like the one we built for Sigma Smart Tech."
          },
          {
                icon: "🌾",
                title: "Supply Chain Apps",
                text: "Ordering and delivery tracking for food and produce suppliers, as in our Egg Produce project."
          },
          {
                icon: "🤖",
                title: "AI Assistants",
                text: "Chat and voice assistants that handle bookings and common questions.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in USD, paid per milestone", "Core features, admin panel, store submission"],
      ["Offline Field / Inspection App", "8 – 14 Weeks", "Fixed price in USD, paid per milestone", "Forms, photos, GPS, sync and PDF reports"],
      ["Telehealth or Booking App", "8 – 16 Weeks", "Fixed price in USD, paid per milestone", "Appointments, video, payments and reminders"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in USD", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [{ question: "Can you build HIPAA-ready healthcare apps?", answer: "We build healthcare apps with encrypted data, access controls, audit logs and hosting on HIPAA-eligible cloud services, and we sign a Business Associate Agreement where the project requires it." }],
  },

  "app-development-company-calgary": {
    guideExtra: [{"heading": "What an app costs for a Calgary business", "content": "Most apps we build cost roughly CAD 1,000 to 3,500 at a fixed price per milestone. A booking or lead app with a few screens is at the lower end; a field app with offline forms, photos, GPS and a web admin panel is at the upper end. Calgary agencies commonly charge CAD 130 to 200 an hour, so local quotes for the same scope are usually much higher. Use our app cost calculator for an estimate from your own feature list."}, {"heading": "Field apps that work outside the city", "content": "Energy, agriculture and trades crews across Alberta often work where mobile signal is weak. We build apps that save inspections, checklists, photos and signatures on the phone and sync when the connection returns, so nothing is lost on a rural site or a long drive between jobs."}, {"heading": "Working hours between Calgary and our team", "content": "Pakistan is 11 to 12 hours ahead of Calgary depending on daylight saving. Our engineers work into their evening to cover your early morning for calls and reviews, and the build continues while Calgary sleeps, so feedback you give in the morning is usually in the next day's preview."}],
    metaTitle: "App Development Company in Calgary | iOS & Android",
    metaDescription: "App development for Calgary and Alberta: field inspection, booking and trades apps for iOS and Android. Fixed CAD price per milestone, you own the code.",
    guideTitle: "Planning a Mobile App for a Calgary Business",
    caseStudyIds: ["installmentguard", "devsynx-attendance-hr", "superhuman-mail", "saviored", "mdt-control", "contractor-leads"],
    highlights: { tag: "Calgary Apps", title: "Apps for Alberta's Energy, Agri and Trades Businesses", cards: [
            {
                  icon: "⚡",
                  title: "Energy Services",
                  text: "Inspection, maintenance and safety apps for field technicians."
            },
            {
                  icon: "🌾",
                  title: "Agriculture",
                  text: "Farm records, equipment logs and grain delivery tracking."
            },
            {
                  icon: "🏗️",
                  title: "Construction & Trades",
                  text: "Daily reports, photos, timesheets and change orders."
            },
            {
                  icon: "🏙️",
                  title: "Local Startups",
                  text: "MVPs for founders building in Calgary's tech community."
            }
      ] },
    servicesTitle: "App Development Services in Calgary",
    services: [
          {
                icon: "❄️",
                title: "Rugged Field Apps",
                text: "Apps that work in the cold, with gloves and without signal, for energy, construction and agriculture crews.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "⏱️",
                title: "Workforce & Timesheet Apps",
                text: "Clock-in, job costing and payroll exports, based on the attendance system we built."
          },
          {
                icon: "🏭",
                title: "Industrial Monitoring",
                text: "Dashboards and alerts for equipment and sensors, drawing on our MDT Control SCADA work."
          },
          {
                icon: "🎓",
                title: "Learning Apps",
                text: "Course and training apps, like the Saviored e-learning platform."
          },
          {
                icon: "💳",
                title: "Payments & Installments",
                text: "Recurring billing and installment tracking apps."
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "Launch-ready iOS and Android apps for Calgary founders in about 30 days.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in CAD, paid per milestone", "Core features, admin panel, store submission"],
      ["Offline Field App", "8 – 14 Weeks", "Fixed price in CAD, paid per milestone", "Forms, photos, GPS, offline sync"],
      ["Dedicated App Developer", "Monthly, min. 1 month", "Flat monthly rate in CAD", "Engineer working in Mountain Time mornings"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in CAD", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [ {"question": "Do you have an office in Calgary?", "answer": "No. We are a remote app development company based in Pakistan, working with Calgary and Alberta businesses online with early-morning Mountain Time calls, a fixed CAD price and full code ownership."},{ question: "How long does a field app take to build?", answer: "A focused field app with forms, photos and offline sync usually takes 8 to 14 weeks. We release a first version to a small crew early, collect feedback from the field and then roll it out to everyone." }, { question: "Do you build apps that work in very cold weather?", answer: "Yes. We design for field conditions: large buttons that work with gloves, high-contrast screens for bright snow, and offline storage so crews can keep working where there is no signal, with data syncing later." }, { question: "Can the app connect to our existing accounting or payroll system?", answer: "Yes. We connect timesheets, job costs and invoices to tools such as QuickBooks or Xero, or to your own system through an API, so the office does not re-enter data." }, { question: "Can you invoice a Canadian company in CAD?", answer: "Yes. We quote and invoice in CAD, sign Canadian-law contracts on request and assign all IP to your company." }],
  },

  "app-development-company-melbourne": {
    caseStudyIds: ["suuvo", "spicify-app", "glitchy-digital-marketing", "purrchase-ai", "quickdoctor-ie", "zingo-assist"],
    highlights: { tag: "Melbourne Apps", title: "Apps for Melbourne's Consumer, Health and Hospitality Brands", cards: [
            {
                  icon: "🍽️",
                  title: "Food & Venues",
                  text: "Ordering and loyalty for cafés and restaurants."
            },
            {
                  icon: "🏃",
                  title: "Sport & Fitness",
                  text: "Bookings, memberships and training apps."
            },
            {
                  icon: "🎓",
                  title: "Education",
                  text: "Student, course and campus apps."
            },
            {
                  icon: "🧑‍💻",
                  title: "Startups",
                  text: "MVPs and second versions for funded teams."
            }
      ] },
    servicesTitle: "App Development Services in Melbourne",
    services: [
          {
                icon: "📱",
                title: "Consumer & Social Apps",
                text: "Feeds, profiles, chat and creator tools, like Suuvo and Spicify.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "☕",
                title: "Hospitality Apps",
                text: "Ordering, loyalty and table booking for cafés, restaurants and venues."
          },
          {
                icon: "🩺",
                title: "Health & Telehealth",
                text: "Booking and consultation apps, drawing on our QuickDoctor work."
          },
          {
                icon: "🛍️",
                title: "Shopping Apps",
                text: "AI-assisted shopping and e-commerce apps such as Purrchase AI."
          },
          {
                icon: "🎨",
                title: "App UX Design",
                text: "Research, prototypes and design systems before development.",
                href: "/services/ui-ux-design/",
                linkLabel: "UI/UX Design"
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "A first release in about 30 days for Melbourne founders.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in AUD, paid per milestone", "Core features, admin panel, store submission"],
      ["Consumer / Social App", "10 – 16 Weeks", "Fixed price in AUD, paid per milestone", "Profiles, feeds, chat, notifications, analytics"],
      ["Dedicated App Developer", "Monthly, min. 1 month", "Flat monthly rate in AUD", "Engineer overlapping the AEST afternoon"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in AUD", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [{ question: "Do you sign NDAs and Australian contracts?", answer: "Yes. We sign an NDA before discussing your idea and can work under an Australian-law services agreement that assigns all intellectual property to your company." }, { question: "Do you work with Australian startups after launch?", answer: "Yes. Many founders keep us on a monthly retainer after launch to ship new features, fix issues and keep the app updated for each new iOS and Android release." }, { question: "Can you take over an app another agency started?", answer: "Yes. We review the existing code, fix urgent issues, document what is there and then continue development, or recommend a rebuild only if the code cannot be maintained." }, { question: "How do you work across the time difference with Melbourne?", answer: "Pakistan is 5 to 6 hours behind Melbourne, so our morning overlaps your afternoon for live calls, and you wake up to finished work and a written update." }],
  },

  "app-development-company-dubai": {
    metaTitle: "Mobile App Development Company in Dubai & UAE",
    extraKeywords: ["mobile app development company uae", "mobile app development company dubai", "app development company uae", "mobile app developers dubai"],
    caseStudyIds: ["zeparty", "horizone-invest", "ygi-holiday-homes", "ustaad-ae", "whatsapp-business-api", "fix-it-bilal"],
    highlights: { tag: "Dubai Apps", title: "Apps Dubai Businesses Ask Us For", cards: [
            {
                  icon: "🏢",
                  title: "Property",
                  text: "Listings, investor portals and short-term rental bookings."
            },
            {
                  icon: "🛠️",
                  title: "Home Services",
                  text: "Technician booking, live tracking and payments."
            },
            {
                  icon: "🛍️",
                  title: "Retail",
                  text: "Shopping apps with loyalty and delivery."
            },
            {
                  icon: "🎟️",
                  title: "Events & Lifestyle",
                  text: "Tickets, guest lists and social features."
            }
      ] },
    servicesTitle: "App Development Services in Dubai",
    services: [
          {
                icon: "🌐",
                title: "Arabic & English Apps",
                text: "Right-to-left Arabic layouts and bilingual content built in from the first screen.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🏙️",
                title: "Real Estate & Holiday Home Apps",
                text: "Listings, viewings and booking apps, like our YGI Holiday Homes and Horizone Invest projects."
          },
          {
                icon: "🔧",
                title: "On-Demand Service Apps",
                text: "Booking, tracking and payments for home services, as in Fix It Bilal."
          },
          {
                icon: "🎉",
                title: "Social & Events Apps",
                text: "Event discovery, tickets and social features, like Zeparty."
          },
          {
                icon: "💬",
                title: "WhatsApp Integration",
                text: "Bookings, confirmations and support over the WhatsApp Business API."
          },
          {
                icon: "💳",
                title: "Payments & BNPL",
                text: "Card, Apple Pay and buy-now-pay-later options such as Tabby or Tamara."
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in AED, paid per milestone", "Core features, Arabic/English, store submission"],
      ["Booking / On-Demand App", "8 – 14 Weeks", "Fixed price in AED, paid per milestone", "Customer + provider apps, tracking, payments"],
      ["Dedicated App Developer", "Monthly, min. 1 month", "Flat monthly rate in AED", "Engineer overlapping Gulf working hours"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in AED", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [{ question: "Who owns the app and the code?", answer: "You do. The source code, design files and App Store and Google Play accounts belong to your company, and we transfer everything at each paid milestone." }, { question: "Do you build apps in Arabic?", answer: "Yes. We design right-to-left Arabic layouts alongside English, handle Arabic fonts and numbers correctly, and test both languages on iOS and Android." }],
  },

  "app-development-company-doha": {
    caseStudyIds: ["top-performance", "spicify-app", "superhuman-mail", "glitchy-digital-marketing", "devsynx-attendance-hr", "ai-calling-agent"],
    highlights: { tag: "Doha Apps", title: "Apps for Qatar's Retail, Services and Enterprise Teams", cards: [
            {
                  icon: "🛍️",
                  title: "Retail Brands",
                  text: "Catalogue, loyalty and delivery apps."
            },
            {
                  icon: "🏗️",
                  title: "Contractors",
                  text: "Workforce, attendance and site reporting apps."
            },
            {
                  icon: "🏨",
                  title: "Hospitality",
                  text: "Booking and guest service apps."
            },
            {
                  icon: "🏛️",
                  title: "Enterprises",
                  text: "Internal apps for approvals, requests and reporting."
            }
      ] },
    servicesTitle: "App Development Services in Doha",
    services: [
          {
                icon: "🛒",
                title: "Retail & Shopping Apps",
                text: "Shopping apps for Qatari retailers, building on our Top Performance e-commerce work.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🌐",
                title: "Arabic & English Apps",
                text: "Bilingual apps with right-to-left Arabic layouts."
          },
          {
                icon: "👥",
                title: "Staff & HR Apps",
                text: "Attendance, leave and field staff apps for companies with large teams."
          },
          {
                icon: "📧",
                title: "Productivity Apps",
                text: "Email, messaging and task apps, like Superhuman Mail."
          },
          {
                icon: "🤖",
                title: "AI Voice & Chat",
                text: "Assistants that answer customers in Arabic or English.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "First releases for Qatari founders in about 30 days.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          }
    ],
    pricing: [
      ["App MVP (iOS + Android)", "4 – 8 Weeks", "Fixed price in QAR, paid per milestone", "Core features, Arabic/English, store submission"],
      ["Retail / Loyalty App", "8 – 14 Weeks", "Fixed price in QAR, paid per milestone", "Catalogue, cart, loyalty, push campaigns"],
      ["Workforce App", "6 – 12 Weeks", "Fixed price in QAR, paid per milestone", "Attendance, leave, tasks, manager dashboard"],
      ["App Support & Updates", "Ongoing", "Monthly retainer in QAR", "OS updates, crash fixes, store compliance"],
    ],
    faqs: [{ question: "Do you provide designs before development starts?", answer: "Yes. We start with wireframes and a clickable prototype in both Arabic and English, review it with your team and only begin development once the screens are approved." }, { question: "Can you support the app after it launches?", answer: "Yes. Our monthly support plan covers crash monitoring, fixes, security updates and changes needed for each new iOS and Android version, plus small improvements." }, { question: "Can the app accept payments from customers in Qatar?", answer: "Yes. We integrate card payments and Apple Pay through payment gateways that operate in Qatar, and can add cash on delivery for retail orders." }, { question: "Can staff and managers use the same app?", answer: "Yes. We build role-based apps where staff see their own tasks, attendance and requests, and managers see team dashboards, approvals and reports." }, { question: "Can you build an attendance app for a Qatar company with many sites?", answer: "Yes. Staff clock in with GPS or QR codes at each site, managers approve leave and overtime in the app, and HR exports reports for payroll." }],
  },

  "software-development-company-riyadh": {
    metaDescription: "Software development company for Riyadh and Saudi businesses: internal tools, custom backend systems and APIs, and Next.js web apps. Fixed-scope proposals, full code ownership.",
    guideExtra: [{"heading": "Workflow and data processing tools", "content": "Many Riyadh teams still run approvals, purchase requests and reports through email and spreadsheets. We build workflow tools that route each request to the right approver, keep a history of every change and send reminders when something is waiting. For data-heavy work, we build tools that import files from your ERP, bank or suppliers, clean and match the records, and produce the reports your managers need without manual copy and paste. Each tool has role-based access, so staff only see what they are allowed to see, and an Arabic and English interface where your team needs it."}, {"heading": "Internal tools for Riyadh companies", "content": "Many Saudi companies still run approvals, procurement requests, HR requests and field reports through email and Excel. An internal tool brings these into one web app with roles, approvals, audit history and dashboards for managers, in Arabic and English. These projects are usually quick to deliver and pay back fast because they save hours every week."}, {"heading": "Next.js development in Saudi Arabia", "content": "We build customer-facing platforms and dashboards in Next.js because pages load fast on mobile, rank well in Google and support Arabic right-to-left layouts properly. For Saudi projects we add Hijri and Gregorian dates, Arabic number formatting where needed, and integrations with local payment gateways such as Mada through providers like HyperPay, Moyasar or Tap."}, {"heading": "E-invoicing and data protection", "content": "Systems that issue invoices in Saudi Arabia need to work with ZATCA e-invoicing (FATOORA) requirements, either by connecting to your accounting or ERP system or through an approved solution provider. Personal data is handled with the Saudi Personal Data Protection Law (PDPL) in mind, and we can host in a Saudi cloud region when data must stay in the Kingdom."}, {"heading": "How we work with Saudi clients", "content": "Pakistan is two hours ahead of Riyadh, so our working day overlaps most of yours. Projects run over video calls and WhatsApp with weekly demos on a live preview link, fixed prices in SAR or USD per milestone, and all source code in your own repository."}, {"heading": "Custom backend systems and APIs in Riyadh", "content": "Many Riyadh projects are not a new app but a better backend: one API that the website, mobile app and staff dashboard all use, integrations with ERP and accounting systems, payment gateways and delivery companies, and scheduled jobs that sync data overnight. We build backends in Node.js or Python with PostgreSQL, document every endpoint, add logging and monitoring, and host them in a Saudi or nearby cloud region when your data needs to stay close."}, {"heading": "Bespoke software or a ready-made system?", "content": "A ready-made system is the right choice when your process is standard, such as basic accounting or HR. Bespoke software makes sense when staff copy data between tools every day, when approvals follow rules that off-the-shelf tools cannot model, or when the software is part of what you sell. We often start with a short discovery workshop that compares both options with real costs, so you only build what is worth building."}, {"heading": "How to choose a software development company in Saudi Arabia", "content": "Ask for live projects with Arabic interfaces, a written fixed price per milestone, the team who will actually build the system, and a clear answer on ZATCA e-invoicing and data hosting. Check that source code, cloud accounts and domains will be registered to your company. Compare proposals on the same feature list, not on the headline price."}],
    h1Before: "Software Development Company in",
    metaTitle: "Software Company in Riyadh | Internal Tools & APIs",
    guideTitle: "Building Software for Saudi Arabia: What to Plan For",
    guide: [
      { heading: "Arabic first, not translated later", content: "Saudi users expect Arabic interfaces that read naturally from right to left, with Arabic fonts, numbers and dates handled correctly. We design Arabic and English versions together from the first screen, rather than translating an English product at the end, which avoids broken layouts and awkward text." },
      { heading: "ZATCA e-invoicing", content: "Businesses in Saudi Arabia must issue electronic invoices that meet ZATCA (FATOORA) requirements, and many must integrate their systems with ZATCA's platform. When we build sales, billing or ERP features for Saudi clients, invoice formats, QR codes and integration are planned from the start." },
      { heading: "Data protection and hosting", content: "Saudi Arabia's Personal Data Protection Law sets rules for collecting, using and transferring personal data. We keep personal data to what the system needs, document how it is processed and can host in Saudi or regional cloud regions when your sector or clients require it." },
      { heading: "Local payments", content: "Saudi customers pay with mada cards, Apple Pay, STC Pay and buy-now-pay-later services such as Tabby and Tamara. We integrate the payment gateways that support these methods, so checkout feels familiar to local customers." },
      { heading: "Internal tools and Next.js web platforms", content: "Many Riyadh companies need internal tools that replace spreadsheets and manual approvals: dashboards, request and approval workflows, inventory and field reporting. We build these as fast Next.js web applications with role-based access, so they work on any device without app store installs, and connect them to the systems you already use." },
    ],
    caseStudyIds: ["zeparty", "purrchase-ai", "superhuman-mail", "mizn-abayas", "ai-calling-agent", "whatsapp-business-api"],
    highlights: { tag: "Saudi Software", title: "What Saudi Businesses Ask Us to Build", cards: [
            {
                  icon: "🛒",
                  title: "Retail & Fashion",
                  text: "Online stores, loyalty and delivery for Saudi brands."
            },
            {
                  icon: "🏢",
                  title: "Enterprises",
                  text: "Portals, approvals and reporting for growing companies."
            },
            {
                  icon: "🚚",
                  title: "Logistics",
                  text: "Fleet, delivery and warehouse tools across Riyadh, Jeddah and Dammam."
            },
            {
                  icon: "🎓",
                  title: "Training & Education",
                  text: "Course, booking and certification platforms."
            }
      ] },
    servicesTitle: "Software We Build for Saudi Companies",
    services: [
          {
                icon: "🧾",
                title: "ZATCA E-Invoicing Integration",
                text: "Invoicing systems connected to ZATCA's FATOORA requirements, with QR codes and compliant tax invoices.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "🛍️",
                title: "E-commerce for Saudi Brands",
                text: "Stores with Mada, Apple Pay and buy-now-pay-later options, in Arabic and English.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "📱",
                title: "Arabic-First Apps",
                text: "Mobile and web apps designed right-to-left from the first screen.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "🤖",
                title: "Arabic AI Agents",
                text: "Voice and chat agents that answer and qualify customers in Arabic.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "🎉",
                title: "Consumer & Social Platforms",
                text: "Events, communities and content apps, like our Zeparty platform."
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers working Saudi business hours, billed monthly in SAR or USD.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in SAR, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in SAR", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in SAR", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in SAR", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [ {"question": "Can you build workflow and approval tools for our team?", "answer": "Yes. We build approval and workflow tools with request forms, approver routing, reminders, a full change history and reports, connected to the systems you already use where they offer an API."},{ question: "Can you work with teams in Jeddah and Dammam as well?", answer: "Yes. We work remotely with companies across Saudi Arabia, holding video calls during Saudi business hours and sharing progress in a weekly demo and a shared project board." }, { question: "Can you make our invoicing compliant with ZATCA e-invoicing?", answer: "Yes. We build or update invoicing systems to produce compliant e-invoices with the required QR code and integrate them with ZATCA's platform, or configure an ERP that supports it." }, { question: "Do you build fully Arabic interfaces?", answer: "Yes. We design right-to-left layouts, use proper Arabic fonts and numbers, and test every screen in Arabic and English." }, {"question": "Do you work with companies across Saudi Arabia?", "answer": "Yes. We work with clients in Riyadh, Jeddah, Dammam and Al Khobar remotely, with daily overlap with Saudi working hours and pricing in SAR or USD."}, {"question": "Can you build internal tools for our Riyadh team?", "answer": "Yes. We build approval workflows, procurement and HR request systems, field reporting apps and management dashboards in Arabic and English, usually in four to eight weeks."}, {"question": "Can your software support ZATCA e-invoicing?", "answer": "We build invoicing features that connect to your ZATCA-compliant accounting or ERP system or an approved e-invoicing provider, so invoices meet FATOORA requirements."}, {"question": "Do you build custom backend systems and APIs in Riyadh?", "answer": "Yes. We build documented APIs in Node.js or Python with PostgreSQL that connect your website, apps, ERP, payment gateways and delivery partners, with monitoring and hosting in a Saudi or nearby cloud region if required."}, {"question": "How do I choose a software development company in Saudi Arabia?", "answer": "Compare live Arabic projects, a written fixed price per milestone, the actual team, how ZATCA e-invoicing and data hosting are handled, and who owns the code and accounts. Use the same feature list for every proposal."}],
  },
  "software-development-company-toronto": {
    guideExtra: [{"heading": "What custom software costs for a Toronto company", "content": "We quote a fixed price in CAD per milestone after a free scoping call. As a guide, a custom web application or internal tool costs roughly CAD 1,400 to 2,800, a mobile app roughly CAD 1,000 to 3,500, and a larger platform with several roles and integrations is quoted after a one to two week discovery. Toronto software agencies and senior contractors commonly bill CAD 120 to 200 an hour, so local quotes for the same scope are usually several times higher. Our engineers are in Pakistan and work with you remotely."}, {"heading": "How the time zones work", "content": "Pakistan is 9 to 10 hours ahead of Toronto depending on daylight saving. Our engineers work into their evening to cover your morning, which gives 2 to 3 hours of live overlap each weekday for stand-ups, reviews and demos, and the build continues while Toronto sleeps."}, {"heading": "Contracts, IP and data for Canadian companies", "content": "We sign an NDA before detailed scoping, assign all IP to your Canadian company in the contract, and work in your own GitHub and cloud accounts from day one. If your data needs to stay in Canada, we deploy to Canadian cloud regions such as AWS Canada (Central) or Azure Canada."}, {"heading": "Software for companies across the GTA", "content": "We work with startups and growing companies in downtown Toronto and the wider GTA, including Mississauga, Markham, Vaughan, Oakville and Waterloo Region. Typical projects are SaaS MVPs, internal tools that replace spreadsheets, customer portals and integrations between CRMs, accounting tools and custom databases."}],
    metaDescription: "Custom software development for Toronto and GTA companies: web apps, SaaS, internal tools and integrations. Fixed CAD price per milestone, own the code.",
    guideTitle: "Outsourcing Software Development from Toronto",
    caseStudyIds: ["qualified-leads-x", "employee-security-crm", "rankmora", "entiix", "installmentguard", "ai-calling-agent"],
    highlights: { tag: "Toronto Software", title: "Software for Toronto Startups and Growing Companies", cards: [
            {
                  icon: "💼",
                  title: "B2B SaaS",
                  text: "Products for sales, operations and finance teams."
            },
            {
                  icon: "🏦",
                  title: "Fintech Tools",
                  text: "Dashboards, payments and reporting for financial services."
            },
            {
                  icon: "🏥",
                  title: "Health Services",
                  text: "Booking and patient tools built with privacy in mind."
            },
            {
                  icon: "🏗️",
                  title: "Trades & Field Services",
                  text: "Scheduling, quotes and invoicing for service businesses."
            }
      ] },
    servicesTitle: "Software We Build for Toronto Companies",
    services: [
          {
                icon: "☁️",
                title: "SaaS Products",
                text: "Multi-tenant SaaS with subscriptions, roles and analytics, like our Rankmora platform.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "📇",
                title: "CRM & Sales Tools",
                text: "Lead management, pipelines and sales intelligence tools, building on our Qualified Leads X work."
          },
          {
                icon: "💳",
                title: "Payments & Billing",
                text: "Recurring billing, installment plans and payment reconciliation."
          },
          {
                icon: "🤖",
                title: "AI Call & Chat Agents",
                text: "Agents that answer, qualify and book customers around the clock.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "🚀",
                title: "Startup MVPs",
                text: "A first production release in about 30 days for Toronto founders.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers overlapping the Eastern Time morning, billed monthly in CAD.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in CAD, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in CAD", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in CAD", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in CAD", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [ {"question": "Are you a Toronto-based software company?", "answer": "No. We are a remote software development company based in Pakistan, working with Toronto and GTA companies online with morning overlap in Eastern Time, fixed CAD prices and full code ownership."}, {"question": "Can our data be hosted in Canada?", "answer": "Yes. We can deploy your application and database to Canadian cloud regions, such as AWS Canada (Central) or Azure Canada, when your customers or contracts require it."},{ question: "Do you handle personal data in line with Canadian privacy law?", answer: "We build with privacy by design: encrypted data, access controls, audit logs and hosting in Canadian cloud regions when needed, so you can meet your obligations under PIPEDA." }, { question: "What time overlap do you have with Toronto?", answer: "Our team covers the Eastern Time morning for live calls and stand-ups, with written updates waiting when your day starts." }],
  },
  "software-development-company-sydney": {
    guideExtra: [{"heading": "Examples of bespoke software for Sydney businesses", "content": "Bespoke software is built around how your business already works. Typical examples for Sydney SMEs are a job management system for trades that handles quotes, scheduling, photos and invoices; a booking and intake portal for a clinic; a training platform with courses and certificates; and a customer portal that replaces emails and spreadsheets. We have built similar systems for contractors, roofing companies and education businesses in the US and Ireland, and adapt them to Australian GST, payments and privacy rules."}, {"heading": "Bespoke software or an off-the-shelf tool?", "content": "If an existing tool covers most of what you need, start with it. Bespoke software makes sense when you are paying for several tools that do not talk to each other, when staff copy data between systems every day, or when the way you work is part of what makes you better than competitors. We will tell you honestly if a subscription tool is the better choice."}, {"heading": "What bespoke software costs for a Sydney business", "content": "We quote a fixed price per milestone in AUD before any work starts. As a guide, a custom web application such as a job management, booking or quoting system usually costs roughly AUD 1,500 to 3,000, a mobile app roughly AUD 1,100 to 3,900, and a larger platform with several user roles and integrations is quoted after a short paid discovery. Sydney software developers commonly charge AUD 150 to 250 an hour, so the same scope often costs several times more locally. Our engineers are in Pakistan and work with you remotely, which is where the saving comes from."}, {"heading": "Working hours between Sydney and our team", "content": "Sydney is five to six hours ahead of Pakistan depending on daylight saving. Our working day overlaps with your Sydney afternoon, so calls, demos and reviews happen in your business hours, and progress you approve in the afternoon is built the same day. Every project has a shared board, a weekly demo and a preview link you can test on your own phone."}],
    metaTitle: "Custom & Bespoke Software Development in Sydney",
    metaDescription: "Bespoke and custom software development for Sydney businesses: job management, booking and portal systems. Fixed AUD price per milestone, own the code.",
    h1Before: "Custom Software Development Company in",
    guideTitle: "Bespoke Software for Sydney Businesses: Cost and Process",
    guide: [{"heading": "What bespoke software means for an SME", "content": "Bespoke or custom software is built around how your business already works rather than forcing your team into a generic tool. For Sydney businesses that usually means a quoting and job system for trades, a booking and client portal for clinics and professional services, a stock and order system for wholesalers, or a SaaS product a founder wants to take to market."}, {"heading": "Costs compared with a local agency", "content": "Sydney agencies charge local senior developer rates. An offshore team with a clear process costs considerably less for the same scope. We quote in AUD or USD as a fixed price per milestone after a free scoping call, so you know the total before work starts."}, {"heading": "Hosting and privacy in Australia", "content": "For apps that hold personal or health information we collect only what is needed, encrypt data, log access and can host in an Australian cloud region such as AWS Sydney or Azure Australia East in your own account."}, {"heading": "Connecting your existing tools", "content": "Most Sydney SMEs already use Xero or MYOB, a CRM and an online store. We connect new software to them through their APIs so invoices, customers and orders are entered once and stay in sync."}, {"heading": "How a project starts", "content": "A free call, then a short paid discovery of one to two weeks that produces user flows, clickable designs, a technical plan and a fixed quote. You keep the output whoever builds the product, which makes it a low-risk first step."}],
    caseStudyIds: ["quickdoctor-ie", "contractor-leads", "roofing-systems", "saviored", "zingo-assist", "entiix"],
    highlights: { tag: "Sydney Software", title: "What Sydney Businesses Ask Us to Build", cards: [
            {
                  icon: "🔧",
                  title: "Trades",
                  text: "Lead capture, quoting and job management."
            },
            {
                  icon: "🏥",
                  title: "Healthcare",
                  text: "Bookings, reminders and secure patient communication."
            },
            {
                  icon: "🎓",
                  title: "Training",
                  text: "Online courses and certification tracking."
            },
            {
                  icon: "🛒",
                  title: "Retail",
                  text: "Online stores and stock systems."
            }
      ] },
    servicesTitle: "Software We Build for Sydney Companies",
    services: [
          {
                icon: "🛠️",
                title: "Trades & Field Service Software",
                text: "Quotes, scheduling, job photos and invoicing for tradies and service companies.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "🩺",
                title: "Telehealth & Booking",
                text: "Consultation booking and patient tools, drawing on our QuickDoctor platform."
          },
          {
                icon: "🎓",
                title: "Education Platforms",
                text: "Course, student and training platforms, like Saviored."
          },
          {
                icon: "📞",
                title: "AI Receptionists",
                text: "Voice agents that answer calls and book jobs after hours.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "📱",
                title: "Mobile Apps",
                text: "iOS and Android apps for customers and field staff.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers overlapping the Sydney afternoon, billed monthly in AUD.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in AUD, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in AUD", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in AUD", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in AUD", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [ {"question": "Are you a Sydney-based software company?", "answer": "No. We are a remote software development company based in Pakistan, working with Sydney and Australian businesses online during your afternoon, with fixed AUD prices and full code ownership."},{ question: "How do you work across the time difference with Sydney?", answer: "Pakistan is 5 to 6 hours behind Sydney, so our morning overlaps your afternoon for live calls, and you start each day with completed work and a written update." }, { question: "Can you build software that respects Australian privacy rules?", answer: "Yes. We design with privacy in mind, keep personal data encrypted and access-controlled, and can host in Australian cloud regions to support your obligations under the Privacy Act." }, {"question": "Are you based in Sydney?", "answer": "No. We are an offshore custom software development company based in Pakistan, working with Sydney clients remotely with daily overlap in the Sydney afternoon and fixed AUD or USD pricing."}, {"question": "How long does bespoke software take to build?", "answer": "An internal tool or MVP usually takes four to eight weeks after discovery; larger platforms take two to four months and are released in stages."}, {"question": "What is bespoke software development?", "answer": "It is software designed and built for one business's own processes, rather than a general product sold to many companies. You own the code and can change it as the business grows."}],
  },
  "software-development-company-new-york": {
    caseStudyIds: ["rebecca-minkoff", "seven-figure-studio", "thestarmint", "scale-with-ads", "million-dollar-media", "saviored"],
    highlights: { tag: "New York Software", title: "Software for New York Brands, Agencies and Startups", cards: [
            {
                  icon: "👗",
                  title: "Fashion & Consumer",
                  text: "Commerce, product drops and customer accounts."
            },
            {
                  icon: "📣",
                  title: "Agencies & Media",
                  text: "Client reporting, funnels and content tools."
            },
            {
                  icon: "🏦",
                  title: "Finance & Digital Assets",
                  text: "Dashboards, payments and investor portals."
            },
            {
                  icon: "🎓",
                  title: "Education",
                  text: "Learning platforms and student portals."
            }
      ] },
    servicesTitle: "Software We Build for New York Companies",
    services: [
          {
                icon: "🚀",
                title: "Startup MVPs & SaaS",
                text: "Production-ready MVPs and SaaS platforms for New York founders, launched in weeks.",
                href: "/mvp-development-company/",
                linkLabel: "MVP Development"
          },
          {
                icon: "🛍️",
                title: "Commerce Platforms",
                text: "Custom and headless commerce for fashion and consumer brands, drawing on our Rebecca Minkoff work.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "📈",
                title: "Agency & Marketing Tools",
                text: "Dashboards, funnels and client portals for agencies, like Seven Figure Studio and Scale With Ads."
          },
          {
                icon: "💎",
                title: "Web3 & Digital Assets",
                text: "Dashboards and platforms for digital asset projects, as with The Starmint."
          },
          {
                icon: "🤖",
                title: "AI Automation",
                text: "Agents and workflows that cut manual work in sales, support and operations.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers overlapping the Eastern Time morning, billed monthly in USD.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in USD, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in USD", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in USD", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in USD", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [{ question: "Do you sign US contracts and NDAs?", answer: "Yes. We sign an NDA before scoping and work under a US-law services agreement that assigns all code and intellectual property to your company." }, { question: "What overlap do you have with New York hours?", answer: "Our engineers cover the Eastern Time morning for stand-ups and live calls, and post written updates in Slack before your day starts." }],
  },
  "software-development-company-london": {
    metaTitle: "Software Development Company London: Bespoke UK & GBP",
    metaDescription:
      "Bespoke software, SaaS & mobile apps for London and UK startups. 4–5 hr UK overlap, fixed GBP pricing, UK GDPR compliance & 100% source code ownership.",
    caseStudyIds: ["doughi", "spicify-app", "mdt-control", "odoo-service", "rankmora", "quickdoctor-ie"],
    highlights: { tag: "London Software", title: "What London Businesses Ask Us to Build", cards: [
            {
                  icon: "🚀",
                  title: "Startups",
                  text: "MVPs and second versions for funded teams."
            },
            {
                  icon: "🛒",
                  title: "Retail & Food",
                  text: "Online ordering, stores and loyalty."
            },
            {
                  icon: "🏭",
                  title: "Industry",
                  text: "Monitoring, ERP and operations software."
            },
            {
                  icon: "🩺",
                  title: "Health",
                  text: "Booking and consultation platforms."
            }
      ] },
    servicesTitle: "Software We Build for London Companies",
    services: [
          {
                icon: "☁️",
                title: "SaaS & Platforms",
                text: "Subscription products with roles, billing and analytics for London startups.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "🛍️",
                title: "E-commerce",
                text: "Stores and ordering systems for UK brands, like our work for Doughi.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🧾",
                title: "Odoo ERP",
                text: "Odoo setups and custom modules for inventory, sales and accounting, as with Odoo Service."
          },
          {
                icon: "🏭",
                title: "IoT & Industrial Dashboards",
                text: "Monitoring and control dashboards, drawing on our MDT Control SCADA project."
          },
          {
                icon: "📱",
                title: "Mobile Apps",
                text: "Social and consumer apps for iOS and Android, like Spicify.",
                href: "/services/mobile-app-development/",
                linkLabel: "Mobile Apps"
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers overlapping the UK working day, billed monthly in GBP.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in GBP, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in GBP", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in GBP", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in GBP", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [{ question: "Can you take over a project from another agency?", answer: "Yes. We review the existing code and infrastructure, fix urgent issues, write down how everything works and then continue development, recommending a rebuild only if the code cannot reasonably be maintained." }, { question: "Do you build software that complies with UK GDPR?", answer: "We build with data protection by design: minimal data collection, encryption, access controls, audit logs and UK or EU hosting where required, and we sign a data processing agreement." }, { question: "What overlap do you have with UK hours?", answer: "Pakistan is 4 to 5 hours ahead of the UK, so our afternoon overlaps your whole morning for calls, and most of the build work is done before your day starts." }],
  },
  "software-house-pakistan": {
    guideExtra: [{"heading": "What a software house in Pakistan builds", "content": "Pakistani software houses build websites, mobile apps, business software such as ERP, POS, school and clinic systems, e-commerce stores, and increasingly AI tools and automation. Many also work for clients abroad. DEVSYNX does all of these from Rawalpindi, for businesses across Pakistan and in the Gulf, US and UK."}, {"heading": "Comparing software houses in Pakistan", "content": "Rankings and \"top 10\" lists rarely tell you who is right for your project. Compare a short list on live work similar to yours, the people who will actually build it, a written fixed price, ownership of code and accounts, and what support costs after launch. A small paid first phase is the safest way to test a new partner."}, {"heading": "Prices across Pakistan", "content": "Our prices are the same whichever city you are in: business websites from PKR 35,000, online stores from PKR 60,000, web applications from PKR 150,000, mobile apps from PKR 200,000 and ERP systems from PKR 250,000, each with a written fixed quote after a free call."}],
    guideTitle: "Choosing a Software House in Pakistan: A Practical Guide",
    guide: [
      { heading: "Look at live work, not promises", content: "Ask for websites you can open, apps you can download and two clients you can speak to. A software house that cannot show working products in your type of project is a risk, whatever its price." },
      { heading: "Fixed price or monthly team", content: "A fixed price suits a clearly defined website, app or system. A monthly team suits a product that will keep changing. Many clients start with a fixed-price first version, then move to a monthly team once the product is live." },
      { heading: "Local payments and integrations", content: "Pakistani projects usually need JazzCash, Easypaisa, card payments, cash on delivery, courier booking and FBR-ready invoicing. Confirm early that the software house has done these integrations before." },
      { heading: "Ownership and handover", content: "The domain, hosting, app store accounts and source code should be in your company's name from the start. Ask for documentation and a handover plan so you are never locked in." },
      { heading: "Support after launch", content: "Software needs updates, security fixes and new features after launch. Agree a monthly support plan, or at least response times for urgent issues, before the project ends." },
    ],
    metaTitle: "Software House in Pakistan from PKR 35,000",
    metaDescription: "Software house in Pakistan: websites from PKR 35,000, mobile apps from PKR 200,000, ERP and AI automation. Fixed prices, 70+ case studies, quote in 48 hours.",
    faqs: [
      { question: "How do you work with clients in other Pakistani cities?", answer: "Most projects run remotely: a kickoff call, a written fixed-price proposal, weekly demo calls and a WhatsApp group with the team. For larger projects we travel for the kickoff and key milestones, and you can always visit our office in Rawalpindi." }, {"question": "Which cities in Pakistan do you serve?", "answer": "We are based in Rawalpindi and work with businesses across Pakistan, including Islamabad, Lahore, Karachi, Faisalabad, Multan, Peshawar and Sialkot, in person in the Twin Cities and remotely elsewhere."}, {"question": "Is DEVSYNX a registered company?", "answer": "Yes. DEVSYNX Private Limited is a registered company with its office on Old Airport Road, Chaklala Cantt., Rawalpindi."}],
  },
  "web-design-company-dubai": {
    metaTitle: "Web Design & Development Company in Dubai",
    h1Before: "Web Design & Development Company in",
    extraKeywords: ["web development company in dubai", "website development company dubai"],
    faqs: [
      { question: "Can you build a website in Arabic and English?", answer: "Yes. We build bilingual websites with separate Arabic and English pages, right-to-left layouts and proper Arabic fonts, so each language can rank on Google for its own searches." },
      { question: "Are you a web development company in Dubai or only a design agency?", answer: "Both. Our developers build the website, online store or web application itself in Next.js, WordPress, Shopify or custom code, including portals, booking systems and integrations with your CRM or ERP, not only the design." },
      { question: "Can my Dubai website take bookings or payments?", answer: "Yes. We connect booking calendars, WhatsApp enquiries and online payments through gateways that work in the UAE, so customers can book or pay without leaving your site." },
    ],
  },
  "hire-dedicated-developers": {
    guideTitle: "Hiring Dedicated Developers From Pakistan: How It Works",
    guide: [
      { heading: "Dedicated developers vs project outsourcing", content: "With project outsourcing you buy a finished result at a fixed price. With a dedicated developer you get an engineer's full working time on your roadmap and decide the priorities each week. Dedicated developers suit ongoing products; fixed projects suit clearly scoped builds." },
      { heading: "How hiring works", content: "You share the role and skills you need, we send profiles within a few days, you interview the candidates, and the chosen developer can usually start within five business days. They join your Slack, stand-ups, task board and repositories like any team member." },
      { heading: "Time zones and availability", content: "Pakistan is 4 to 5 hours ahead of the UK, 1 hour ahead of the UAE and 9 to 13 hours ahead of North America. Developers keep several hours of overlap with your working day for calls and reviews and post written updates daily." },
      { heading: "Contract model", content: "Engagements are monthly with a one-month minimum for individual developers, invoiced in USD, GBP or AED. The contract assigns all code and intellectual property to your company, includes an NDA, and lets you replace a developer at no cost or end with one month's notice." },
      { heading: "Cost compared with local hiring", content: "There are no recruitment fees, benefits, equipment or office costs, and the monthly rate is typically a fraction of a comparable local salary in the US, UK or Gulf. Rates depend on seniority and skills and are confirmed in writing before the developer starts." },
    ],
    metaTitle: "Hire App Developers & Dedicated Developers",
    h1Before: "Hire App Developers and",
    extraKeywords: ["hire app developers", "hire mobile app developers", "hire app developer", "hire ios developers", "hire android developers"],
    highlights: {
      tag: "Hire App Developers",
      title: "Mobile App Developers You Can Hire Monthly",
      cards: [
        { icon: "📱", title: "Flutter Developers", text: "One engineer for iOS and Android from a single codebase, our most requested hire." },
        { icon: "⚛️", title: "React Native Developers", text: "For teams already working in React who want to share code with their web app." },
        { icon: "🍎", title: "iOS & Android Native", text: "Swift and Kotlin engineers for apps that need deep native features." },
        { icon: "🧪", title: "QA for Mobile Apps", text: "Testers who check builds on real devices before every App Store and Play Store release." },
      ],
    },
    faqs: [
      { question: "Can I hire an app developer for a single project instead of monthly?", answer: "Yes. If you have a defined app to build, we usually quote a fixed project price instead. Monthly hiring suits ongoing development where your priorities change week to week." },
      { question: "How do I check an app developer's skills before hiring?", answer: "You review apps they have shipped, interview them and can start with a paid trial week. If the fit is not right, we replace the developer at no extra cost." },
      { question: "Will the app developer publish to the App Store and Google Play?", answer: "Yes. Our app developers handle builds, TestFlight and Play Console testing and store submission under your own developer accounts." },
    ],
  },
  "app-development-company-pakistan": {
    caseStudyIds: ["spicify-app", "installmentguard", "egg-produce", "devsynx-attendance-hr", "employee-security-crm", "purrchase-ai"],
    guideExtra: [{"heading": "Payments, delivery and SMS in Pakistani apps", "content": "Apps for Pakistani users need local payment options, not only cards. We integrate JazzCash, Easypaisa, bank cards and cash on delivery, connect courier booking for delivery apps, and send order and OTP messages by SMS or WhatsApp. Apps are tested on the low and mid-range Android phones most customers use, with small download sizes and screens that still work on a weak mobile connection."}, {"heading": "Hiring app developers in Pakistan: what to check", "content": "Ask to install two or three apps the team has published on Google Play or the App Store and try them yourself. Confirm that the app will be published under your own developer accounts, that you receive the full source code, and that the price is fixed for each milestone. Check how the team handles testing on real phones, updates for new Android and iOS versions, and bug fixes after launch."}, {"heading": "Native or cross-platform?", "content": "For most Pakistani businesses, one cross-platform app built in Flutter or React Native is the right choice: it runs on Android and iPhone from one codebase, costs less and is quicker to update. Native apps in Kotlin or Swift make sense for apps that rely heavily on device hardware, complex animations or maximum performance, such as some games or camera-based apps."}, {"heading": "Apps we commonly build in Pakistan", "content": "Food and grocery ordering with rider tracking, booking apps for clinics, salons and service providers, school apps for parents and teachers, sales and field-staff apps that work offline, loyalty apps for retailers, and customer apps for real estate and housing societies. Each comes with an admin panel so your team can manage orders, users and content."}, {"heading": "App development company or freelancer?", "content": "A freelance developer can build a small app at low cost, but one person rarely covers design, the mobile app, the backend, the admin panel and store publishing. When that person becomes busy, updates stop. A company gives you a designer, app and backend developers and a project lead, a written fixed price and support after launch. With DEVSYNX, a simple app or MVP costs PKR 200,000 to 350,000, which is often close to what experienced freelancers charge for the same scope."}, {"heading": "Apps for Pakistani startups", "content": "For startups we usually build a focused first version in six to eight weeks: one core workflow, sign-up, payments if needed, an admin panel and analytics. That is enough to test with real users and show investors something that works. Once users arrive, we add features in short releases based on what they actually use."}, {"heading": "Security and ownership", "content": "Your app is published under your own Google Play and Apple developer accounts, and the source code, backend and database are in your name. We store passwords securely, use HTTPS everywhere, limit admin access by role and keep backups, so customer data stays safe and you are never locked in to one developer."}, {"heading": "Apps we have shipped", "content": "Spicify is a social cooking app for iPhone and Android with a hands-free kitchen mode, so users can follow a recipe without touching the screen. InstallmentGuard is a device management system that lets shops selling phones on instalments lock and unlock a phone remotely when a payment is missed. Our own HR app handles attendance with face recognition, leave requests and payroll for teams in more than one office. Each of these is on the case studies on this page."}, {"heading": "Publishing your app on Google Play and the App Store", "content": "You need a Google Play developer account (a one-time fee of 25 US dollars) and an Apple Developer account (99 US dollars a year), both in your or your company's name so you own the app. New personal Google Play accounts must run a closed test with at least 12 testers for 14 days before the app can go public, so we plan that into the timeline. Apple reviews every app before release, which usually takes one to three days. We prepare the store listings, screenshots and privacy details for both stores."}, {"heading": "Apps for businesses that sell on instalments", "content": "Instalment selling is common in Pakistan for phones, motorcycles, appliances and furniture. We build apps and back-office systems that record each customer, the payment plan and the guarantor, send reminders by SMS or WhatsApp before each due date, take payments through JazzCash, Easypaisa or bank transfer, and show overdue accounts on one screen. For phone sellers, the app can lock the device when a payment is missed."}],
    extraKeywords: ["mobile app development company in pakistan", "mobile app development services in pakistan", "app development agency pakistan", "mobile app developers in pakistan"],
    guideTitle: "Building a Mobile App in Pakistan: A Practical Guide",
    guide: [
      { heading: "Start with one core feature", content: "The first version should do one job well: ordering, booking, tracking or learning. Launching a focused app in six to ten weeks costs far less than a feature-packed app and shows you what users actually want before you spend more." },
      { heading: "Android first, but do not ignore iPhone", content: "Most users in Pakistan are on Android, often on mid-range phones with limited storage and patchy mobile data. We build in Flutter so the app runs smoothly on these phones, while the same code also gives you an iPhone app for customers abroad and premium segments." },
      { heading: "Local payments and delivery", content: "Pakistani users expect JazzCash, Easypaisa, cards and cash on delivery, plus order updates on WhatsApp or SMS. We integrate these from the start, along with courier booking and tracking where your business needs it." },
      { heading: "Urdu and English", content: "An app in Urdu and English reaches far more customers, especially outside the big cities. We support right-to-left Urdu screens, clear icons and simple flows for first-time smartphone users." },
      { heading: "What it costs and how long it takes", content: "Mobile apps with us range from PKR 200,000 to 700,000 depending on features. A first version usually takes six to twelve weeks, including the backend, admin panel and publishing on Google Play and the App Store." },
    ],
    faqs: [ {"question": "Do you build apps with JazzCash and Easypaisa payments?", "answer": "Yes. We integrate JazzCash, Easypaisa, card payments and cash on delivery, with order updates sent by SMS or WhatsApp."}, 
      { question: "Can my app accept JazzCash, Easypaisa and card payments?", answer: "Yes. We integrate JazzCash, Easypaisa and card payments through local payment gateways, plus cash on delivery where it suits your business, and send payment confirmations by SMS or WhatsApp." },
      { question: "What happens after the app launches?", answer: "We offer a monthly support plan for fixes, updates for new Android and iOS versions and small improvements, so the app keeps working as phones and stores change." }, {"question": "Should I hire a freelancer or an app development company in Pakistan?", "answer": "A freelancer suits a very small app. A company covers design, app, backend, admin panel, publishing and support with a fixed price. A simple app or MVP with us costs PKR 200,000 to 350,000."}, {"question": "Who owns the app and its code?", "answer": "You do. The app is published under your Google Play and Apple accounts, and the source code, backend and database are in your name."}, {"question": "How long does it take to publish an app on Google Play from Pakistan?", "answer": "If you use a new personal developer account, Google requires a closed test with at least 12 testers for 14 days first, so allow about three weeks. A company (organisation) account does not have this requirement but needs a D-U-N-S number. Apple's App Store review usually takes one to three days."}, {"question": "Can you build an app for an instalment business?", "answer": "Yes. We build apps that track customers, payment plans and guarantors, send payment reminders on SMS or WhatsApp, accept JazzCash and Easypaisa, and for phone sellers can lock a device remotely when a payment is missed."}],
  },
  "web-development-company-calgary": {
    faqs: [{"question": "Do you build websites for businesses in Airdrie, Cochrane and Okotoks?", "answer": "Yes. We build websites for businesses across the Calgary region, with service-area pages for the communities you cover, a fixed CAD price and early-morning Mountain Time calls."}, {"question": "Are you based in Calgary?", "answer": "No. We are a remote web development company based in Pakistan, working with Calgary and Alberta businesses online."}],
    guideExtra: [{"heading": "What web development costs for a Calgary business", "content": "We quote a fixed price in CAD before work starts. As a guide, a business website costs roughly CAD 300 to 650, an online store roughly CAD 700 to 950 and a custom web application, such as a booking system, client portal or quoting tool, roughly CAD 1,400 to 2,800. Calgary web development agencies commonly charge CAD 100 to 175 an hour, so local quotes for the same scope are usually much higher. Our developers are in Pakistan and work with you remotely, and you own the code, domain and hosting from day one."}, {"heading": "Websites for Calgary trades, energy services and retailers", "content": "Most Calgary businesses we talk to fall into three groups. Trades and home services (roofing, HVAC, plumbing, renovation) need pages for each service and each area they cover, from the NW and SE communities to Airdrie, Cochrane, Okotoks and Chestermere, plus quote forms that reach the phone fast. Energy and industrial service companies need credible capability pages, safety and certification information and forms for RFQs. Retailers need a store with Canadian shipping rates, GST on checkout and stock that stays in sync with the shop."}, {"heading": "Working hours between Calgary and our team", "content": "Pakistan is 11 to 12 hours ahead of Calgary depending on daylight saving. We hold calls in your early morning, then build while Calgary sleeps, so feedback you give at 8 a.m. is usually in the next morning's preview link."}],
    metaDescription: "Web development for Calgary and Alberta: fast websites, online stores and web apps for trades, energy services and retail. Fixed CAD price, own the code.",
    metaTitle: "Web Development Company in Calgary",
    h1Before: "Web Development Company in",
  },
  /* ---------------- Rawalpindi service pages (run 19) ---------------- */
  "seo-services-rawalpindi": {
    guideExtra: [{"heading": "An SEO company in Rawalpindi you can visit", "content": "Most SEO providers that rank for Rawalpindi searches are freelancers or teams in other cities. DEVSYNX has its own office on Old Airport Road in Chaklala Cantt, so Rawalpindi and Islamabad clients can sit with the SEO specialist and the developers working on their website, review the monthly report in person, and bring their staff for a short session on asking customers for Google reviews. Day-to-day updates still run on WhatsApp, but you always know where your SEO team is and who is doing the work."}, {"heading": "Local SEO for Saddar, Bahria Town, DHA and the rest of Rawalpindi", "content": "Customers in Rawalpindi search by area: a clinic in Satellite Town, a tutor in Bahria Town, a car workshop near Saddar. We set up your Google Business Profile with the right categories and service area, create pages for the areas you really serve, and check your map ranking from several points across the city, not only next to your shop. Because we are local, we know how Rawalpindi customers phrase their searches, in English and Roman Urdu, and we write your pages the same way."}, {"heading": "What SEO costs in Rawalpindi", "content": "Local SEO for one location starts at PKR 25,000 a month, broader business SEO at PKR 45,000 and e-commerce or national SEO at PKR 75,000. Every plan starts with a free audit, and there is no long lock-in contract."}, {"heading": "How long SEO takes in Rawalpindi", "content": "Google Business Profile improvements and technical fixes often show results within weeks. Ranking pages for competitive Rawalpindi and Islamabad searches usually takes three to six months, and we report progress every month so you can see what is moving."}, {"heading": "SEO for Saddar, Satellite Town, Bahria Town and DHA", "content": "Google Maps results change with the searcher's location, so a clinic in Satellite Town and a property dealer in Bahria Town need different work. We make sure your Google Business Profile shows the right address, categories and service area, build pages for the parts of Rawalpindi you really serve, and ask customers to mention the area in their reviews. That is how businesses appear when people search for a service near Saddar, Committee Chowk or Chaklala."}, {"heading": "Choosing an SEO company in Rawalpindi", "content": "Visit the team, ask for real Search Console results and a written plan for the first three months, and confirm that your Google Business Profile, Search Console and website stay in your name. Our team works on Old Airport Road, Chaklala Cantt, so Rawalpindi clients can review results with us in person."}, {"heading": "What we check in the first week", "content": "Before we change anything, we check how your business appears today: whether your Google Business Profile is verified and in the right category, whether your address and phone number match everywhere, how fast your website loads on a phone, which pages Google has indexed, which searches already bring you impressions in Search Console, and which Rawalpindi competitors rank above you and why. You get this as a short written report with the ten fixes that will make the biggest difference, in order."}, {"heading": "Suspended or missing Google Business Profiles", "content": "Many Rawalpindi businesses lose their Google Maps listing because of a changed address, a keyword-stuffed name or a duplicate profile. We find the cause, correct the details that broke Google's rules, and help you submit a reinstatement request with proof such as a utility bill, shop signboard photos and your business registration. We also report duplicate listings and fake reviews through Google's own processes; our Google review dispute case study shows the tool we built to match fake reviews to the exact Google policy they break."}],
    metaTitle: "SEO Services in Rawalpindi | Office in Chaklala",
    metaDescription: "SEO company with its own office on Old Airport Road, Rawalpindi: Google Maps ranking, technical SEO and content by in-house SEO experts and developers. Free SEO audit, from PKR 25,000/month.",
    h1Before: "SEO Company & SEO Services in",
    caseStudyIds: ["fix-it-bilal", "acutepharmacy", "progenius-students-seo", "ustaad-ae", "google-review-removal", "rbo-accounting"],
    keepFaqs: [0, 2],
    servicesTitle: "SEO Services for Rawalpindi Businesses",
    services: [
      { icon: "📍", title: "Google Maps for Rawalpindi Areas", text: "Google Business Profile, reviews and photos so you show up in the map for Saddar, Satellite Town, Bahria Town and DHA searches." },
      { icon: "🏥", title: "Clinics & Healthcare SEO", text: "Doctor, treatment and appointment pages for clinics, labs and pharmacies serving the twin cities." },
      { icon: "🏘️", title: "Housing Society & Property SEO", text: "Project, plot and area pages for developers and dealers around Bahria Town, DHA and Adiala Road." },
      { icon: "🎓", title: "Schools, Academies & Colleges", text: "Admission and course pages that rank when Rawalpindi parents and students search." },
      { icon: "🛍️", title: "Retail & Wholesale SEO", text: "Product and category pages for shops and wholesalers who now sell online across Pakistan.", href: "/services/ecommerce-solutions/", linkLabel: "E-commerce" },
      { icon: "🛠️", title: "Technical SEO by Developers", text: "Speed, indexing and schema problems fixed in your website's code by our own developers.", href: "/services/seo-services/", linkLabel: "SEO Services" },
    ],
    highlights: {
      tag: "Why Rawalpindi Businesses Choose Us",
      title: "A Local SEO Team in Chaklala Cantt",
      cards: [
        { icon: "🤝", title: "Meet Us in Person", text: "Our office is on Old Airport Road, Chaklala Cantt, so you can sit with the team that works on your rankings." },
        { icon: "🗺️", title: "Twin-City Coverage", text: "We rank you for Rawalpindi searches and for customers across the Islamabad border who search for both cities." },
        { icon: "📊", title: "Reports You Can Read", text: "Monthly reports with Search Console clicks, Maps calls and enquiries, explained in plain English or Urdu." },
        { icon: "💬", title: "WhatsApp Updates", text: "Quick answers on WhatsApp instead of waiting for a monthly meeting." },
      ],
    },
    guideTitle: "Local SEO in Rawalpindi: What Actually Moves Rankings",
    guide: [
      { heading: "Your Google Business Profile is your second shop front", content: "For searches like clinics, schools or repair services near me, the map results appear above the websites. A complete profile with the right category, services, opening hours, real photos and a steady flow of reviews is usually the fastest SEO win for a Rawalpindi business." },
      { heading: "Rank in the areas you actually serve", content: "Map results depend on where the searcher is. A business in Saddar may not appear for someone in Bahria Town or Adiala Road. We check visibility across the areas you serve and add area sections or pages where you have real customers there." },
      { heading: "Use the language customers search in", content: "Many Rawalpindi customers search in a mix of English and Roman Urdu. We research the exact words people use for your service and use them naturally in page titles, headings and Google Business Profile posts." },
      { heading: "Directories and local mentions", content: "Consistent name, address and phone number on business directories, maps apps and social profiles helps Google trust your listing. Mentions from local news sites, associations and partners strengthen it further." },
    ],
    faqs: [ {"question": "Can I meet your SEO team in Rawalpindi?", "answer": "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi. Twin-city clients can meet the SEO specialist and developers on their account; please message us on WhatsApp first so the right person is there."},
      { question: "Do you have an office in Rawalpindi?", answer: "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi. You can meet the team in person or work with us fully online on WhatsApp and video calls." },
      { question: "Is SEO for Rawalpindi different from SEO for Islamabad?", answer: "The process is the same, but the keywords and areas differ. Many Rawalpindi customers search with the city name or for their own area, so we target Rawalpindi searches directly while also covering twin-city searches." },
      { question: "How quickly can my business appear on Google Maps in Rawalpindi?", answer: "A newly optimised Google Business Profile often starts getting more views within a few weeks. Ranking in the top three map results for competitive searches usually takes two to four months of reviews, posts and local signals." }, {"question": "How long does SEO take to work in Rawalpindi?", "answer": "Map and technical improvements often show within weeks; steady rankings for competitive searches usually take three to six months."}, {"question": "Can you help my business rank in Bahria Town or Satellite Town?", "answer": "Yes. We set the right address and service area in your Google Business Profile, build pages for the areas you serve and collect reviews that mention them."}, {"question": "Can you fix a suspended Google Business Profile?", "answer": "Often, yes. We find why it was suspended, correct the details that broke Google's rules, and help you file a reinstatement request with proof such as signboard photos, a utility bill and your registration. Google makes the final decision, so we cannot promise a result, but most suspensions caused by wrong details can be fixed."}],
  },
  "digital-marketing-agency-rawalpindi": {
    metaDescription: "Digital marketing agency with its own office on Old Airport Road, Rawalpindi: Meta, Google and TikTok ads, SEO, social media and landing pages. Retainers from PKR 25,000/month.",
    guideExtra: [{"heading": "A digital marketing agency in Rawalpindi you can meet", "content": "DEVSYNX works from its own office on Old Airport Road in Chaklala Cantt, so Rawalpindi and Islamabad businesses can sit down with the people running their ads and social media, plan the month's campaigns together and review results in person. Posts and ads for local brands are easier to plan when we have seen your shop, clinic or showroom in Saddar, Bahria Town or Satellite Town. Day-to-day approvals and reports still run on WhatsApp, so you are not tied to meetings."}, {"heading": "What Rawalpindi businesses spend on digital marketing", "content": "Our retainers start from PKR 25,000 a month for managing one or two channels, such as Meta ads and Instagram posting, and rise with the number of platforms, posts and campaigns. The advertising budget is separate and paid by you directly to Meta, Google or TikTok, so you see every rupee spent in your own ad account. For a new local business, a modest daily budget on Meta and Google with proper WhatsApp and call tracking usually shows within a month which channel brings real enquiries; we then move the budget there."}, {"heading": "What our Rawalpindi marketing plans include", "content": "A typical plan combines Google Ads for people searching for your service, Facebook and Instagram ads to reach new customers in Rawalpindi and Islamabad, a well-maintained Google Business Profile with reviews, and a monthly report showing spend, enquiries and cost per enquiry. Ad budgets are paid directly to Google and Meta from your own accounts."}, {"heading": "Choosing a digital marketing agency in Rawalpindi", "content": "Ask how results are measured, who owns the ad accounts, whether there is a minimum contract and what the agency has achieved for businesses like yours. A good agency talks about enquiries, bookings and sales rather than likes and reach, and lets you see the campaigns yourself."}, {"heading": "Social media management for Rawalpindi businesses", "content": "We plan and publish posts, reels and short videos for Instagram, Facebook and TikTok, reply to comments and messages within working hours, and run small boosts on the posts that perform best. Content is made for your real customers: offers for shops in Saddar and Commercial Market, admission updates for schools, doctor availability for clinics and new listings for property dealers in Bahria Town and DHA."}, {"heading": "SEO and Google Maps alongside ads", "content": "Ads bring customers from the first week; SEO and Google Maps keep bringing them without paying for every click. We set up and manage your Google Business Profile, ask happy customers for reviews and build pages for the areas you serve, so you appear when people in Rawalpindi search for your service. Most clients start with ads and add SEO once enquiries are flowing."}, {"heading": "Marketing across Rawalpindi and Islamabad", "content": "Many Rawalpindi businesses serve customers in both cities. We split campaigns by area so budget goes where you can deliver, for example Saddar, Satellite Town and Bahria Town in Rawalpindi and G-sectors, F-sectors and DHA in Islamabad, and compare the cost per enquiry for each area every month."}, {"heading": "Your first month with us", "content": "In the first week we check your Google Business Profile, website, social pages and any past ad accounts, and agree one main goal, such as WhatsApp enquiries, calls or form leads. In the second week we fix tracking so every lead is counted, and set up the first campaigns with a small test budget. In weeks three and four we keep the ads and posts that bring enquiries, pause the ones that do not, and send you a short report showing leads, cost per lead and what we will change next month."}, {"heading": "Marketing for clinics, schools and property in Rawalpindi", "content": "Clinics do best with Google Maps, Google search ads for each treatment and reviews from real patients. Schools, academies and colleges get most admissions enquiries from Facebook and Instagram during the admission season, so we plan campaigns around those months. Property dealers and housing societies need lead forms that ask the budget and preferred area, and quick follow-up on WhatsApp, because property leads go cold within hours."}],
    metaTitle: "Digital Marketing Agency in Rawalpindi | Chaklala",
    caseStudyIds: ["fix-it-bilal", "scale-with-ads", "zahh-beverages", "mizn-abayas", "funnels-that-print", "whatsapp-business-api"],
    keepFaqs: [0, 2],
    servicesTitle: "Digital Marketing Services in Rawalpindi",
    services: [
      { icon: "💬", title: "Click-to-WhatsApp Ads", text: "Meta and Instagram ads that open a WhatsApp chat, with quick replies so no Rawalpindi enquiry is left waiting." },
      { icon: "🔍", title: "Google Search & Maps Ads", text: "Ads for people searching your service in Rawalpindi right now, with call and direction tracking." },
      { icon: "📍", title: "Google Business Profile Management", text: "Weekly posts, photos, offers and review replies that keep you visible in local map results.", href: "/seo-services-rawalpindi/", linkLabel: "SEO Rawalpindi" },
      { icon: "🎬", title: "Short Video Ads", text: "Reels and TikTok videos in Urdu or English, shot simply and tested every month." },
      { icon: "🖥️", title: "Landing Pages", text: "Fast pages for offers, admissions or property projects, built by our developers.", href: "/web-development-rawalpindi/", linkLabel: "Web Development" },
      { icon: "📈", title: "Tracking & Reporting", text: "Meta Conversions API, GA4 and WhatsApp click tracking, so every lead is traced to its campaign." },
    ],
    highlights: {
      tag: "Who We Help in Rawalpindi",
      title: "Marketing for Rawalpindi's Main Business Types",
      cards: [
        { icon: "🏥", title: "Clinics & Labs", text: "Appointment campaigns and Maps visibility for doctors, dentists, physiotherapists and labs." },
        { icon: "🎓", title: "Schools & Academies", text: "Admission campaigns timed around intake seasons, with lead forms that reach your front desk." },
        { icon: "🏘️", title: "Housing Societies & Dealers", text: "Property campaigns around Bahria Town, DHA and Adiala Road with qualified-lead filtering." },
        { icon: "🛍️", title: "Shops & Wholesalers", text: "Ads that bring walk-ins to Saddar and Raja Bazar shops and online orders nationwide." },
      ],
    },
    guideTitle: "Getting Customers Online in Rawalpindi",
    guide: [
      { heading: "Start where your customers already are", content: "Most Rawalpindi customers use WhatsApp, Facebook and Google Maps every day. Campaigns that open a WhatsApp chat or show your business on Maps usually bring enquiries faster than campaigns aimed at website visits." },
      { heading: "Target areas you can serve", content: "Delivery, travel time and customer budgets vary between Saddar, Satellite Town, Bahria Town, DHA and Wah Cantt. We target the areas where your customers are and can include Islamabad sectors when it makes sense." },
      { heading: "Answer leads within minutes", content: "Leads from ads go cold quickly. We set up quick replies, saved answers for prices and timings, and alerts for your team so every enquiry gets a reply while the customer is still interested." },
      { heading: "Start with a test budget", content: "A sensible first month for a local business is a modest ad budget paid directly to Meta or Google, plus our management fee from PKR 25,000. We keep what brings enquiries, stop what does not and only then increase spend." },
    ],
    faqs: [ {"question": "Can we meet your marketing team in Rawalpindi?", "answer": "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi. Message us on WhatsApp first so the person running your account is there."},
      { question: "Can I meet your marketing team in Rawalpindi?", answer: "Yes. Our office is on Old Airport Road, Chaklala Cantt. You can meet us there or work with us online over WhatsApp and video calls." },
      { question: "Do you run ads for Rawalpindi and Islamabad together?", answer: "Yes. We can target both cities as one market or run separate campaigns for each, depending on where you can deliver or where your customers come from." },
      { question: "Do you work with small shops and clinics?", answer: "Yes. Our starter package from PKR 25,000 a month is built for single-location businesses such as clinics, academies and shops." }, {"question": "How much does digital marketing cost in Rawalpindi?", "answer": "Our management plans start at PKR 25,000, 45,000 or 75,000 a month depending on channels and scope. Ad spend is separate and paid directly to Google or Meta from your own accounts."}, {"question": "Do you manage social media for Rawalpindi businesses?", "answer": "Yes. We plan and publish posts, reels and short videos on Instagram, Facebook and TikTok, reply to messages in working hours and boost the posts that perform best."}, {"question": "Can you do SEO and Google Maps as well as ads?", "answer": "Yes. We manage your Google Business Profile, reviews and area pages so you appear in Rawalpindi searches, alongside your ad campaigns."}, {"question": "Can my ads send enquiries straight to WhatsApp?", "answer": "Yes. Facebook, Instagram and Google ads can open a WhatsApp chat with your business directly, which is how most Rawalpindi customers prefer to ask questions. We set up quick replies and track how many chats each ad brings."}, {"question": "What do I get in the monthly report?", "answer": "A one-page report with the number of leads, calls and WhatsApp chats, the cost per lead, which ads and posts worked best, Google Maps views and calls, and the plan for the next month. We go through it with you on a short call."}],
  },
  "web-development-rawalpindi": {
    metaDescription: "Web development services from our office on Old Airport Road, Rawalpindi: business websites, Shopify stores and web apps with SEO built in. Fixed PKR quotes from PKR 35,000.",
    h1Before: "Web Development Services & Website Company in",
    guideExtra: [{"heading": "Web developers in Rawalpindi you can meet", "content": "Our developers work from our own office on Old Airport Road in Chaklala Cantt. Rawalpindi and Islamabad clients can come in to agree the sitemap and design, see the site running on a test link before launch, and get a short handover on editing pages and checking enquiries. After launch, small changes and fixes are requested on WhatsApp and you can see who on the team is handling them."}, {"heading": "Website, Shopify store or web app: which one you need", "content": "A business website suits clinics, schools, consultants and service companies that want enquiries from Google and WhatsApp. A Shopify or WooCommerce store suits shops in Saddar, Commercial Market or Bahria Town that want to sell online with cash on delivery and courier booking. A custom web app suits businesses that need logins, records and reports, such as a booking system, a school portal or a stock dashboard. We tell you in the first call which of the three fits your budget and goals, and quote for that only."}, {"heading": "What our web development services in Rawalpindi include", "content": "Every website project covers the full job, not just the design: a page plan based on what your customers search for, design for phones first, development, a domain and SSL certificate in your name, hosting setup, contact and enquiry forms, a WhatsApp button, Google Maps and Google Business Profile links, basic SEO (titles, descriptions, schema and a sitemap), Google Analytics and Search Console, speed checks, and a short training session so your staff can update text and photos."}, {"heading": "How much a website costs in Rawalpindi", "content": "A Rawalpindi business website with 5 to 10 pages usually costs PKR 35,000 to 70,000, depending on the number of pages, whether you need an editable content system and features such as booking. Online stores start from about PKR 60,000. Online stores and web applications with logins, dashboards or integrations are quoted after a short call. You can get an instant estimate from our free website cost calculator, and we always confirm the final amount as a written fixed price before work starts."}, {"heading": "Rawalpindi businesses we build for", "content": "Our office is on Old Airport Road in Chaklala Cantt, so clients from Saddar, Bahria Town, DHA, Satellite Town, Westridge, Peshawar Road and Islamabad can visit for a meeting. Typical projects are websites for clinics and labs, schools and academies, property dealers and housing projects, restaurants and caterers, traders and wholesalers, consultants and service companies, and online shops that deliver across Pakistan."}, {"heading": "Our website process, step by step", "content": "1. A free call or office meeting to agree the goal, pages and features. 2. A written scope with a fixed PKR price and timeline. 3. A design of the home page and one inner page for your approval. 4. Development on a live preview link that you can open on your phone at any time. 5. Launch with redirects from any old website, Search Console setup and a final speed and mobile check. Small business websites are usually ready in about two to three weeks, mostly depending on how quickly text and photos are ready."}],
    metaTitle: "Web Development Services in Rawalpindi | Chaklala",
    caseStudyIds: ["fix-it-bilal", "zahh-beverages", "orvex-booths", "nw-canvas", "devsynx-attendance-hr", "ygi-holiday-homes"],
    keepFaqs: [0, 3],
    servicesTitle: "Website Services for Rawalpindi Businesses",
    services: [
      { icon: "🌐", title: "Business Websites", text: "Fast websites with your services, prices, location map and WhatsApp button, from PKR 35,000." },
      { icon: "🛒", title: "Online Stores", text: "Shopify and WooCommerce stores for Rawalpindi shops selling across Pakistan, with COD and courier booking.", href: "/shopify-development-agency/", linkLabel: "Shopify" },
      { icon: "🏥", title: "Clinic & School Websites", text: "Appointment booking, doctor and course pages, admission forms and fee information." },
      { icon: "🏘️", title: "Property & Housing Websites", text: "Project pages, plot availability, payment plans and lead forms for dealers and societies." },
      { icon: "⚙️", title: "Web Apps & Portals", text: "Booking systems, staff portals, attendance and inventory tools with admin panels." },
      { icon: "🔍", title: "SEO-Ready From Launch", text: "Titles, schema and Google Business Profile linking so your site can rank in Rawalpindi.", href: "/seo-services-rawalpindi/", linkLabel: "SEO Rawalpindi" },
    ],
    highlights: {
      tag: "Why a Local Web Team",
      title: "Websites Built by a Team in Chaklala Cantt",
      cards: [
        { icon: "🤝", title: "Meet the Developers", text: "Discuss your website face to face at our Old Airport Road office, or online if you prefer." },
        { icon: "💰", title: "Fixed PKR Prices", text: "A written quote before we start, with no surprise charges for domain, SSL or mobile layout." },
        { icon: "⚡", title: "Fast on Mobile Data", text: "Pages that load quickly on 4G, where most of your customers will see them." },
        { icon: "🔑", title: "You Own Everything", text: "Domain, hosting and code are in your name, with training to update content yourself." },
      ],
    },
    guideTitle: "Planning a Website for Your Rawalpindi Business",
    guide: [
      { heading: "Decide what the website must do", content: "For most local businesses the job is simple: show services and prices, prove you are trustworthy and make it easy to call, WhatsApp or visit. Starting from that goal keeps the website small, fast and affordable." },
      { heading: "Show your location clearly", content: "Customers want to know if you are in Saddar, Bahria Town or near their area. An embedded map, directions, opening hours and a link to your Google Business Profile help both customers and Google." },
      { heading: "Choose WordPress or custom code wisely", content: "WordPress suits businesses that want to edit pages often. A custom Next.js site is faster and more secure, ideal when speed and SEO matter most. We explain the trade-off in your quote." },
      { heading: "Plan for after launch", content: "A website needs updates, backups and security fixes. Our care plan from PKR 25,000 a month covers these, or we train your staff to handle simple changes." },
    ],
    faqs: [ {"question": "Can I meet your web developers in Rawalpindi?", "answer": "Yes. Our office is on Old Airport Road, Chaklala Cantt, Rawalpindi. Message us on WhatsApp first so the developer working on your website is there."},
      { question: "Where is your office in Rawalpindi?", answer: "On Old Airport Road, Chaklala Cantt, Rawalpindi. You are welcome to visit for a meeting, or we can handle everything online." },
      { question: "Can you redesign my old website?", answer: "Yes. We rebuild slow or outdated websites, keep your existing pages and Google rankings with proper redirects, and add WhatsApp and booking features." },
      { question: "Do you build websites for clinics and schools?", answer: "Yes. We build websites with appointment booking, admission forms, fee details and staff profiles for clinics, schools and academies." }, {"question": "How much does website development cost in Rawalpindi?", "answer": "A 5 to 10 page business website usually costs PKR 35,000 to 70,000, an online store PKR 60,000 to 200,000, and web applications are quoted after a short call, always as a written fixed price before work starts."}, {"question": "How long does it take to build a website?", "answer": "A small business website usually takes about two to three weeks. Larger websites, online stores and web applications take longer and the timeline is written into your quote."}],
  },
  "web-development-company-chicago": {
    metaDescription: "Web development for Chicago companies: fast B2B websites, web apps and portals built in Next.js. Fixed USD price, most sites $200–450, own your code.",
    guideExtra: [{"heading": "Chicago web development, from brochure site to web application", "content": "Some Chicago companies need a fast, well-structured website that brings enquiries. Others need a web application: a quoting tool, a customer portal with order history, a scheduling system or an internal dashboard. We build both on modern frameworks such as Next.js and React, with a content system your team can update and an admin panel for the data that runs your business. Every project starts with a written scope and fixed price."}, {"heading": "Websites that rank in Chicago searches", "content": "A website only brings enquiries if people can find it. We build each service and location page with its own content, set up structured data, keep pages fast on mobile, and connect Google Search Console and Analytics so you can see which searches and pages bring leads. If you are moving from an old site, we map every old URL to the new one so existing rankings carry over."}, {"heading": "What web development costs for a Chicago company", "content": "We work to a fixed USD price agreed before work starts. As a guide, a business website costs about $200 to $450, an online store about $500 to $700 and a custom web application, such as a quoting tool, client portal or dashboard, about $1,000 to $2,000. Chicago web development agencies commonly bill $100 to $200 an hour, so local quotes for the same scope are usually several times higher. Our developers are in Pakistan and work with you remotely; you get the same modern stack, weekly previews and full ownership of the code, domain and hosting."}, {"heading": "Web development for companies across Chicagoland", "content": "We work with companies in the Loop, River North and Fulton Market as well as the suburbs: Schaumburg, Naperville, Oak Brook, Evanston and the I-88 and I-90 corridors, where many manufacturers, distributors and professional firms are based. For these B2B companies a website has one job: explain what you make or do, show proof, and make it easy for a buyer to request a quote. We build for that, with fast pages, clear service and product pages, and forms that go straight into your CRM."}],
    metaTitle: "Web Development Company in Chicago",
    h1Before: "Web Development Company in",
    faqs: [ {"question": "Are you a Chicago web development company?", "answer": "No. We are a remote web development company based in Pakistan, working with Chicago and Illinois businesses online with 2 to 3 hours of live overlap each Central Time morning, fixed USD prices and full code ownership."}, {"question": "How long does a website take to build?", "answer": "A business website usually takes three to six weeks and a web application or portal eight weeks or more, depending on the features and integrations. You get the timeline in writing with the fixed price before work starts."}],
  },
  "web-design-company-london": {
    metaTitle: "Web Design & Development Company in London",
    h1Before: "Web Design & Development Company in",
    extraKeywords: ["web development agency london", "web development company london", "web development agency uk", "website development company london"],
    faqs: [
      { question: "Are you a web development agency or only web designers?", answer: "Both. Our developers build the website, online store or web application itself in Next.js, WordPress, Shopify or custom code, including customer portals, booking systems and integrations with tools such as Xero, HubSpot and Stripe." },
      { question: "Do you work with businesses outside London?", answer: "Yes. We build websites for businesses across the UK, including Manchester, Birmingham, Leeds and Bristol, with calls during UK working hours and pricing in GBP." },
    ],
  },
  "web-development-company-canada": {
    metaTitle: "Web Development Company in Canada",
    h1Before: "Web Development Company in",
  },
  "software-development-company-chicago": {
    faqs: [{"question": "Do you work with companies outside Chicago in Illinois?", "answer": "Yes. We work with companies across Illinois and the Midwest, including Naperville, Schaumburg, Oak Brook, Evanston and Milwaukee, all remotely with the same fixed USD pricing and Central Time overlap."}],
    guideExtra: [{"heading": "What custom software costs for a Chicago company", "content": "Our prices are fixed per milestone in USD and agreed before work starts. As a guide, a focused internal tool or custom web application usually costs about $1,000 to $2,000, a mobile app about $700 to $2,500, and a larger platform with several user roles and integrations is quoted after a one to two week discovery. Chicago agencies and in-house senior developers typically bill $120 to $250 an hour, so the same scope often costs many times more locally. The difference is not quality of code but where the team lives: our engineers are in Pakistan and work remotely with you."}, {"heading": "Software development agency in Chicago or an offshore team?", "content": "A Chicago software development agency gives you people in your time zone and the option of in-person workshops, which matters for some projects. An offshore team like ours gives you a lower price, a fixed quote and the same modern stack, with 2 to 3 hours of live overlap each Central Time morning and written updates every day. Companies across Illinois, from the Loop and Fulton Market to Schaumburg, Naperville and Oak Brook, use us when the scope is clear and they want predictable cost. If you need someone on site every week, a local firm is the better choice and we will say so on the first call."}],
    metaDescription: "Custom software development for Chicago and Illinois companies: internal tools, portals, SaaS and integrations. Fixed USD price per milestone, own the code.",
    metaTitle: "Custom Software Development Company in Chicago",
    h1Before: "Custom Software Development Company in",
  },
  "it-company-abu-dhabi": {
    caseStudyIds: ["ustaad-ae", "rbo-accounting", "alpha-ahead-real-estate", "horizone-invest", "ygi-holiday-homes", "smart-links-cabling"],
    metaTitle: "IT & Software Company in Abu Dhabi | Apps & Web",
    guideExtra: [{"heading": "Software companies in Abu Dhabi: what to compare", "content": "Abu Dhabi has large system integrators that serve government and enterprise, local agencies that build websites, and remote teams that build custom software. When you compare them, look at the projects they have finished that resemble yours, whether the price is fixed per phase or open-ended, who will actually write the code, how changes are handled after launch, and whether you receive the source code and admin access. Ask how they handle Arabic: a proper right-to-left layout and Arabic content written for Gulf readers, not machine translation."}, {"heading": "Typical projects for Abu Dhabi organisations", "content": "The work Abu Dhabi clients ask us for is usually practical: booking and appointment systems, quotation and job-tracking tools for contractors and service firms, customer portals where clients see invoices and documents, bilingual company websites, and mobile apps for staff in the field. Each one starts with a short discovery week and a written scope, then fortnightly demos so your team sees the system grow and can change direction early."}, {"heading": "Software Abu Dhabi companies ask us for", "content": "Government suppliers, consultancies, clinics, real estate firms and contractors in Abu Dhabi most often need customer and supplier portals, document and approval workflows, project and asset tracking, booking systems and bilingual Arabic and English websites. We build these as secure web applications that staff can use from the office, site or home."}, {"heading": "Choosing an IT company in Abu Dhabi", "content": "Look for live examples of similar work, a written fixed scope and price, clear ownership of code and data, and a support plan after launch. Ask who will build the system and how often you will see progress. With us, you see a working demo every week."}, {"heading": "Security and data residency", "content": "Many Abu Dhabi organisations need data kept in the UAE and strong access controls. We can host on AWS, Azure or Google Cloud UAE regions in your own account, use role-based access and audit logs, and follow the UAE data protection law and ADGM rules where they apply."}, {"heading": "Software development companies in Abu Dhabi: local office or remote team?", "content": "Abu Dhabi has well-known software companies with offices on Al Reem Island, in Khalifa City and in the free zones, and most charge Abu Dhabi rates. A remote development team like ours costs much less for the same scope because salaries and office costs are lower, but you lose face-to-face meetings. The right choice depends on your budget, how often you need to meet, and whether your contract or tender requires a UAE-registered supplier. We are open about this from the first call: our team is in Pakistan, we have no UAE office, and we work in UAE hours."}, {"heading": "What a software project with us looks like", "content": "You start with a free video call to explain the problem, then receive a written scope with screens, features, milestones and one fixed price in AED or USD. Development happens in weekly cycles: every week you get a working version to test, and you can change priorities between cycles. At launch we hand over the source code, the cloud accounts, admin access and documentation, and we can stay on a monthly support plan for fixes and new features."}, {"heading": "Typical costs for Abu Dhabi projects", "content": "As a guide, a company website costs from about AED 750, a custom web application or portal about AED 3,700 to 7,400 (USD 1,000 to 2,000), and a mobile app for iPhone and Android about AED 2,600 to 9,200 (USD 700 to 2,500). Larger systems with many integrations, data migration or compliance work are quoted after a scoping call. These are fixed prices, not hourly estimates."}, {"heading": "Our work for UAE businesses, including Abu Dhabi", "content": "For Ustaad.ae, a tutoring marketplace, we built subject and area pages that cover Abu Dhabi, Dubai and Sharjah, and the site now earns clicks from Google every day. For RBO Accounting Services we built a 45-page platform with a dedicated Abu Dhabi page for corporate tax, VAT and audit services. For Horizone Invest we built a real estate investment portal with a fractional share ledger. All of these projects ran remotely, with weekly video calls in UAE hours."}, {"heading": "Software for Abu Dhabi industries", "content": "Real estate and property management firms use our portals for listings, tenant requests and payment schedules. Education providers and training centres use booking, enrolment and parent portals. Consultancies and accounting firms use client portals for documents, approvals and invoices with VAT. Contractors and facilities companies use job tracking, site reports with photos and asset registers that work on a phone at the site."}],
    faqs: [ {"question": "Are you an IT company based in Abu Dhabi?", "answer": "We are a remote team based in Pakistan, one hour ahead of the UAE, serving Abu Dhabi businesses with video calls in UAE working hours and pricing in AED or USD. We do not have an Abu Dhabi office."}, {"question": "Which software do you build for Abu Dhabi companies?", "answer": "Customer and supplier portals, approval and document workflows, CRMs, booking systems, dashboards and bilingual websites, plus mobile apps when staff or customers need them."}, {"question": "How do you compare with software companies located in Abu Dhabi?", "answer": "Abu Dhabi-based companies offer in-person meetings and a UAE trade licence, at Abu Dhabi prices. We are a remote team in Pakistan with no UAE office, so our fixed prices are lower; we work in UAE hours with video calls, weekly demos and full code ownership."}, {"question": "How much does custom software cost in Abu Dhabi?", "answer": "A custom web application or portal usually costs about AED 3,700 to 7,400 with us, and a mobile app about AED 2,600 to 9,200. Larger systems are quoted after a scoping call, always as a written fixed price."}, {"question": "Can we see projects you have built for UAE companies?", "answer": "Yes. The case studies on this page include Ustaad.ae, RBO Accounting Services, Alpha Ahead Real Estate and YGI Holiday Homes, each with screenshots and what we built. On a call we can walk you through the live sites."}, {"question": "Do you build Arabic and English systems for Abu Dhabi clients?", "answer": "Yes. Websites, portals and apps are built in both languages, with right-to-left layouts designed properly for Arabic rather than translated at the end."}],
  },
  "ecommerce-website-development-dubai": {
    guideExtra: [{"heading": "Shopify, WooCommerce or a custom store?", "content": "Shopify is the quickest way to launch a reliable store and suits most Dubai retailers. WooCommerce suits businesses already on WordPress that want more control over content. A custom Next.js store makes sense for large catalogues, complex pricing, B2B ordering or marketplaces. We recommend one after looking at your products, volume and team."}, {"heading": "Payments and delivery in the UAE", "content": "UAE shoppers expect cards, Apple Pay and buy-now-pay-later through Tabby or Tamara, plus cash on delivery in some categories. We connect UAE payment gateways and couriers so orders, tracking numbers and delivery updates flow automatically, with VAT shown correctly on invoices."}, {"heading": "Arabic, English and mobile first", "content": "Most UAE orders are placed on phones. We design mobile-first stores with fast loading, Arabic and English versions with right-to-left layouts, and WhatsApp buttons for questions before purchase."}, {"heading": "After launch", "content": "We can run SEO, Google Shopping and Meta ads for the store, add product feeds and set up abandoned-cart emails and WhatsApp messages, so the store keeps bringing sales after it goes live."}, {"heading": "B2B e-commerce for Dubai traders and distributors", "content": "Many Dubai companies sell to other businesses: building materials, food service supplies, spare parts, cosmetics wholesale. A B2B store works differently from a retail one. We build trade accounts that see their own price lists, minimum order quantities, bulk ordering from a SKU list or spreadsheet upload, request-for-quote flows, purchase-order and credit-term payment options, and order history that buyers can reorder from in one click. Approved customers log in; the public sees a catalogue without trade prices."}, {"heading": "When custom e-commerce development is worth it", "content": "A custom store costs more than Shopify, so it should solve a real problem. It is worth it when products need configuration (made-to-measure, bundles, fitment by vehicle), when pricing depends on the customer or quantity, when you run a marketplace with several sellers, or when orders must flow straight into an ERP or warehouse system. We build these on Next.js with a headless back end, so the storefront stays fast while the business logic lives in code you own."}, {"heading": "Selling across the GCC from Dubai", "content": "Once a UAE store works, many brands add Saudi Arabia, Oman, Qatar or Kuwait. That means showing prices in each currency, setting shipping rates and delivery times per country, handling duties and returns across borders, and adding local payment methods such as mada in Saudi Arabia. Search engines treat each country as its own market, so we set up the store so each country or language version can rank on its own."}, {"heading": "Licence, policies and trust pages", "content": "Before launch, check that your trade licence covers online selling; the Dubai Department of Economy and Tourism and the free zones each have their own e-commerce activities. On the site itself we add clear returns and refund rules, delivery terms, a privacy policy, VAT-inclusive prices and your registered business details. These pages are required by payment gateways and they also reassure first-time buyers."}, {"heading": "Example: an automotive parts store for Top Performance Qatar", "content": "For Top Performance, a performance parts and tuning centre in Doha, we built a bilingual English and Arabic store with a Year-Make-Model fitment search, so buyers only see parts that fit their car, plus dyno and workshop booking and local payment options including Apple Pay. The same approach works for Dubai retailers with large catalogues: good search and filtering reduce returns and support questions."}],
    faqs: [ {"question": "How much does an e-commerce website cost in Dubai?", "answer": "A Shopify or WooCommerce store typically costs about AED 800 to 2,600 depending on design, products and integrations; custom stores are quoted after a short call. You get a written fixed price before work starts."}, {"question": "Can you add Tabby and Tamara to our store?", "answer": "Yes. We integrate Tabby, Tamara, card gateways and Apple Pay, along with UAE courier services for delivery tracking."}, {"question": "Do you build B2B e-commerce websites in Dubai?", "answer": "Yes. We build B2B stores with trade accounts, customer-specific price lists, bulk ordering, quote requests and credit-term payments, either on Shopify Plus or as a custom build."}, {"question": "How long does it take to build an online store?", "answer": "A Shopify or WooCommerce store usually takes 3 to 6 weeks. Custom and B2B stores take 6 to 12 weeks depending on integrations."}, {"question": "Can customers pay cash on delivery?", "answer": "Yes. We can offer cash on delivery alongside cards, Apple Pay and instalments, and limit it by order value or area if you prefer."}, {"question": "Can my Dubai store also sell to Saudi Arabia and other GCC countries?", "answer": "Yes. We set up multi-currency prices, country-specific shipping and payment methods such as mada, and separate pages for each market so they can rank in local search."}],
  },
  "app-development-company-kuwait": {
    caseStudyIds: ["spicify-app", "installmentguard", "egg-produce", "devsynx-attendance-hr", "purrchase-ai", "whatsapp-business-api"],
    guideExtra: [{"heading": "What Kuwaiti businesses build apps for", "content": "Most app projects we see for Kuwait are ordering and delivery apps for restaurants and retailers, booking apps for clinics, salons and service companies, loyalty apps that reward repeat customers, and internal apps for sales teams and technicians. Each app comes with an admin dashboard so your team can manage orders, users, offers and content without a developer."}, {"heading": "Android, iPhone or both", "content": "Kuwait has high iPhone use alongside Android, so most businesses need both. We build one cross-platform app in Flutter or React Native that runs on both, which keeps cost and updates close to a single app while still feeling native on each phone."}, {"heading": "KNET, cards and delivery", "content": "Kuwaiti customers expect to pay with KNET as well as cards and Apple Pay. We integrate KNET through local payment gateways, connect delivery and courier services, and send order updates by push notification and WhatsApp."}, {"heading": "How we work with Kuwait clients", "content": "Our team is in Pakistan, two hours ahead of Kuwait, so most of your working day overlaps ours. You get video calls, WhatsApp updates, a test version of the app on your phone every week and a written fixed price in KWD or USD."}, {"heading": "Android app development in Kuwait", "content": "Android and iPhone are both widely used in Kuwait, so most of our clients launch on both at the same time. We build with Flutter, which gives one codebase for Android and iOS, a native look on each, and lower cost than two separate apps. When you only need Android first, for example a driver or field-staff app on company phones, we build and publish the Android version and add iOS later from the same code."}, {"heading": "What an app costs in Kuwait, by type", "content": "A simple app with 5 to 10 screens, such as a catalogue or booking app, sits at the lower end of our range of about USD 700 to 2,500. An ordering app with KNET payments, a driver app and an admin panel sits in the middle. Marketplaces and on-demand apps with several user types sit at the top and are usually delivered in phases. You get a written fixed price in KWD or USD before work starts."}, {"heading": "Choosing an app development company in Kuwait", "content": "Install two or three apps the company has published and try them yourself. Ask who builds the backend and admin panel, how KNET is integrated, how long app store approval takes and who owns the Apple and Google developer accounts. The accounts and source code should be in your company's name, so you are never locked in."}, {"heading": "Apps we have built", "content": "We have not yet listed a client in Kuwait, so judge us by apps that are live elsewhere. We built Spicify, a recipe and meal-planning app in Flutter for users in the US and UK, InstallmentGuard, an Android device-management and lock system for retailers that sell phones on instalments, and Egg Produce, a B2B marketplace and logistics system for fresh produce. Our own HR app handles attendance with facial recognition, leave and payroll. Ask us for demo access to any of them before you decide."}, {"heading": "Mobile app development in Kuwait, step by step", "content": "A typical project runs in five stages. First a short call and a written scope listing every screen, the payment methods and the admin features, with a fixed price. Second, clickable designs in Arabic and English that you approve before any code is written. Third, development in one- or two-week sprints, with a test build on your own phone after each sprint. Fourth, testing on a range of Android phones and iPhones, then submission to Google Play and the App Store under your company's developer accounts. Fifth, a support period after launch for fixes and small changes. You see progress every week, so there are no surprises at the end."}, {"heading": "iPhone app development for Kuwait", "content": "iPhones are widely used in Kuwait, so most businesses launch on iOS and Android together. We build both from one Flutter codebase, which keeps cost and timeline close to a single app, and add native features where they matter: Apple Pay, Face ID login, push notifications and home-screen widgets. We prepare the App Store listing, screenshots and privacy details in Arabic and English and handle Apple's review, which usually takes a few days."}, {"heading": "E-commerce apps for Kuwait stores", "content": "A shopping app works best when it shares one product catalogue and stock with your website, so prices and availability never disagree. We connect the app to Shopify, WooCommerce or a custom backend, add KNET and card payments through a local gateway, delivery areas and time slots by governorate, order tracking and WhatsApp updates. Push notifications for offers and abandoned baskets are where an app earns its keep over a website."}],
    faqs: [ {"question": "Can your app accept KNET payments?", "answer": "Yes. We integrate KNET, cards and Apple Pay through local payment gateways."}, {"question": "Do you have an office in Kuwait?", "answer": "No. We are a remote team in Pakistan serving Kuwaiti clients through video calls, WhatsApp and weekly demos."}, {"question": "Do you build Android apps for Kuwait?", "answer": "Yes. We build Android and iPhone apps from one Flutter codebase, or Android first for staff and driver apps, then add iOS later from the same code."}, {"question": "Who owns the app and the app store accounts?", "answer": "You do. The Apple and Google developer accounts, the source code and the backend are registered to your company, so you can continue with us or any other team."}, {"question": "Have you built apps for Kuwait businesses?", "answer": "We have not yet listed a Kuwait client. Our apps are live in Pakistan, the US and the UK, including Spicify, InstallmentGuard and Egg Produce, and we can give you demo access before you decide."}, {"question": "Do you build iPhone apps for Kuwait?", "answer": "Yes. We build iPhone and Android apps together from one codebase, publish them on the App Store and Google Play under your company's accounts, and support Apple Pay, Face ID and push notifications."}, {"question": "Can you build a shopping app for my Kuwait store?", "answer": "Yes. We build shopping apps that share products and stock with your website, accept KNET and cards, handle delivery areas and time slots, and send order updates by push notification and WhatsApp."}],
  },
  "it-company-kuwait": {
    caseStudyIds: ["ustaad-ae", "rbo-accounting", "top-performance", "fix-it-bilal", "alpha-ahead-real-estate", "smart-links-cabling"],
    metaTitle: "Website Development & IT Company in Kuwait",
    h1Before: "Website Development & IT Company in",
    guideExtra: [{"heading": "Choosing a website development company in Kuwait", "content": "Ask to see live websites the company built, check that the domain, hosting and code will be in your name, get a written fixed price and timeline, and ask how changes and support work after launch. A good company will ask about your customers and enquiries before it talks about design."}, {"heading": "Arabic and English websites", "content": "Most Kuwaiti businesses need both languages. We build proper Arabic versions with right-to-left layouts and their own page titles, so customers searching in Arabic can find you as well as those searching in English."}, {"heading": "Websites that bring enquiries", "content": "Fast loading on mobile, clear services and prices, WhatsApp and call buttons, a Google Business Profile and pages for each main service are what turn a website into enquiries. We set these up at launch and can run SEO and Google Ads afterwards."}, {"heading": "Do you need a local company to build your website in Kuwait?", "content": "No. What matters is that the website is in Arabic and English, takes KNET and card payments if you sell online, loads fast on mobile and ranks for the searches your customers use. Many Kuwaiti businesses work with remote teams to get these at a lower cost. With us, Kuwait is two hours behind Pakistan, so your working day overlaps with ours, and you get WhatsApp support, video calls and a live preview link throughout the project."}, {"heading": "One team for your website and mobile app", "content": "When the website and app are built by one team, they share one backend, one product catalogue and one customer account, so prices, orders and stock stay the same everywhere. We usually launch the website first, because it is quicker and starts bringing customers from Google, then build the app on the same backend in Flutter for Android and iPhone."}, {"heading": "Custom software development in Kuwait", "content": "For companies that have outgrown spreadsheets we build business systems: quotations and invoicing, stock across branches, delivery tracking, HR and attendance, and customer portals. Each system is web-based, works in Arabic and English, and can connect to your accounting software and KNET."}, {"heading": "Our Gulf projects", "content": "We have not yet listed a client in Kuwait, so judge us by our work elsewhere in the Gulf. In the UAE we built Ustaad.ae, a tutoring marketplace with search-friendly pages for more than 100 subjects, rebuilt the website of RBO Accounting Services in Ajman with 45 service pages, and built a booking platform for Fix It Bilal, a home maintenance company in Dubai. In Qatar we built the online store for Top Performance, an automotive parts business, with vehicle fitment search and dyno booking. Each of these is live, so you can open them before speaking to us."}, {"heading": "Payments and delivery for Kuwait online stores", "content": "Most shoppers in Kuwait pay with KNET debit cards, so a Kuwait store needs a payment gateway that supports KNET, such as MyFatoorah or Tap Payments, alongside credit cards and cash on delivery. The gateway account is opened in your company's name, and payments go straight to your bank. Delivery charges can be set by governorate or area, orders can send a WhatsApp confirmation to the customer, and the store works in Arabic and English with right-to-left layout on mobile."}, {"heading": "Website development services in Kuwait", "content": "What we build for Kuwait businesses: company websites in Arabic and English, online stores on Shopify, WooCommerce or a custom Next.js build, booking websites for clinics, salons and service companies, landing pages for ad campaigns, and web portals where customers log in to track orders or documents. Every site is built mobile-first, because most Kuwaiti visitors arrive from Instagram, WhatsApp or Google on a phone, and each comes with Google Analytics, Search Console and a Google Business Profile check so you can see where enquiries come from."}, {"heading": "How a Kuwait website project runs", "content": "A company website usually takes two to four weeks and an online store three to six. You get a written scope and fixed price first, then designs for approval, then a test link where you review the real site before it goes live. Content can be written by you or by us in both languages. After launch you get training on updating pages and products yourself, plus a support period for changes."}],
    faqs: [ {"question": "Do you build Arabic websites for Kuwait?", "answer": "Yes. We build bilingual Arabic and English websites with right-to-left layouts and separate SEO for each language."}, {"question": "Do I need a local company to build my website in Kuwait?", "answer": "No. You need a bilingual website with KNET payments, fast mobile loading and good SEO. We work remotely with Kuwaiti businesses, overlapping with your working hours, with WhatsApp support and a live preview link."}, {"question": "Can one company build both my website and mobile app?", "answer": "Yes. We build the website and the Flutter app on one shared backend, so products, prices, orders and customer accounts stay in sync."}, {"question": "Can my Kuwait online store accept KNET payments?", "answer": "Yes. We connect the store to a payment gateway that supports KNET, such as MyFatoorah or Tap Payments, together with credit cards and cash on delivery. The gateway account is in your company's name."}, {"question": "How long does website development take in Kuwait?", "answer": "A company website usually takes two to four weeks and an online store three to six weeks, depending on the number of pages, products and integrations. You get the timeline in writing with the fixed price before work starts."}],
  },
  "it-company-oman": {
    guideExtra: [{"heading": "Websites and systems for Omani businesses", "content": "Omani companies most often ask us for bilingual company websites, online stores, booking systems for clinics and service businesses, and simple web systems for quotations, stock and invoices. Each is built to load fast on mobile and to be easy for your own team to update."}, {"heading": "Working with a remote team from Muscat", "content": "Pakistan is one hour ahead of Oman, so our working day lines up almost exactly with yours. You get video calls, WhatsApp updates, a live preview link and a demo every week, with a written fixed price in OMR or USD."}, {"heading": "Payments, VAT and data", "content": "Oman applies VAT, so invoices and receipts need to show it correctly, and the Personal Data Protection Law sets rules for customer data. We build systems that handle both, and integrate local card payment gateways for online payments."}, {"heading": "Software development company in Oman", "content": "Omani companies ask us for systems that replace spreadsheets and paper: quotation and invoicing with VAT, stock across warehouses in Muscat and Sohar, booking for clinics and tour operators, HR and attendance, and portals where customers track orders. We build them as web applications in Arabic and English, with roles for staff and managers, and connect them to accounting software and payment gateways."}, {"heading": "Web development company in Muscat: what you get", "content": "Every website includes a bilingual design with right-to-left Arabic, mobile-first build, contact forms and WhatsApp, on-page SEO, Google Business Profile setup and analytics. You receive a live preview link during the build, training on how to edit content, and ownership of the domain, hosting and code. A business website takes two to four weeks."}, {"heading": "CMS websites: WordPress or headless", "content": "If your team updates news, products or job listings often, we build on a content management system. WordPress suits most company websites and is easy for staff to use. For larger sites that must be very fast, we use a headless CMS with a Next.js front end, so editors still have a simple dashboard while visitors get faster pages."}, {"heading": "Business websites and web applications for Oman", "content": "Many Omani companies need more than a brochure website: a customer portal for quotations and order status, a supplier or dealer login, a booking system, or an internal web app for stock, jobs and invoices. We build these as one platform with the public website, in Arabic and English, so the team manages content and data in one admin panel. Each project starts with a written scope and fixed price, and the code, domain and hosting are registered in your company's name."}],
    faqs: [ {"question": "Do you work with businesses in Muscat?", "answer": "Yes. We work with businesses in Muscat, Sohar, Salalah and across Oman, remotely with full overlap with Omani working hours."}, {"question": "Do you build custom software for Omani companies?", "answer": "Yes. We build web-based systems for quotations, invoicing with VAT, stock, bookings, HR and customer portals in Arabic and English, connected to your accounting software and payment gateway."}, {"question": "Can you build a WordPress or CMS website in Oman?", "answer": "Yes. We build WordPress websites that your team can update easily, or a headless CMS with Next.js for larger, faster sites."}, {"question": "How long does a website take for an Omani business?", "answer": "A company website usually takes two to four weeks, an online store three to six weeks, and a web application with logins and an admin panel six weeks or more depending on the features. You get the timeline in writing before work starts."}],
  },
  "digital-marketing-agency-oman": {
    guideExtra: [{"heading": "SEO for schools and universities in Oman", "content": "Parents and students search for schools, colleges and programmes by name, area and subject, in Arabic and English. We help education institutions rank with pages for each programme and campus, clear admission information, a complete Google Business Profile and structured data for courses, so enquiries come through the website rather than only by phone."}, {"heading": "SEO for jewellery and retail stores", "content": "Jewellery and luxury retail customers compare designs, gold prices and stores before visiting. We build category and product pages that answer those searches, add high-quality photos with proper descriptions, set up Google Shopping where it fits and make sure each store location appears on Google Maps."}, {"heading": "Performance marketing in Oman", "content": "Performance marketing means paying for results you can measure: calls, WhatsApp messages, form enquiries and online orders. For Omani businesses we set up conversion tracking first, then run Google Search ads for people already looking for the service and Instagram and Snapchat ads for products people discover by browsing. Every month you see cost per enquiry by campaign, and budget moves to what works. The ad accounts stay in your company's name."}, {"heading": "Where Muscat businesses should start", "content": "With a small budget, start with a complete Google Business Profile and a fast website page for each main service, then add Google Search ads on the keywords that bring enquiries. Once those are working, add social ads and SEO content. This order brings the first enquiries quickly and builds a base that keeps working when ad spend pauses."}],
    faqs: [ {"question": "Do you do SEO for schools and universities in Oman?", "answer": "Yes. We create programme and campus pages, admission information, course structured data and Google Business Profile optimisation for education institutions."}, {"question": "Can you do SEO for a jewellery store in Oman?", "answer": "Yes. We optimise category and product pages, images, Google Shopping and store locations on Google Maps for jewellery and retail businesses."}, {"question": "Do you have an office in Oman?", "answer": "No. We are a remote team in Pakistan, one hour ahead of Oman, working with Omani businesses through video calls, WhatsApp and shared reports during Omani working hours."}],
  },
  "it-company-sharjah": {
    guideExtra: [{"heading": "IT consulting in Sharjah: where to start", "content": "Many Sharjah business owners come to us with a general question rather than a project: which system should replace our spreadsheets, should we build or buy, is our website or email set up securely? An IT consultation with DEVSYNX starts with a short call about how your team works today, then a written recommendation: what to keep, what to replace with an off-the-shelf tool, and what is worth building. If custom software makes sense, you get a phased plan with a fixed price per phase in AED, so you can start small, see it working and decide on the next step. If an existing tool does the job, we tell you that too."}, {"heading": "How a software development project runs with a Sharjah company", "content": "We work remotely from our office in Rawalpindi, Pakistan, and Pakistan time is only one hour ahead of the UAE, so calls and WhatsApp replies happen during your normal working day. A typical project has a one-week discovery and written scope, design screens you approve before coding starts, two-week build cycles with a demo at the end of each, testing on your real data, and a handover with training for your staff. You own the source code, hosting and accounts from day one, and support after launch is optional, month to month."}, {"heading": "Software development for Sharjah companies", "content": "Beyond websites, Sharjah companies ask us for software that replaces spreadsheets and paper: quotation and job-costing systems for contractors, stock and delivery tracking for traders in the Industrial Area, Hamriyah and SAIF Zone, booking systems for clinics and training centres, and customer portals where clients see orders, invoices and documents. Each system is built in English and Arabic, works on phones and desktops, and shows VAT correctly on quotes and invoices."}, {"heading": "E-commerce development in Sharjah", "content": "For retailers and distributors we build online stores on Shopify or WooCommerce, or a custom Next.js store when you need B2B price lists, trade accounts or large catalogues. Stores take cards, Apple Pay and buy-now-pay-later options such as Tabby and Tamara through UAE payment gateways, connect to delivery companies for tracking, and send order updates on WhatsApp. A typical store takes three to six weeks."}, {"heading": "Our work for Sharjah and Northern Emirates businesses", "content": "For RBO Accounting Services, an FTA-approved accounting firm in Ajman Free Zone, we rebuilt the website as a 45-page platform with service pages for corporate tax, VAT and auditing, separate pages for Dubai, Abu Dhabi, Sharjah, Ajman and Ras Al Khaimah, and an online consultation form. For Ustaad.ae, a tutoring marketplace, we built subject and area pages that cover Dubai, Abu Dhabi and Sharjah. Both projects ran remotely with weekly calls."}, {"heading": "How to compare IT companies in Sharjah", "content": "Ask each company for live websites or systems it has built for UAE businesses, a written fixed price with what is included, the timeline with milestones, and who owns the domain, hosting and source code. Check how support works after launch and whether Arabic is designed properly or translated at the end. Comparing three written proposals on the same feature list makes the differences in price and quality clear."}, {"heading": "Software development company for Sharjah businesses", "content": "Most Sharjah companies we speak to need one of three things: a bilingual company website that ranks on Google, a booking or enquiry system that sends leads straight to WhatsApp, or an internal system that replaces spreadsheets for stock, jobs or staff. For UAE clients we have rebuilt the website of RBO Accounting Services, an FTA-approved accounting firm in Ajman Free Zone, with 45 service pages organised by emirate, built a booking platform for Fix It Bilal, a home maintenance company in Dubai, and built the website of Smart-Links Cabling Solutions, a structured cabling and fibre contractor. Each project included technical SEO, fast mobile pages and a clear quote or WhatsApp button on every page."}, {"heading": "Working with a team outside the UAE", "content": "Our office is in Rawalpindi, Pakistan, which is one hour ahead of the UAE, so our working day overlaps almost completely with Sharjah office hours. Projects run on video calls, WhatsApp and a shared project board, with a preview link you can open every week. You receive a fixed written quote with milestones before work starts, and the domain, hosting, code and Google accounts stay in your company's name, so you are never tied to us."}],
    caseStudyIds: ["rbo-accounting", "ustaad-ae", "smart-links-cabling", "fix-it-bilal", "alpha-ahead-real-estate", "nw-canvas"],
    faqs: [ {"question": "Do you offer IT consulting for small businesses in Sharjah?", "answer": "Yes. We start with a call about how your team works, then send a written recommendation on what to keep, what to replace with an existing tool and what is worth building, with a fixed price per phase if custom software is needed."}, {"question": "Do you build e-commerce websites for Sharjah businesses?", "answer": "Yes. We build Shopify, WooCommerce and custom Next.js stores with UAE payment gateways, Apple Pay, Tabby or Tamara, delivery tracking and WhatsApp order updates. Most stores take three to six weeks."}, {"question": "Have you worked with companies in Sharjah or Ajman?", "answer": "Yes. We rebuilt the website of RBO Accounting Services in Ajman Free Zone with pages for each emirate including Sharjah, and built area pages covering Sharjah for the tutoring marketplace Ustaad.ae."}, {"question": "What time zone does your team work in?", "answer": "Our team is in Pakistan, one hour ahead of the UAE, so our office hours overlap almost completely with Sharjah working hours. Calls and WhatsApp replies happen during your working day."}],
  },
  "seo-agency-dubai": {
    caseStudyIds: ["rbo-accounting", "ustaad-ae", "fix-it-bilal", "progenius-students-seo", "productboxeswholesale", "rankmora"],
    guideExtra: [{"heading": "Search engine optimisation services in Dubai: what is included", "content": "Our search engine optimisation work in Dubai has five parts: technical fixes in your website's code, keyword research in English and Arabic, service and category pages, Google Maps work for the communities you serve, and links and mentions from relevant UAE websites. Most companies do not need all five at once. The audit shows which one is holding you back, and we start there. For a shop, clinic or home-service company that depends on nearby customers, our separate local SEO service for Dubai is usually the better place to begin."}, {"heading": "Arabic SEO in Dubai", "content": "Arabic searches in the UAE often have less competition than the same searches in English. Arabic SEO is not a translation of the English page: people use different words, Gulf dialect terms and shorter phrases. We research Arabic keywords separately, write Arabic pages with their own titles and descriptions, set up hreflang so Google shows the right language, and make sure the Arabic version loads as fast as the English one."}, {"heading": "SEO for Business Bay, Dubai Marina, JLT and Downtown", "content": "Many searches in Dubai include an area, and Google Maps results depend on where the searcher is. For businesses in Business Bay, Dubai Marina, JLT, Downtown or Deira we optimise the Google Business Profile with the right categories, services and photos, build pages for the areas you actually serve, and collect reviews that mention the service and area. We do not create fake addresses, which Google suspends."}, {"heading": "Our UAE SEO work", "content": "For RBO Accounting Services in Ajman Free Zone we restructured a 6-page website into 45 pages covering corporate tax, VAT, auditing and each emirate, with structured data and Google Business Profile work. For Ustaad.ae we planned subject and area pages for tutoring across Dubai, Abu Dhabi and Sharjah. For Fix It Bilal, a Dubai handyman service, we built neighbourhood pages with click-to-WhatsApp booking."}, {"heading": "How to choose an SEO agency in Dubai", "content": "Ask for real client examples in the UAE, a written list of what is done each month, reports that show leads and calls rather than only rankings, and who owns the Google Business Profile, Search Console and Analytics accounts. Be careful with any agency that guarantees the first position on Google or sells link packages, which can lead to penalties."}, {"heading": "Searching for an SEO agency near me in Dubai?", "content": "When people search for a service near me, Google shows businesses close to them on the map, based on each business's Google Business Profile, reviews and website. For your own business, that is what matters: a complete, verified profile in the right category, steady new reviews and location pages on your website. Your SEO agency's own address matters much less than whether it can show you real results and gives you access to every account. Our team works from Pakistan, one hour ahead of Dubai, so calls happen during your working day."}, {"heading": "What we report every month", "content": "Each month you receive the searches you rank for and their positions, clicks and impressions from your own Google Search Console, calls, direction requests and website visits from your Google Business Profile, and the enquiries that came from search. Every number comes from your accounts, which stay in your company's name, so you can check them yourself at any time."}],
    faqs: [ {"question": "Do you work with businesses in Business Bay and Dubai Marina?", "answer": "Yes. We work with companies across Dubai, including Business Bay, Dubai Marina, JLT, Downtown and Deira, optimising their Google Business Profile and area pages for the locations they really serve."}, {"question": "What does your SEO audit include?", "answer": "A technical crawl of your website, page speed, indexing in Search Console, keyword research in English and Arabic, a Google Business Profile review and a competitor comparison, with a prioritised action list and a fixed monthly quote."}, {"question": "Does an SEO agency need to be based in Dubai to rank my business?", "answer": "No. Rankings depend on your website, your Google Business Profile and your reviews, not on where the agency sits. What matters is that the agency shows real results, works in your time zone and gives you full access to your accounts."}],
  },
  "web-design-company-abu-dhabi": {
    caseStudyIds: ["rbo-accounting", "ustaad-ae", "fix-it-bilal", "ygi-holiday-homes", "smart-links-cabling", "alpha-ahead-real-estate"],
    guideExtra: [{"heading": "Website development in Abu Dhabi: process and timeline", "content": "Week one is discovery: pages, languages, content and the goals of the site. Next we design the home page and key pages in Figma for your approval in Arabic and English. Development follows with a live preview link and weekly reviews. Before launch we test speed, forms, mobile layouts and SEO basics. A business website usually takes two to four weeks; portals and larger sites take four to twelve."}, {"heading": "WordPress or a custom Next.js website?", "content": "WordPress is a good fit when your team wants to edit pages, news and job listings without a developer. A custom Next.js website suits companies that need maximum speed, strong security, custom calculators or portals, or integration with CRMs and internal systems. We build both and recommend one based on how the site will be used and maintained."}, {"heading": "What a website costs in Abu Dhabi", "content": "With DEVSYNX a business website usually costs about AED 500 to 1,500, an online store about AED 800 to 2,600, and a web application or portal AED 2,000 to 6,500, depending on pages, languages and features. You receive a written fixed price in AED or USD before work starts."}, {"heading": "Choosing a web development company in Abu Dhabi", "content": "Look at live websites the company has built for UAE clients, check how its own pages perform on mobile, and ask who owns the domain, hosting and code after launch. A good company explains what is included in writing, designs Arabic properly rather than translating at the end, and offers support after the site goes live."}, {"heading": "Our UAE website projects", "content": "Every website below is live, so you can open it before speaking to us. For RBO Accounting Services, an FTA-approved accounting firm in Ajman Free Zone, we rebuilt the website with 45 service pages organised by emirate. For Ustaad.ae, a tutoring marketplace serving Dubai and Abu Dhabi, we built search-friendly pages for more than 100 subjects. We also built the booking website for Fix It Bilal, a home maintenance company in Dubai, the property showcase for YGI Holiday Homes and the company website for Smart-Links Cabling Solutions, a structured cabling contractor."}, {"heading": "Arabic and English websites that both rank", "content": "Many Abu Dhabi customers search in Arabic, and government and semi-government buyers often expect an Arabic version. A bilingual site needs a separate, properly translated page for each language with its own address, right-to-left layout on mobile, language tags so Google shows the right version, and Arabic titles and descriptions written for how people actually search. We build both languages from the start, so adding Arabic later does not mean rebuilding the site."}],
    faqs: [ {"question": "How long does it take to build a website in Abu Dhabi?", "answer": "A business website usually takes two to four weeks from approved content. Portals, online stores and larger sites take four to twelve weeks depending on features."}, {"question": "Do you build WordPress websites in Abu Dhabi?", "answer": "Yes. We build WordPress websites that your team can update easily, and custom Next.js websites when speed, security or integrations matter more."}, {"question": "Can you show websites you have built in the UAE?", "answer": "Yes. Our live UAE projects include RBO Accounting Services in Ajman, Ustaad.ae, Fix It Bilal in Dubai, YGI Holiday Homes and Smart-Links Cabling Solutions. Each is on our portfolio page with a link to the live site."}],
  },
  "digital-marketing-agency-kuwait": {
    caseStudyIds: ["ustaad-ae", "rbo-accounting", "top-performance", "fix-it-bilal", "scale-with-ads", "alpha-ahead-real-estate"],
    guideExtra: [{"heading": "Google Maps for Kuwait shops, clinics and restaurants", "content": "When someone in Salmiya, Hawalli or Kuwait City searches for a clinic, salon or restaurant, Google shows three businesses on the map before any website. Getting into those three depends on a verified Google Business Profile in the right category, accurate opening hours and location, photos, a steady flow of genuine reviews and replies to them, and a website page for each branch. We set this up and keep it active with regular posts, so the profile keeps bringing calls, direction requests and WhatsApp messages instead of sitting unused."}, {"heading": "Our Gulf marketing and SEO work", "content": "We have not yet listed a client in Kuwait, so you can judge us by our work in the UAE and Qatar. For Ustaad.ae, a tutoring marketplace in Dubai and Abu Dhabi, and for RBO Accounting Services in Ajman, we built the websites and ran SEO, and the results from their own Google Search Console accounts are published on our SEO portfolio page. We also built the online store for Top Performance in Qatar and the booking website for Fix It Bilal in Dubai. Every campaign we run is reported from your own Google and Meta accounts, which stay in your company's name."}, {"heading": "SEO in Kuwait: what the work involves", "content": "SEO for a Kuwait business has three parts. Technical: a fast, mobile-friendly site that Google can crawl, with separate Arabic and English pages linked correctly. Content: a page for each service and area customers search for, answering the questions they ask before buying. Local: a complete Google Business Profile, consistent name, address and phone across directories, and a steady flow of genuine reviews. Results build over three to six months, so we usually run Google or Instagram ads alongside SEO to bring enquiries from the first weeks."}],
    faqs: [ {"question": "Have you worked with businesses in Kuwait?", "answer": "We have not yet listed a Kuwait client. Our Gulf work is in the UAE and Qatar, including SEO for Ustaad.ae and RBO Accounting Services, with results from their own Search Console accounts on our SEO portfolio page."}, {"question": "How long does SEO take for a Kuwait business?", "answer": "Most Kuwait businesses see the first ranking improvements within two to three months and steady enquiries from search in four to six months. Competitive keywords take longer. We report rankings, traffic and enquiries every month so you can see progress."}],
  },
  "software-development-company-bahrain": {
    guideExtra: [{"heading": "Websites and online stores for Bahrain businesses", "content": "Alongside custom software, Bahrain companies ask us for bilingual Arabic and English websites, online stores that accept BenefitPay and cards, and booking websites for clinics and service businesses. Each site is built mobile-first, connected to Google Analytics and Search Console, and set up so your team can update pages and products without a developer."}, {"heading": "Comparing software development companies in Bahrain", "content": "Ask each company for live projects you can open, a written scope with a fixed price, the timeline in weeks, who owns the code and accounts, and what support costs after launch. Check that Arabic is designed in from the start rather than translated at the end, and that VAT, which is 10% in Bahrain, is handled correctly on invoices and in checkout."}, {"heading": "Working with us from Manama", "content": "Bahrain is two hours behind Pakistan, so our working day overlaps fully with Bahraini office hours. You get a project lead on WhatsApp, a weekly demo on a test link, and shared access to the task board, so you always know what is done and what is next."}],
    faqs: [ {"question": "Do you build websites for Bahrain businesses?", "answer": "Yes. We build Arabic and English company websites, online stores with BenefitPay and card payments, and booking websites, alongside custom software and mobile apps."}, {"question": "What hours do you work for Bahrain clients?", "answer": "Our working day overlaps fully with Bahraini office hours, since Bahrain is two hours behind Pakistan. Calls are scheduled in Bahrain time."}],
  },
  "digital-marketing-agency-qatar": {
    guideExtra: [{"heading": "SEO for online stores in Qatar", "content": "An online store ranks when each product and category page has its own useful content, clean structured data, fast loading on phones and no duplicate pages from filters. We built Top Performance, an auto parts store in Qatar with vehicle fitment search, so we know the structure a large Qatar catalogue needs. For stores we focus on category pages that match how people search, product schema for prices and stock, and Google Merchant Center so products also appear in Shopping results."}, {"heading": "What a monthly marketing retainer covers", "content": "A typical retainer for a Doha business covers keyword research and a content plan, new and improved pages each month in Arabic or English, Google Business Profile posts and review replies, ad campaign management where ads are part of the plan, and a monthly report showing rankings, traffic and enquiries. You can stop at any time and everything we create stays yours."}, {"heading": "Choosing a digital marketing company in Qatar", "content": "Ask for results taken from real Search Console or ad accounts rather than screenshots of rankings, confirm that your ad accounts and website stay in your name, and check that reports measure enquiries and sales, not only impressions and clicks. A good agency will also tell you when the website itself is holding results back."}],
    faqs: [ {"question": "Have you worked with businesses in Qatar?", "answer": "Yes. We built Top Performance, an auto parts e-commerce store in Qatar with vehicle fitment search and dyno booking. We also work with businesses across the UAE."}],
  },
  "app-development-company-london": {
    metaTitle: "App Development Company in London | iOS & Android",
    guideExtra: [{"heading": "Cross-platform or native apps for London companies", "content": "Most London businesses do not need two separate apps. A cross-platform app built with Flutter runs on iPhone and Android from one codebase, which usually means one team, one set of features to test and a lower build and maintenance cost. Native apps written separately in Swift and Kotlin still make sense for heavy use of device hardware, advanced graphics or features Apple and Google release first on their own platforms. We explain the trade-off for your app in the proposal and recommend one approach, with the reasons written down."}, {"heading": "On-demand and booking apps", "content": "Many London app projects are on-demand or booking services: customers book a slot or a job, staff or drivers receive it on their own app, and an admin dashboard shows every booking, payment and review. These apps need card and Apple Pay payments, push notifications, live status updates and sometimes map tracking. We build the customer app, the staff app and the web dashboard as one project, so the three always stay in step."}, {"heading": "Android app development for London businesses", "content": "Android phones are a large share of the UK market, so most London businesses need an Android app as well as an iPhone app. We build both from one Flutter codebase, test on a range of Android devices and screen sizes, and publish to Google Play under your company's developer account. Native Android features such as background location, NFC payments and home-screen widgets are added where the app needs them."}, {"heading": "What it is like to work with us from London", "content": "We are a remote team in Rawalpindi, five hours ahead of London in winter and four in summer, so our working day overlaps with UK mornings and early afternoons. You get a named project lead, a test build on your phone every one or two weeks, and a fixed price agreed before work starts. Contracts can be under English law, and the code, app store accounts and designs are yours."}, {"heading": "Apps we have built for UK and US users", "content": "Spicify is a cross-platform Flutter recipe app we built for users in the US and the UK, with personalised meal planning and social sharing. We have also built the online store for Doughi Cookies, a UK bakery with next-day delivery, and a telehealth and prescription platform for QuickDoctor in Ireland. You can see these projects on our portfolio before deciding."}, {"heading": "Getting through the App Store and Google Play", "content": "Most launch delays come from store review, not from code. Apple requires any app that lets people create an account to let them delete it inside the app, and both stores ask for a privacy declaration: Apple's privacy labels and Google Play's Data safety form. If you also publish in the EU, the stores ask whether you are a trader and show your business contact details. We prepare these declarations with you, test the build through TestFlight and Google Play internal testing, and submit under your own developer accounts, so approval usually takes a few days rather than weeks."}, {"heading": "Taking payments in a London app", "content": "Which payment method you can use depends on what you sell. Physical goods and real-world services, such as food orders, bookings, deliveries or appointments, can be paid by card, Apple Pay and Google Pay through a provider such as Stripe. Digital content used inside the app, such as subscriptions to premium features, generally has to go through Apple and Google in-app purchases, which take a commission. We check your model against the current store rules before building, so the app is not rejected at review for the wrong checkout."}, {"heading": "App, web app or both", "content": "Not every London business needs a store app on day one. If customers use the product once in a while or mainly from a laptop, a fast web app costs less and is easier to update. A store app earns its place when people use it often, need notifications, scan or photograph things, or use location. Because we build web and mobile, we can start with a web app and add the Flutter app later on the same backend, or build both together when the case is clear."}, {"heading": "Accessible apps", "content": "Under the Equality Act 2010, UK businesses are expected to make reasonable adjustments for disabled customers, and accessibility also widens your audience. We follow WCAG 2.2 guidance in our designs: readable text sizes that respect the phone's settings, enough colour contrast, labels for screen readers such as VoiceOver and TalkBack, and buttons large enough to tap. Public sector apps have stricter accessibility regulations, which we can plan for from the start."}, {"heading": "How a London app project runs", "content": "Week one is a scoping call and a written feature list with a fixed GBP price. Designs follow in Figma so you can click through the screens before any code is written. Development then runs in one or two week sprints, with a test build on your phone after each one and a short call during your morning. Launch includes store submission, analytics and crash reporting, followed by a support period to fix anything real users find."}],
    faqs: [ {"question": "Do you build Android apps for London companies?", "answer": "Yes. We build Android and iPhone apps together with Flutter and publish them on Google Play and the App Store under your company's accounts."}, {"question": "What time zone do you work in for London clients?", "answer": "We are five hours ahead of London in winter and four in summer, so our working day overlaps with UK mornings and early afternoons, and urgent issues are handled the same day."}, {"question": "Can you add card payments and Apple Pay to our app?", "answer": "Yes, for physical goods and real-world services we integrate Stripe or a similar provider with cards, Apple Pay and Google Pay. Digital subscriptions used inside the app usually have to use Apple and Google in-app purchases, and we confirm which applies before building."}, {"question": "How long does App Store approval take?", "answer": "Apple and Google usually review a new app within a few days. We reduce the risk of rejection by preparing privacy declarations, account deletion, test accounts and review notes before the first submission."}, {"question": "Do you build accessible apps?", "answer": "Yes. We design to WCAG 2.2 guidance with screen reader labels, scalable text, good colour contrast and large tap targets, and test with VoiceOver and TalkBack."}, {"question": "Should we start with a web app instead of a mobile app?", "answer": "If people use your product occasionally or on a laptop, a web app is usually the cheaper first step. If they use it often, need notifications, the camera or location, a Flutter app for iOS and Android is the better start. We can build one first and add the other on the same backend."}],
  },
  "app-development-company-austin": {
    metaTitle: "App Development Company in Austin | iOS & Android",
    metaDescription: "App development for Austin startups and businesses: iOS and Android apps and MVPs from one codebase. Fixed USD price, most apps $700–2,500.",
    guideExtra: [{"heading": "App development for Austin startups and growing companies", "content": "Austin founders usually come to us with one of three needs: a first version of a product to test with real users, a rebuild of a prototype that cannot scale, or extra developers to ship a roadmap faster. For a first version we agree a short list of features that prove the idea, build iOS and Android from one Flutter codebase, and add analytics so you can see how people use it. For rebuilds we keep the data and users and replace the code in stages."}, {"heading": "Working across the Central Time difference", "content": "Rawalpindi is ten to eleven hours ahead of Austin, depending on daylight saving. In practice this means work happens while you sleep, and a short daily call in your morning covers questions and demos. Founders tell us this gives them progress every morning without managing developers through the day. You get access to the code repository, the task board and test builds from the first week."}, {"heading": "What an app costs and what you own", "content": "You get a written fixed price before work starts, based on the screens, integrations and admin features in scope. Payment is by milestone, and you own the code, designs and app store listings from day one. After launch, a monthly care plan covers fixes, operating system updates and small improvements."}, {"heading": "What an app costs for an Austin startup or business", "content": "Most apps we build cost about $700 to $2,500 at a fixed USD price per milestone. A first version with login, a few core screens and an admin panel is at the lower end; an app with payments, chat, maps or subscriptions is at the upper end. Austin app agencies commonly quote tens of thousands of dollars for similar scope because local rates are $100 to $200 an hour. For a founder, that difference can pay for months of user testing. Try our app cost calculator for an estimate based on your own feature list."}, {"heading": "Web apps and mobile apps for Austin companies", "content": "Not every product needs to be in the app stores on day one. Many Austin founders start with a web app that works on any phone, test it with real users, then add iOS and Android apps once the core flow is proven. We build both, on a shared backend, so moving from web to mobile later does not mean starting again."}],
    faqs: [ {"question": "Do you build apps for companies in Round Rock, Cedar Park and the rest of Central Texas?", "answer": "Yes. We work with startups and businesses across the Austin area, including Round Rock, Cedar Park, Georgetown and San Marcos, remotely with a daily call in your Central Time morning."}, {"question": "Do you work with Austin companies remotely?", "answer": "Yes. We work remotely with US startups and companies, with a daily call in your morning, shared access to the code and task board, and test builds every one or two weeks."}, {"question": "Can you build both an iPhone and Android app?", "answer": "Yes. We build both from one Flutter codebase, which keeps cost and timeline close to a single app, and publish to the App Store and Google Play under your company's accounts."}],
  },
  "custom-software-development-company": {
    guideTitle: "Custom Software Development: Cost, Process and When It Makes Sense",
    guide: [
      { heading: "When custom software beats off-the-shelf", content: "Ready-made tools are the right start for most businesses. Custom software makes sense when you are paying for several subscriptions that do not talk to each other, when staff copy data between spreadsheets every day, when your process is what makes you different from competitors, or when you want to sell the software itself as a product. In those cases a system built around your workflow pays back through saved hours, fewer errors and no per-user licence fees." },
      { heading: "What we build", content: "Our custom software work covers customer and staff portals, CRM and sales systems, inventory, order and quotation systems, ERP modules, booking platforms, SaaS products with subscriptions, internal dashboards and integrations between existing tools such as accounting, payment gateways, couriers and WhatsApp. Most projects are web applications built with Next.js, Node.js and PostgreSQL, with iOS and Android apps in React Native or Flutter when staff or customers need them on the phone." },
      { heading: "What custom software costs", content: "With DEVSYNX a focused web application or MVP usually costs about PKR 150,000 to 500,000 (around $535 to $1,800), a mobile app PKR 200,000 to 700,000 (around $700 to $2,500) and an ERP system PKR 250,000 to 1.1 million depending on modules and users. Clients in the UAE, Saudi Arabia, the US, the UK and Europe are quoted in their own currency. You receive a written fixed price for a defined scope before any work starts." },
      { heading: "How a project runs", content: "We begin with a discovery workshop to map the workflow, users and integrations, then design the key screens in Figma so you can see the system before it is built. Development runs in short sprints with a live demo every week on a staging link. After testing with your team, we launch, train staff and stay on for support and new features." },
      { heading: "Timeline", content: "A focused internal tool or MVP takes about four to eight weeks. A larger platform with several user roles, payments and integrations takes about two to four months, usually released in phases so the most valuable part goes live first." },
      { heading: "You own everything", content: "The source code, database, domain and cloud accounts are registered in your name. Every project includes documentation and a handover, so you can continue with us on a monthly support plan or with your own developers." },
    ],
    faqs: [
      { question: "How much does custom software development cost?", answer: "A focused web application or MVP usually costs about PKR 150,000 to 500,000 (around $535 to $1,800), mobile apps PKR 200,000 to 700,000 and ERP systems PKR 250,000 to 1.1 million. You get a written fixed price after a free discovery call." },
      { question: "How long does it take to build custom software?", answer: "Four to eight weeks for a focused tool or MVP, and two to four months for larger platforms, which we usually release in phases." },
      { question: "Do I own the source code?", answer: "Yes. Code, database, domain and cloud accounts are in your name, with documentation and a full handover." },
      { question: "Can you connect the new system to our existing software?", answer: "Yes. We integrate with accounting tools, payment gateways, couriers, CRMs, WhatsApp Business and older systems through APIs, database bridges or scheduled file imports." },
    ],
  },
  "mvp-development-company": {
    keepFaqs: [0, 2, 3],
    guideTitle: "MVP Development: Cost, Timeline and What to Build First",
    guide: [
      { heading: "What an MVP should include", content: "A minimum viable product is the smallest version that lets real users complete the one job your product promises, so you can learn whether they want it and will pay. It needs that core workflow, sign-up, basic admin and analytics, and nothing else. Every extra feature delays the moment you learn something." },
      { heading: "What an MVP costs with DEVSYNX", content: "A web MVP usually falls in our web application range of about $535 to $1,800 (PKR 150,000 to 500,000). A mobile app MVP for iOS and Android typically costs about $700 to $1,250, rising toward $2,500 for apps with several user types. The one-week scoping sprint produces a fixed price before any build starts." },
      { heading: "Timeline", content: "A focused MVP launches in about 30 days; MVPs with several user roles or integrations take 6 to 8 weeks. The biggest factor is how quickly decisions are made, which is why we agree the feature list and screens in writing during scoping." },
      { heading: "Web app, mobile app or both", content: "If your users work at a desk or you sell to businesses, start with a web app. If the product depends on a phone, such as location, camera or notifications, start with a Flutter app for iOS and Android. Many products launch on one platform and add the other once the idea is proven." },
      { heading: "After the MVP", content: "Once real users arrive, we measure what they do, fix friction and plan the next releases. You can continue with us on a monthly team, or take the documented code to your own developers." },
    ],
    faqs: [
      { question: "How much does MVP development cost?", answer: "A web MVP usually costs about $535 to $1,800 (PKR 150,000 to 500,000) and a mobile app MVP about $700 to $1,250, rising toward $2,500 for apps with several user types. You get a fixed price after the one-week scoping sprint, and the scoping fee is credited to the build." },
      { question: "What is the difference between an MVP and a prototype?", answer: "A prototype is a clickable design used to test ideas and raise interest; it has no real backend. An MVP is working software that real users can sign up to and use, so you can learn from actual behaviour and payments." },
    ],
  },
  "ai-seo-agency": {
    guideExtra: [{"heading": "AI SEO for UK businesses", "content": "Google shows AI Overviews in UK search results, and more UK buyers now ask ChatGPT, Perplexity or Copilot to shortlist suppliers. For UK companies we write in UK English, quote prices in pounds, and make sure the facts AI tools cross-check match everywhere: your registered company name, trading address or service area, and your listings on Google Business Profile, Bing Places, Apple Business Connect, Trustpilot, Clutch and industry directories. We then track the prompts your customers actually use, such as \"best accountant in Manchester\" or \"SEO agency for a Leeds law firm\", and report monthly on whether you are named or cited."}, {"heading": "AI SEO for US companies", "content": "In the US, AI answers about software and services lean on comparison and review sites such as G2, Capterra, Clutch and industry publications, as well as on your own pages. We build clear comparison, pricing and use-case pages, add structured data, and help you earn consistent listings and reviews on the platforms that show up as sources in your category. Because Microsoft Copilot answers draw on Bing's index, we also set up Bing Webmaster Tools and IndexNow so new pages are found quickly, not only by Google."}, {"heading": "Time zones and how we work with UK and US teams", "content": "Pakistan is 4 to 5 hours ahead of the UK and 9 to 10 hours ahead of US Eastern time. UK clients get calls during their morning and early afternoon; US clients get an early-morning Eastern call and finished work waiting at the start of their day. Reports, prompt tracking and content drafts are shared in writing, so nothing depends on being online at the same time."}],
    faqs: [
      {"question": "Do you offer AI SEO services in the UK?", "answer": "Yes. We work with UK businesses remotely, quote in GBP, write in UK English and track UK-specific prompts in ChatGPT, Perplexity, Copilot and Google AI Overviews. See also our UK SEO services page for classic search work."},
      {"question": "Do you work with US companies on AEO and GEO?", "answer": "Yes. We run AI visibility audits, answer-first content, schema and listing work for US companies, quoted in USD, with a daily overlap in the US Eastern morning."},
      { question: "How much does AI SEO cost?", answer: "In Pakistan, AI SEO runs alongside our SEO packages from PKR 25,000, 45,000 or 75,000 a month depending on scope. International campaigns are quoted in USD, GBP or AED after a free AI visibility check, starting with a fixed-fee audit." },
    ],
  },
  "digital-marketing-agency-abu-dhabi": {
    guideExtra: [{"heading": "Google Ads management in Abu Dhabi", "content": "Google Ads works best in Abu Dhabi for searches with clear intent, such as a service plus the city or area. We build campaigns around those searches, write Arabic and English ads, send traffic to landing pages built to convert, and track calls, WhatsApp clicks and forms so budget moves to what brings enquiries, not just clicks."}, {"heading": "SEO for Abu Dhabi businesses", "content": "Local SEO starts with a complete Google Business Profile, consistent business details and genuine reviews, then service pages that answer what customers ask. For businesses serving both Abu Dhabi and Dubai, separate, genuinely different pages for each city usually perform better than one page trying to rank for both."}, {"heading": "Reporting you can understand", "content": "Every month you get a short report showing spend, enquiries by channel, cost per enquiry and what we will change next. No long lock-in: if results do not justify the spend, you can stop."}],
    faqs: [
      { question: "Are you a digital marketing company in Abu Dhabi or a remote agency?", answer: "We are a remote team based in Pakistan, one hour ahead of Abu Dhabi, working with UAE clients through WhatsApp, video calls and shared reports. You get the same working hours as a local agency at lower cost, and we can arrange visits for larger projects." },
      { question: "How much does digital marketing cost in Abu Dhabi with DEVSYNX?", answer: "We quote a fixed monthly management fee in AED after a free audit of your website, Google Business Profile and ad accounts. Ad spend is paid directly to Google, Meta or TikTok from your own accounts." }, {"question": "Do you manage Google Ads for Abu Dhabi businesses?", "answer": "Yes. We set up and manage Google Ads campaigns in Arabic and English with call, WhatsApp and form tracking, and report cost per enquiry every month."}, {"question": "Can you do SEO for an Abu Dhabi company?", "answer": "Yes. We handle Google Business Profile, local pages, technical fixes and content so your business appears for Abu Dhabi searches in Google and Maps."}],
  },

  /* ---------------- Retargeted international pages ---------------- */
  "software-development-company-dubai": {
    metaDescription: "IT and software development company for Dubai and UAE businesses: custom software, web and mobile apps, portals and AI automation. Fixed AED pricing, Arabic and English.",
    guideExtra: [{"heading": "Which is the best IT company in Dubai for your project?", "content": "There is no single best IT company in Dubai: the right one depends on what you need built and how you want to work. A large local firm suits a long enterprise contract with staff on site. A smaller remote team like DEVSYNX suits a business that wants a working portal, app or system quickly, at a fixed price per phase, with the code handed over. Whoever you shortlist, ask for three things before signing: live work you can open and test, a written scope that lists every screen and integration, and a clear statement that you own the source code, domain and hosting accounts. A company that cannot give you all three is a risk, however big its office is."}, {"heading": "What we build for UAE businesses, and what we do not", "content": "Most of our UAE work is customer portals, booking and quotation systems, internal dashboards that replace spreadsheets, bilingual Arabic and English websites, mobile apps in Flutter, and AI chat or WhatsApp assistants connected to your own data. We do not resell hardware, run on-site IT support or sell licences, so if you need network cabling or a help desk on your premises, a local Dubai IT services firm is the better choice. We say this up front so you only spend time talking to us about work we actually do well."}, {"heading": "What Dubai companies ask a software development company for", "content": "The most common projects are customer portals and booking platforms for service companies, quotation, inventory and delivery systems for traders in Deira, Jebel Ali and the free zones, real estate CRMs and listing platforms, e-commerce stores with Tabby and Tamara, and internal dashboards that replace spreadsheets. Each is built in Next.js, Node.js and PostgreSQL with Arabic and English, hosted on AWS or Azure in the UAE region when data residency matters."}, {"heading": "How to compare software development companies in Dubai", "content": "Ask each company for live products you can open and test, a written scope with a fixed AED price per milestone, who will actually write the code, where the source code is stored, and what support costs after launch. Local agencies make in-person meetings easy; offshore teams cost less. Many Dubai businesses combine both: a local contact for meetings and an offshore team for development."}, {"heading": "Software development cost in the UAE", "content": "With DEVSYNX, a business website starts at about AED 500 to 1,500, a web application or MVP is typically AED 2,000 to 6,500 and a mobile app AED 2,600 to 9,000, depending on features. Larger platforms and ERP systems are quoted per phase. Every project has a written fixed price before work starts."}, {"heading": "Working across the UAE, not just Dubai", "content": "We work with companies in Dubai, Abu Dhabi, Sharjah, Ajman and Ras Al Khaimah the same way: video calls in UAE working hours, WhatsApp for quick questions, a live preview link and weekly demos. Pakistan is one hour ahead of the UAE, so the working day lines up almost exactly."}, {"heading": "Hiring a software development company in Dubai, step by step", "content": "First, write down who will use the system, the main workflow and the must-have features for the first version. Second, shortlist three companies that show live projects for UAE businesses. Third, ask each for a written scope, timeline and fixed price per milestone. Fourth, check contract terms: NDA, ownership of code and accounts, and support after launch. Finally, start with a paid discovery or first milestone before committing to the full build."}, {"heading": "Our recent UAE projects", "content": "For Alpha Ahead Real Estate in Dubai we built a property portal with project galleries, off-plan investment calculators and WhatsApp routing to brokers. For YGI Holiday Homes we built a holiday-home booking site with availability calendars and guest requests. For RBO Accounting Services in Ajman Free Zone we built a 45-page platform for corporate tax, VAT and audit services. Each project ran remotely with weekly demos."}, {"heading": "Integrations Dubai businesses usually need", "content": "Most Dubai projects connect to the same set of services: UAE payment gateways such as Network International, Telr, PayTabs or Stripe for cards and Apple Pay; Tabby and Tamara for instalments; the WhatsApp Business API for order and booking updates; accounting software such as Zoho Books, QuickBooks or Odoo so invoices show VAT correctly; and courier APIs for delivery tracking. We list every integration in the written scope, so the price covers them from the start rather than as extras later."}, {"heading": "Preparing for UAE e-invoicing", "content": "The UAE is introducing mandatory e-invoicing in phases from 2026, starting with larger businesses. If your software creates invoices, plan for it now: store invoice data in a structured format, keep customer tax registration numbers on file, and choose accounting software that supports the new rules. When we build billing or ERP features, we design the invoice data so it can be sent to an accredited e-invoicing provider without rebuilding the system."}, {"heading": "Booking and service platforms in Dubai", "content": "For Fix It Bilal, a home maintenance company in Dubai, we built a booking platform with upfront prices for each job, same-day emergency requests, customer reviews and booking through WhatsApp. The same pattern suits cleaning companies, clinics, salons, car services and holiday homes: customers choose a service and a time slot, pay or confirm, and staff see every booking in one dashboard."}],
    guideTitle: "Building Software for Dubai and the UAE: What to Plan For",
    guide: [
      { heading: "Bilingual products that rank", content: "UAE customers switch between Arabic and English. We build both languages with separate pages, right-to-left layouts and translated titles and descriptions, so each version reads naturally and can rank in Google on its own." },
      { heading: "UAE data protection", content: "The UAE's federal Personal Data Protection Law applies to most businesses, and free zones such as DIFC and ADGM have their own data protection rules. We minimise personal data, document how it is processed and can host in UAE cloud regions when needed." },
      { heading: "Payments and VAT", content: "Customers expect cards, Apple Pay and buy-now-pay-later options such as Tabby and Tamara. Invoices and receipts need VAT shown correctly, and many companies now track corporate tax. We build checkout, invoicing and reports with these requirements in mind." },
      { heading: "WhatsApp and CRM integration", content: "Most UAE customers prefer WhatsApp to email. We connect websites, apps and internal systems to WhatsApp Business and CRMs such as Zoho, HubSpot and Salesforce, so enquiries, bookings and order updates reach the right person automatically." },
      { heading: "Time zone and working style", content: "Pakistan is one hour ahead of the UAE, so our working day lines up with yours. Calls, reviews and WhatsApp questions are answered the same day, and we can schedule in-person visits for larger projects." },
    ],
    metaTitle: "IT & Software Development Company in Dubai, UAE",
    h1Before: "IT & Software Development Company in",
    extraKeywords: ["it company dubai", "it company uae", "it company in dubai", "it companies in dubai", "it services company dubai"],
    caseStudyIds: ["horizone-invest", "alpha-ahead-real-estate", "rbo-accounting", "ygi-holiday-homes", "installmentguard", "whatsapp-business-api"],
    highlights: { tag: "Dubai Software", title: "What Dubai Businesses Ask Us to Build", cards: [
            {
                  icon: "🏗️",
                  title: "Trading & Distribution",
                  text: "Stock, orders and customer credit across branches and free zones."
            },
            {
                  icon: "🏘️",
                  title: "Property",
                  text: "CRM, listings and investor reporting for brokers and developers."
            },
            {
                  icon: "🛎️",
                  title: "Services",
                  text: "Booking, dispatch and payments for home-service and facilities companies."
            },
            {
                  icon: "🛍️",
                  title: "Retail",
                  text: "POS, loyalty and online stores connected to stock."
            }
      ] },
    servicesTitle: "Software We Build for Dubai Companies",
    services: [
          {
                icon: "🧾",
                title: "ERP & VAT-Ready Invoicing",
                text: "Inventory, sales and accounting systems with UAE VAT on every invoice, including Odoo setups.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "🏢",
                title: "Real Estate & Investor Portals",
                text: "Listings, investor dashboards and payment-plan tracking, as in our Horizone Invest platform."
          },
          {
                icon: "💳",
                title: "Installment & Collections",
                text: "Payment schedules, reminders and collection dashboards, building on our InstallmentGuard product."
          },
          {
                icon: "💬",
                title: "WhatsApp Business Automation",
                text: "Orders, bookings and support handled on the WhatsApp Business API, in Arabic and English.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          },
          {
                icon: "🚚",
                title: "Logistics & Trading Systems",
                text: "Shipment, warehouse and distributor tools for trading companies in Jebel Ali, Deira and Al Quoz."
          },
          {
                icon: "👩‍💻",
                title: "Dedicated Developers",
                text: "Engineers who work Gulf hours inside your team, billed monthly in AED or USD.",
                href: "/hire-dedicated-developers/",
                linkLabel: "Hire Developers"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in AED, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in AED", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in AED", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in AED", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [ {"question": "Do you have staff in Dubai?", "answer": "No. Our team works from our office in Rawalpindi, Pakistan, which is one hour ahead of the UAE, so meetings and WhatsApp replies happen during your normal working day. Contracts, invoices and fixed prices are in AED or USD."}, { question: "Can your software handle UAE VAT?", answer: "Yes. We build invoicing and accounting modules that apply UAE VAT, produce tax invoices with your TRN and export the reports your accountant needs, or we configure Odoo to do the same." }, { question: "Do you work with free zone companies?", answer: "Yes. We work with mainland and free zone companies across Dubai, invoice in AED or USD and sign contracts that assign all intellectual property to your company." }, {"question": "Which is the best software development company in Dubai?", "answer": "It depends on your project and budget. Compare companies on live work similar to yours, a written fixed price, who owns the code and how support works after launch. We are happy to be compared on those points and offer a free scoping call."}, {"question": "Do you work with companies across the UAE?", "answer": "Yes. We serve Dubai, Abu Dhabi, Sharjah, Ajman and the Northern Emirates remotely, with full overlap with UAE working hours and pricing in AED or USD."}, {"question": "How do I hire a software development company in Dubai?", "answer": "Write down users, workflow and must-have features, shortlist three companies with live UAE projects, compare written fixed-price proposals, check NDA and code ownership, and start with a discovery phase or first milestone."}, {"question": "How long does it take to build custom software in Dubai?", "answer": "A first working version of a portal, booking system or internal tool usually takes six to ten weeks. A business website takes two to four weeks, and a mobile app eight to sixteen weeks. You see a working version every week, so you can test it with your team before launch."}, {"question": "Can you connect our software to UAE payment gateways and WhatsApp?", "answer": "Yes. We integrate Network International, Telr, PayTabs and Stripe for cards and Apple Pay, Tabby and Tamara for instalments, and the WhatsApp Business API for booking and order messages. Each integration is listed in the fixed-price scope."}],
  },
  "software-development-company-doha": {
    guideExtra: [{"heading": "An IT and software company for Qatar: what we cover", "content": "Businesses in Qatar searching for an IT company usually need one of three things: custom software such as a portal, CRM or booking system; a website or online store in Arabic and English; or help keeping existing systems running, including Google Workspace set-up and security, and integrations between your tools. DEVSYNX covers all three with one team, so a Doha company does not need separate vendors for the website, the app and the back-office system. We are an SECP-registered company working remotely from Rawalpindi, Pakistan, whose working day overlaps the Qatar business day, with weekly progress demos, fixed quotes per phase in QAR, and full ownership of the code and accounts handed to you at the end."}, {"heading": "Software Qatar businesses ask us to build", "content": "Typical projects for Doha companies include customer and supplier portals, CRM and sales tracking systems, booking platforms for clinics and service businesses, inventory and order systems for traders, and AI chat or voice assistants that answer customers in Arabic and English on WhatsApp and the website."}, {"heading": "Comparing software companies in Qatar", "content": "Ask to see live products, get a written scope and fixed price in QAR or USD, check who owns the code and how support works after launch, and meet the developers who will build your system. A short paid discovery phase is a low-risk way to test a new partner."}, {"heading": "Data protection in Qatar", "content": "Qatar’s Personal Data Privacy Protection Law applies to most systems that hold customer data. We collect only what is needed, encrypt data, control access by role and can host in a Gulf cloud region when required."}, {"heading": "Working with Doha from Pakistan", "content": "Pakistan is two hours ahead of Qatar, so our working day overlaps most of yours. You get video calls in Qatar working hours, WhatsApp for quick questions, a live preview link and a demo every week."}, {"heading": "Software product development for Qatar startups and companies", "content": "Many Qatar projects are new products rather than internal tools: a booking or ordering platform, a subscription service, a marketplace or a customer app. We build these as a focused first version with the one workflow that proves the idea, then add features in short cycles based on real users. You receive the web app, admin dashboard and mobile apps when needed, with hosting in your own cloud account and the full source code."}, {"heading": "AI development for Qatar businesses", "content": "The AI projects that pay back fastest are practical ones: an Arabic and English chatbot that answers customer questions from your own documents, automatic data entry from invoices and forms, call and WhatsApp assistants that book appointments, and dashboards that flag unusual sales or stock levels. We connect large language models to your existing systems, keep sensitive data in your own accounts and start with a small pilot before a wider rollout."}, {"heading": "Our Qatar work: Top Performance Qatar", "content": "For Top Performance Qatar, an automotive performance parts business, we built an online store and digital showroom with a Year-Make-Model fitment search so customers only see parts that fit their car, a dyno and workshop booking calendar, and checkout through local Qatari payment options including QPay, debit cards and Apple Pay. You can read the full case study in our client section."}, {"heading": "How to compare the top software companies in Qatar", "content": "Lists of top software companies in Qatar mix large system integrators, local agencies and remote development teams. To compare them fairly, send each one the same short brief and compare the written scope, the team that will actually build your system, live examples of similar work, how often you will see progress, who owns the code and cloud accounts, and the support plan after launch. Price matters, but a clear scope and process matter more."}],
    metaTitle: "Software Company in Qatar | Custom Software & IT",
    metaDescription: "IT and software company for Doha and Qatar: custom software, web and mobile apps, e-commerce and AI automation in Arabic and English. Fixed QAR pricing.",
    h1Before: "Software & IT Company for Custom Software in",
    extraKeywords: ["it company qatar", "it company in qatar", "software company qatar", "software company in qatar", "it company doha"],
    caseStudyIds: ["top-performance", "rbo-accounting", "devsynx-attendance-hr", "google-workspace-security", "entiix", "mizn-abayas"],
    highlights: { tag: "Qatar Software", title: "Software for Qatar's Contractors, Retailers and Service Firms", cards: [
            {
                  icon: "🏗️",
                  title: "Contractors",
                  text: "Workforce, site reports and equipment tracking."
            },
            {
                  icon: "🛍️",
                  title: "Retailers",
                  text: "Online stores, loyalty and stock across branches."
            },
            {
                  icon: "💼",
                  title: "Professional Services",
                  text: "Client portals, document handling and billing."
            },
            {
                  icon: "🏨",
                  title: "Hospitality",
                  text: "Booking, guest services and staff scheduling."
            }
      ] },
    servicesTitle: "Software We Build for Qatar Companies",
    services: [
          {
                icon: "👥",
                title: "HR, Attendance & Payroll",
                text: "Attendance by site, leave, overtime and payroll exports for contractors with large teams.",
                href: "/custom-software-development-company/",
                linkLabel: "Custom Software"
          },
          {
                icon: "🛒",
                title: "Retail & E-commerce Systems",
                text: "Stores, stock and order systems for Qatari retailers, building on our Top Performance work.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "📊",
                title: "Accounting & Reporting",
                text: "Finance dashboards and client portals for accounting and consulting firms."
          },
          {
                icon: "🔐",
                title: "Workspace Security",
                text: "Google Workspace and cloud security setups that protect company email and data."
          },
          {
                icon: "🌐",
                title: "Arabic & English Portals",
                text: "Customer and employee portals with right-to-left Arabic built in."
          },
          {
                icon: "🤖",
                title: "AI Assistants",
                text: "Chat and voice assistants that answer customers and staff in Arabic or English.",
                href: "/ai-automation-agency/",
                linkLabel: "AI Automation"
          }
    ],
    pricing: [
      ["Fixed-Scope Software Project", "3 – 12 Weeks", "Fixed price in QAR, paid per milestone", "Portals, internal tools, MVPs and integrations with a clear feature list"],
      ["Dedicated Developer", "Monthly, min. 1 month", "Flat monthly rate in QAR", "A full-time engineer working inside your team and tools"],
      ["Product Team", "Monthly, min. 3 months", "Monthly team rate in QAR", "Project manager, designer and engineers for an ongoing roadmap"],
      ["Support & Maintenance", "Ongoing", "Monthly retainer in QAR", "Monitoring, security updates, fixes and small improvements"],
    ],
    faqs: [{ question: "Can you build an attendance system for many work sites?", answer: "Yes. Staff check in with GPS or QR codes at each site, supervisors approve overtime and leave, and HR exports payroll-ready reports every month." }, { question: "Can you invoice a Qatari company in QAR?", answer: "Yes. We quote and invoice in QAR or USD, with milestone payments and full transfer of code and intellectual property." }, {"question": "Are you a software company located in Qatar?", "answer": "No. We are a remote team based in Pakistan serving Doha and Qatar businesses with daily overlap with Qatar working hours and pricing in QAR or USD."}, {"question": "How much does custom software development cost in Qatar?", "answer": "A focused web application or MVP usually costs about USD 535 to 1,800 and a mobile app about USD 700 to 2,500, depending on features. You receive a written fixed price after a free call."}, {"question": "Do you build AI solutions for companies in Qatar?", "answer": "Yes. We build Arabic and English chatbots trained on your own documents, document and invoice data extraction, WhatsApp and call assistants, and reporting dashboards, usually starting with a small pilot."}, {"question": "Have you worked with clients in Qatar?", "answer": "Yes. One example is Top Performance Qatar, for whom we built an automotive parts store with vehicle fitment search, dyno booking and local Qatari payment options. The case study is on our clients page."}],
  },

  /* ---------------- SEO pages ---------------- */
  "seo-services-lahore": {
    guideExtra: [{"heading": "Why businesses choose DEVSYNX as their SEO company in Lahore", "content": "DEVSYNX Private Limited is an SECP-registered company, so you get a written contract, proper invoices and a team rather than one freelancer. The same company builds websites and software, which means our developers fix speed, indexing and code problems directly instead of sending you a list of recommendations. You keep ownership of your website, Search Console, Analytics and Business Profile, plans are month to month after the first three months, and results are shown from your own Google accounts. For one education client, ProGenius Students, our technical SEO work brought 22,600 organic clicks and 139,000 impressions in 90 days."}, {"heading": "Your SEO expert in Lahore: who does the work", "content": "Every Lahore account has one SEO specialist who plans the keywords, checks rankings and writes your monthly report, and you speak to that person directly on WhatsApp. Technical fixes are made by our own developers and content is written by writers who research how Lahore customers search, in English and Roman Urdu. Our office is in Rawalpindi, so Lahore clients work with us over WhatsApp and video calls: a short update every week and a review call every month."}, {"heading": "How the free SEO audit works", "content": "Send us your website, your main service and the areas of Lahore you serve, using the form on this page or WhatsApp. Within one working day we reply with a short written audit: which of your pages Google has indexed, which searches you already appear for and at what position, your mobile speed, how your Google Business Profile compares with the three businesses above you in the map, and the five fixes that would make the biggest difference. You can use it yourself or ask us to do the work."}, {"heading": "Local SEO services in Lahore: getting into the map pack", "content": "For searches such as 'dentist in Johar Town' or 'bakery near me', Google shows a map with three businesses above the normal results, and most calls go to those three. Getting there depends on three things: how close the business is to the searcher, how relevant its Google Business Profile is to the search, and how well known it is through reviews, photos and mentions on other websites. You cannot move your shop, so we work on the other two: the right categories and services on your profile, a page for each area you really serve, a steady stream of genuine reviews, and the same name, address and phone number on every directory."}, {"heading": "How much SEO costs in Lahore and the rest of Pakistan", "content": "Prices in Pakistan range from low-cost freelancer packages that sell a fixed number of backlinks to agencies charging several hundred thousand rupees a month. The price on its own tells you little: ask what work is done each month, who does it, and how results will be measured. Our Lahore plans are fixed monthly fees: PKR 25,000 for local map SEO for one branch, PKR 45,000 for real estate or education SEO and PKR 75,000 for fashion and e-commerce stores, with the work list written in the proposal. We start with a free audit so you can see what needs fixing before you pay anything."}, {"heading": "What an SEO audit for a Lahore business covers", "content": "We check how Google sees your site: which pages are indexed, which searches you already appear for, page speed on mobile data, duplicate or thin pages, broken links and your Google Business Profile. You receive a short list of fixes ranked by impact, so the first month goes on the changes that move rankings fastest."}, {"heading": "Ranking in Lahore areas like Johar Town, Gulberg and DHA", "content": "People often search with an area, such as \"SEO service in Johar Town\" or \"clinic in DHA Lahore\". If you serve several areas, a Google Business Profile with the right service areas plus a page for each area you genuinely serve, with local details, photos and reviews, helps you appear in those searches without creating thin copy-paste pages."}, {"heading": "Choosing the best SEO expert or company in Lahore", "content": "Lahore has hundreds of people offering SEO, from students on freelance sites to large agencies. Ask each one to show Google Search Console screenshots from real clients, explain what they will do in the first month in writing, and tell you who owns the accounts. Be careful with anyone who promises the first position, sells hundreds of backlinks for a small fee, or will not show results. The best fit is the team that understands your customers in Lahore and can show a clear plan, not the one with the lowest price."}, {"heading": "What happens in the first 90 days", "content": "Month one: a technical audit, fixes to speed, indexing and page titles, a keyword map for the searches your customers use, and a cleaned-up Google Business Profile. Month two: new or improved pages for your main services and Lahore areas, a review request process and the first local links. Month three: articles that answer customer questions, more links and a review of which searches and pages now bring calls and WhatsApp messages. Most Lahore clients see Google Maps and long-tail searches move first, and competitive terms later."}, {"heading": "Monthly SEO packages in Lahore compared", "content": "The PKR 25,000 package suits one branch that needs Google Maps visibility in its part of Lahore. The PKR 45,000 package suits real estate projects, schools and academies that need several pages, technical fixes and local links. The PKR 75,000 package suits fashion and e-commerce stores with many collections and products. You can start on a smaller package and move up once enquiries grow, with no long lock-in contract."}],
    guideTitle: "SEO in Lahore: A Practical Plan for a Competitive City",
    guide: [
      { heading: "Pick the searches you can win first", content: "Lahore has the most competitive SEO market in Pakistan. Instead of chasing only the biggest keywords, we start with specific searches where you can reach page one in months, such as a service plus an area like Gulberg, DHA or Johar Town, then build toward broader terms." },
      { heading: "Fashion and retail stores need product SEO", content: "Lahore's clothing, lawn and bridal brands compete for seasonal searches. Collection pages for each season and category, product details, size guides and fast mobile pages help a store rank before the season peaks, not after." },
      { heading: "Education, health and real estate", content: "Schools, academies, clinics and housing projects are among the most searched local services in Lahore. Clear pages for each programme, treatment or project, with fees, timings and location, answer what people search and turn visits into enquiries." },
      { heading: "Links from Lahore and Pakistani websites", content: "Mentions on Pakistani news sites, directories, university and association pages and partner businesses carry weight for Lahore searches. We build these through outreach and genuine partnerships, never paid link networks." },
      { heading: "Speed on mobile data", content: "Most Lahore customers search on phones over mobile data. Slow sites lose both rankings and customers, so our developers fix page speed directly as part of the SEO work." },
    ],
    metaTitle: "SEO Services in Lahore | SEO Expert & Free Audit",
    metaDescription: "SEO company in Lahore: local SEO and Google Maps ranking, e-commerce and technical SEO by in-house SEO experts and developers. Free SEO audit, plans from PKR 25,000/month.",
    h1Before: "SEO Expert & SEO Services in",
    extraKeywords: ["seo company in lahore", "seo agency in lahore", "local seo services in lahore", "seo packages in lahore", "lahore seo", "seo expert in lahore", "seo expert lahore", "best seo expert in lahore", "seo specialist lahore"],
    caseStudyIds: ["progenius-students-seo", "topcustomboxes", "rankmora", "silayi-pret", "google-review-removal", "ustaad-ae"],
    keepFaqs: [0, 3],
    servicesTitle: "SEO Services for Lahore Businesses",
    services: [
          {
                icon: "👗",
                title: "Fashion Store SEO",
                text: "Collection and product pages for Lahore clothing brands that rank for searches like lawn suits and bridal wear, not only the brand name.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "📍",
                title: "Google Maps for Lahore Areas",
                text: "Google Business Profile, reviews and area pages so you appear in the map for Gulberg, DHA, Johar Town and Model Town searches."
          },
          {
                icon: "🏘️",
                title: "Real Estate & Housing SEO",
                text: "Project, plot and area guide pages for developers and dealers competing for property searches."
          },
          {
                icon: "🎓",
                title: "Schools & Academies",
                text: "Admission, course and campus pages that rank for parents and students searching in Lahore."
          },
          {
                icon: "✍️",
                title: "Urdu & English Content",
                text: "Articles and landing pages written for how people in Lahore actually search, in both languages."
          },
          {
                icon: "🤖",
                title: "AI Search Visibility",
                text: "Structure and schema so your business is named in ChatGPT and Google AI Overviews answers.",
                href: "/ai-seo-agency/",
                linkLabel: "AI SEO"
          }
    ],
    pricing: [
      ["Local Maps SEO (one Lahore branch)", "3 – 6 Months", "PKR 25,000 / mo", "Google Business Profile, reviews system, area pages for your part of Lahore, monthly ranking report"],
      ["Fashion & E-commerce SEO", "6 – 12 Months", "PKR 75,000 / mo", "Collection and product optimisation, schema, seasonal landing pages, 8 articles / mo"],
      ["Real Estate or Education SEO", "4 – 9 Months", "PKR 45,000 / mo", "Project or campus pages, technical fixes, 4 articles / mo, local backlinks"],
    ],
    highlights: {
      tag: "Local SEO Lahore",
      title: "Local SEO Services in Lahore: What Is Included",
      cards: [
        { icon: "📍", title: "Google Business Profile Set-Up", text: "The right primary and secondary categories, every service listed, a clear description, real photos and weekly posts, so Google understands exactly what you offer in Lahore." },
        { icon: "🗺", title: "Area Pages for Lahore", text: "A page for each part of the city you really serve, such as Gulberg, DHA, Johar Town, Model Town or Bahria Town, with directions, services and examples from that area." },
        { icon: "⭐", title: "Reviews Routine", text: "A short WhatsApp message your staff send after each visit or sale, and a reply to every review, so your rating and review count keep growing every month." },
        { icon: "📝", title: "Citations and NAP", text: "Your name, address and phone number made identical on directories, maps, social profiles and association listings, which Google uses to confirm you are a real local business." },
        { icon: "📊", title: "Map Ranking Checks", text: "We check where you appear in the map results from different points across Lahore, not only next to your shop, and focus work on the areas where you are missing." },
        { icon: "📞", title: "Calls and WhatsApp Tracked", text: "Calls, WhatsApp messages, direction requests and form enquiries from Google are counted each month, so you see the customers SEO brought, not only rankings." },
      ],
    },
    faqs: [
      { question: "Are you an SEO company or a freelancer?", answer: "We are an SEO company: DEVSYNX Private Limited, registered with the SECP. Your account has a named SEO specialist, with developers and writers on the same team, so work does not stop when one person is away." },
      { question: "Do you have an office in Lahore?", answer: "No. Our office is on Old Airport Road in Rawalpindi. Lahore clients work with us over WhatsApp and video calls, with weekly updates and a monthly review call, and everything is reported from your own Google accounts." },
      { question: "Will an SEO expert work on my account?", answer: "Yes. Your campaign is planned and reviewed by an experienced SEO specialist, technical fixes are made by our developers, and you speak directly with the person working on your account rather than a sales manager." },
      { question: "Why is SEO in Lahore so competitive?", answer: "Lahore has more searches for SEO and marketing services than any other Pakistani city, and many established agencies compete for them. Ranking needs a technically sound site, strong local signals and consistent content and links over several months." },
      { question: "Do you work with Lahore e-commerce stores?", answer: "Yes. We optimise category and product pages, fix technical issues on Shopify and WooCommerce, and build content that targets the product searches your customers use." }, {"question": "What does an SEO audit include?", "answer": "Indexing, page speed, mobile usability, duplicate and thin pages, broken links, keyword rankings and your Google Business Profile, with a ranked list of fixes. The first audit is free for Lahore businesses."}, {"question": "Can you help my business rank in Johar Town or DHA?", "answer": "Yes. We optimise your Google Business Profile for the areas you serve and create genuinely useful area pages where it makes sense, so you appear in searches that include those areas."}, {"question": "How do I choose the best SEO company in Lahore?", "answer": "Ask for Search Console results from real clients, a written plan for the first month and confirmation that you own all accounts. Avoid anyone who guarantees first position or sells cheap backlink packages."}, {"question": "What do you do in the first three months of SEO?", "answer": "Month one: audit, technical fixes, keyword map and Google Business Profile. Month two: service and area pages, reviews and first local links. Month three: articles, more links and a review of which searches bring enquiries."}],
  },
  "seo-services-karachi": {
    guideExtra: [{"heading": "What SEO costs a Karachi business, and what you should get for it", "content": "A one-branch clinic or shop does not need the same SEO budget as a national online store. For Karachi businesses our plans are PKR 25,000 a month for local SEO for a clinic or branch, PKR 45,000 for B2B suppliers and PKR 75,000 for national e-commerce. Whatever you pay, insist on three things in writing: the list of work done each month, access to your own Google Search Console and Analytics, and a report that shows calls and enquiries, not only keyword positions. Be wary of anyone who guarantees the first position on Google or sells links by the thousand, because those links can get a site penalised."}, {"heading": "Can ChatGPT and AI tools do SEO for you?", "content": "AI tools are useful for keyword ideas, first drafts and summarising data, and we use them in our own work. They cannot fix a slow website, set up your Google Business Profile, earn genuine reviews and links, or check what is really ranking in Karachi today. Content written entirely by AI without anyone checking facts, prices and local details also tends to read the same as every competitor's. We use AI to save time, and people who know your business to check and improve every page before it goes live."}, {"heading": "SEO or Google Ads for a Karachi business?", "content": "Google Ads brings calls from the first day but stops the moment the budget stops, and clicks in competitive Karachi categories such as real estate, education and home services get expensive. SEO takes three to six months to build but keeps bringing enquiries without paying per click. Most of our Karachi clients run ads for quick enquiries while SEO grows, then reduce ad spend as organic rankings take over."}, {"heading": "Urdu, Roman Urdu and English searches", "content": "Karachi customers search in English, Urdu and Roman Urdu, often mixing them, for example \"AC repair near me\" or \"sasta mobile Karachi\". We check which versions your customers actually use, then cover them in page titles, headings and FAQs, and add an Urdu page where the search volume justifies it."}, {"heading": "SEO expert or SEO company in Karachi?", "content": "A freelance SEO expert can be a good fit for a single small website with a tight budget. A company makes more sense when SEO needs technical fixes in the website code, new pages written every month, Google Business Profiles for several branches and reporting on leads. With DEVSYNX, a named SEO specialist runs your account and works with our developers and writers, so changes go live in days rather than waiting for a separate web agency."}, {"heading": "What our monthly SEO packages in Karachi include", "content": "The PKR 25,000 local package covers Google Business Profile management for each branch, review requests, area pages and a monthly report of calls and rankings. The PKR 45,000 B2B package adds product and capability pages, a technical audit, four articles a month and industry links. The PKR 75,000 e-commerce package covers category and product pages, schema, internal links, eight articles a month and link building. Every package starts with an audit and keyword map."}, {"heading": "How we report SEO results", "content": "Each month you receive a short report from Google Search Console and Analytics: which searches you appear for, average positions, clicks, and the calls, WhatsApp messages and form enquiries that came from Google. We list the work done and the plan for next month, so you can see what you are paying for."}, {"heading": "Your first 90 days of SEO in Karachi", "content": "Month one is groundwork: we fix technical problems that stop Google reading your site, set up Search Console and enquiry tracking, clean up your Google Business Profile and agree the 20 to 30 searches that matter most. Month two is pages: we rewrite your main service pages and add pages for the areas and products people actually search for, such as Clifton, DHA, Gulshan or the SITE industrial area. Month three is authority: listings on Pakistani directories, mentions from suppliers and partners, and a steady flow of Google reviews. By the end of the third month most Karachi clients see more impressions in Search Console and their first page-one searches for less competitive terms."}, {"heading": "What we need from you to start", "content": "Access to your website, your Google Business Profile and, if you have them, Search Console and Google Analytics. A list of your main services or products, the areas you serve, and the questions customers ask before they buy. Photos of your shop, office, team at work or products, because real photos help both Google Maps and the website. And one person on your side who can approve pages and reply to new reviews."}],
    guideTitle: "SEO in Karachi: How Businesses Win Page One",
    guide: [
      { heading: "Rank neighbourhood by neighbourhood", content: "Karachi is too big for one ranking. Someone searching in Clifton sees different map results from someone in Gulshan-e-Iqbal or North Nazimabad. We check where you appear across the areas you serve and add area pages or sections where you have real customers, so you are not invisible outside your own block." },
      { heading: "Category pages for Karachi's online stores", content: "Many of Pakistan's biggest online brands sell from Karachi. Collection and product pages with unique descriptions, size and fabric details, reviews and product schema rank for buyer searches across Pakistan, not just your brand name." },
      { heading: "B2B and industrial searches", content: "Exporters, distributors and manufacturers in SITE, Korangi and Port Qasim get enquiries from buyers searching for products and certifications. Product, capability and certification pages written for those searches bring serious leads from Pakistan and abroad." },
      { heading: "Reviews and Google Maps", content: "For clinics, restaurants, showrooms and service businesses, map results bring most of the calls. A complete Google Business Profile, regular photos and posts, and a steady flow of reviews from happy customers are often the quickest win." },
      { heading: "Measure enquiries, not only rankings", content: "We track calls, WhatsApp clicks, forms and orders from Google, so you can see which pages bring Karachi customers and where to invest next." },
    ],
    metaTitle: "SEO Services in Karachi | SEO Expert & Free Audit",
    h1Before: "SEO Expert & SEO Services in",
    extraKeywords: ["seo expert in karachi", "seo expert karachi", "seo specialist karachi"],
    caseStudyIds: ["productboxeswholesale", "acutepharmacy", "ustaad-ae", "rankmora", "google-review-removal", "scale-with-ads"],
    keepFaqs: [0, 1],
    servicesTitle: "SEO Services for Karachi Companies",
    services: [
          {
                icon: "🏭",
                title: "B2B & Industrial SEO",
                text: "Product and capability pages for manufacturers and suppliers in SITE, Korangi and Port Qasim that buyers find on Google."
          },
          {
                icon: "🏥",
                title: "Healthcare SEO",
                text: "Doctor, service and branch pages for hospitals, clinics and labs, written with care for medical searches."
          },
          {
                icon: "🗺️",
                title: "Area Pages for a Huge City",
                text: "Useful pages for Clifton, DHA, Gulshan, North Nazimabad and PECHS so you rank where your customers live."
          },
          {
                icon: "🚢",
                title: "Import, Export & Logistics",
                text: "Pages that rank for freight, clearing and wholesale supply searches from inside and outside Pakistan."
          },
          {
                icon: "⚙️",
                title: "Technical SEO",
                text: "Speed, crawlability, schema and site structure fixes for large sites with thousands of pages.",
                href: "/services/seo-services/",
                linkLabel: "SEO Services"
          },
          {
                icon: "🤖",
                title: "AI Search Visibility",
                text: "Make your company the answer when buyers ask ChatGPT or Google for suppliers in Karachi.",
                href: "/ai-seo-agency/",
                linkLabel: "AI SEO"
          }
    ],
    pricing: [
      ["Clinic or Branch Local SEO", "3 – 6 Months", "PKR 25,000 / mo", "Google Business Profile per branch, reviews, area pages, monthly calls and ranking report"],
      ["B2B Supplier SEO", "4 – 9 Months", "PKR 45,000 / mo", "Product and capability pages, technical audit, 4 articles / mo, industry backlinks"],
      ["National E-commerce SEO", "6 – 12 Months", "PKR 75,000 / mo", "Category and product optimisation, schema, internal linking, 8 articles / mo, link building"],
    ],
    highlights: {
      tag: "Karachi SEO Strategy",
      title: "How We Approach SEO for Karachi Businesses",
      cards: [
        { icon: "🗺️", title: "A Big City Needs Area Pages", text: "Customers in Clifton rarely travel to North Nazimabad. We map which areas you serve and give each a useful page and Google Business Profile support." },
        { icon: "🏭", title: "B2B & Industrial SEO", text: "Suppliers, manufacturers and distributors rank for product and specification searches that bring trade enquiries, not just retail traffic." },
        { icon: "🩺", title: "Healthcare & Professional Services", text: "Clinics, labs and firms rank for service-plus-area searches, with accurate contact details everywhere online." },
      ],
    },
    faqs: [
      { question: "Will an SEO expert work on my account?", answer: "Yes. Your campaign is planned and reviewed by an experienced SEO specialist, technical fixes are made by our developers, and you speak directly with the person working on your account rather than a sales manager." },
      { question: "Can you help a B2B company in Karachi get enquiries from Google?", answer: "Yes. We target product, specification and supplier searches, build detailed product pages and add enquiry forms and WhatsApp contact so trade buyers can reach you quickly." },
      { question: "My business has several branches in Karachi. How do you handle that?", answer: "Each branch gets its own Google Business Profile and its own location page with accurate address, hours and phone number, all linked from a branch directory." }, {"question": "How long does SEO take for a Karachi business?", "answer": "Technical fixes and new pages usually show more impressions within a few weeks. Steady rankings and enquiries for competitive Karachi searches normally take three to six months."}, {"question": "Should I do SEO or Google Ads in Karachi?", "answer": "Ads bring enquiries immediately but cost money for every click; SEO takes months but keeps working. Many Karachi businesses run both at first, then shift budget to SEO as rankings grow."}, {"question": "Should I hire an SEO expert or an SEO company in Karachi?", "answer": "A freelancer can suit one small site on a tight budget. Choose a company when you need code fixes, monthly content, several branches on Google Maps and lead reporting. With us, a named SEO specialist runs your account with developers and writers behind them."}, {"question": "What do you report every month?", "answer": "Searches you appear for, positions, clicks, and the calls, WhatsApp messages and forms that came from Google, plus the work done and next month's plan."}, {"question": "What do you need from me to start SEO in Karachi?", "answer": "Access to your website and Google Business Profile, a list of your main services and the areas you serve, real photos of your business, and one person who can approve new pages. We set up Search Console and tracking for you if you do not have them."}],
  },

  "seo-services-pakistan": {
    guideExtra: [{"heading": "An SEO company, not a single freelancer", "content": "DEVSYNX Private Limited is an SECP-registered company based on Old Airport Road, Rawalpindi. That means a written contract, proper invoices for your accounts, and a team rather than one person: an SEO specialist plans and reviews your campaign, our own developers make the technical fixes, and writers produce the content. If someone is on leave, your work continues. You keep ownership of your website, Google Search Console, Analytics and Business Profile at all times, so you are never locked in."}, {"heading": "Top SEO companies in Pakistan: how to compare them", "content": "Lists of top SEO companies on directories such as Clutch, TechBehemoths and Sortlist are a useful starting point, but they rank agencies mainly by reviews and paid placement, not by results for businesses like yours. When you shortlist two or three companies, ask each one the same questions: can you show Search Console results for a real client, who will do the work each month, can your team change the website's code or only give advice, what exactly is in the monthly plan, and what happens if we stop after three months. Compare the written answers, not the sales pitch."}, {"heading": "SEO packages in Pakistan: what each level should include", "content": "Our packages are fixed monthly fees in PKR. Local SEO at PKR 25,000 covers one location: Google Business Profile, reviews routine, local citations, area pages and a monthly report. Business SEO at PKR 45,000 adds a full technical audit and fixes, a keyword map for your services and four articles a month with link building. E-commerce or national SEO at PKR 75,000 covers category and product pages, structured data, internal linking, eight articles a month and outreach. Whichever level you choose, the proposal lists the work for each month in writing."}, {"heading": "SEO for Pakistani companies selling abroad", "content": "Many Pakistani businesses, from software houses to textile and instrument exporters, want customers in the UK, Europe, the US or the Gulf. Ranking abroad needs English pages written for those buyers, the right country targeting, a fast and credible website and mentions on international directories. We run SEO for clients outside Pakistan too, including a UK bakery brand, an Irish online doctor service and a US online pharmacy, so we know what foreign buyers expect to see before they send an enquiry."}, {"heading": "Choosing an SEO company in Pakistan", "content": "Look for a company that shows real Search Console results, explains in writing what it will do each month, fixes technical problems in your website's code rather than only giving advice, and keeps your Google accounts in your name. Ask how it builds links: articles and mentions on real Pakistani websites are safe, while packages of hundreds of cheap links can get a site penalised."}, {"heading": "SEO for Pakistani businesses selling abroad", "content": "Exporters, software companies and service firms in Pakistan often want customers in the Gulf, UK or US. That needs English pages written for those buyers, separate pages for each target country where it makes sense, fast hosting for foreign visitors and links from websites in those markets. We set these campaigns up separately from local Pakistani SEO, because the searches, competitors and buyers are different."}, {"heading": "SEO and Google Ads together", "content": "Google Ads bring enquiries from the first week but stop when the budget stops. SEO takes three to six months but keeps bringing visitors without paying per click. Many of our clients run a small Google Ads campaign while SEO builds up, then reduce ad spend on searches where they rank on page one. Ad data also shows which keywords convert, so SEO can focus on them."}, {"heading": "What our monthly SEO report shows", "content": "Every month you see the searches your website appears for, average positions, clicks from Google, and the calls, WhatsApp messages and form enquiries those visits produced. The report also lists the work completed and the plan for the next month."}, {"heading": "Ranking in several Pakistani cities without duplicate pages", "content": "Businesses that serve Lahore, Karachi, Islamabad and other cities often copy one page and change the city name. Google treats these as near-duplicates and usually ranks none of them. A city page works when it has something true and specific to that city: the branch address or delivery area, local prices or delivery times, projects or customers there, and the questions people in that city ask. Where you have nothing specific to say about a city, one strong national page usually ranks better than a thin city page."}, {"heading": "Which searches to target first", "content": "We start with searches that show someone ready to buy or enquire, such as a service plus a city, \"price in Pakistan\" or \"near me\", rather than broad informational terms. We use your own Search Console data to find searches where you already appear on page two, because those move to page one fastest. Broad national terms come later, once the site has authority from the easier wins."}, {"heading": "SEO by industry in Pakistan", "content": "What ranks depends on the business. Schools, academies and tutoring services need a page for each course, class and city, with admission details that answer parents' questions; our work for ProGenius Students follows this pattern. Online stores need category pages that match how people search, product schema and fast mobile pages, as with the packaging stores we optimise. Clinics, labs and pharmacies need doctor and service pages, opening hours and reviews on Google Maps. Manufacturers and exporters need product and capability pages in English that buyers abroad can find. We plan the keyword list around the searches that bring paying customers in your sector, not the ones with the biggest numbers."}, {"heading": "An SEO agency in Pakistan with its own developers", "content": "Many SEO problems in Pakistan are technical: slow WordPress themes, pages Google cannot index, duplicate city pages and broken mobile layouts. Because DEVSYNX is a software house, our developers fix these in the code instead of sending you a list of issues to pass to someone else. That usually means faster fixes, fewer delays between agencies, and new pages that go live and get indexed within days."}],
    guideTitle: "SEO in Pakistan: What Works for Local and National Brands",
    guide: [
      { heading: "City searches versus national searches", content: "A clinic in Lahore and an online clothing brand selling across Pakistan need very different SEO. Local businesses win with Google Maps, area pages and reviews; national brands win with category pages, product content and links from Pakistani publications. We start by deciding which game you are playing." },
      { heading: "Urdu, Roman Urdu and English", content: "Many Pakistanis search in a mix of English and Roman Urdu, and some in Urdu script. We research the exact words your customers use and reflect them naturally in titles, headings and content, rather than relying only on English keywords." },
      { heading: "Mobile speed on 4G", content: "Most searches in Pakistan happen on phones over mobile data. Slow pages lose both rankings and customers, so our developers fix page speed, images and hosting as part of the SEO work." },
      { heading: "E-commerce SEO for Pakistani stores", content: "Online stores compete on collections, product pages and seasonal searches around Eid, lawn launches and 11.11. Unique product descriptions, structured data and fast mobile pages help stores rank before demand peaks." },
      { heading: "Links from Pakistani websites", content: "Mentions on Pakistani news sites, business directories, universities and partner businesses carry weight for Pakistani searches. We earn these through outreach and real partnerships, never paid link networks that can harm your site." },
    ],
    metaTitle: "SEO Company in Pakistan | SEO Services & Packages",
    h1Before: "SEO Company & SEO Services in",
    extraKeywords: ["seo company in pakistan", "best seo company in pakistan", "top seo companies in pakistan", "seo packages in pakistan", "seo expert in pakistan", "seo expert pakistan", "best seo expert in pakistan", "seo specialist pakistan"],
    faqs: [
      { question: "What are the top SEO companies in Pakistan?", answer: "Directories such as Clutch and TechBehemoths publish lists, ranked mostly by client reviews. The right company for you is one that can show real Search Console results for businesses like yours, has developers who can fix your website, and puts the monthly work and contract terms in writing." },
      { question: "Can you do SEO for a business that serves all of Pakistan?", answer: "Yes. National SEO focuses on service and category pages that rank across the country, supported by city pages for your biggest markets, technical fixes and links from Pakistani websites and directories." },
      { question: "Do you also optimise for Urdu searches?", answer: "Yes. Where your customers search in Urdu or Roman Urdu, we add pages and content for those searches alongside English, so you appear for the way people actually type." },
      { question: "Will an SEO expert work on my account?", answer: "Yes. Your campaign is planned and reviewed by an experienced SEO specialist, technical fixes are made by our developers, and you speak directly with the person working on your account rather than a sales manager." }, {"question": "How do I choose an SEO company in Pakistan?", "answer": "Choose one that shows real Search Console results, gives a written monthly plan, fixes technical issues in your site's code, builds links from real websites and keeps your Google accounts in your name."}, {"question": "Can you do SEO for customers outside Pakistan?", "answer": "Yes. We run separate campaigns for the Gulf, UK and US with English pages for those buyers, country pages where useful, fast hosting and links from websites in those markets."}, {"question": "How many cities can one website rank in?", "answer": "As many as you genuinely serve, as long as each city page has real, specific content: a branch or delivery area, local projects, prices or delivery times. Copied city pages with only the name changed usually do not rank, so we only build city pages where there is something true to say."}, {"question": "Are you an SEO agency or freelancers?", "answer": "We are an SEO agency inside a software house in Rawalpindi, with SEO specialists, content writers and developers on one team. One SEO lead owns your account and reports to you every month."}],
  },

  /* ---------------- Digital marketing pages ---------------- */
  "digital-marketing-agency-lahore": {
    guideExtra: [{"heading": "TikTok marketing for Lahore brands", "content": "TikTok reaches young Lahore audiences that Facebook increasingly misses, especially for fashion, food, beauty, education and events. What works is short, natural video: behind-the-scenes, try-ons, quick tips and customer reactions, filmed on a phone rather than polished ads. We plan content around your sales calendar, run TikTok ads to people in Lahore who match your customers, and track orders and WhatsApp messages from TikTok so you know whether it pays."}, {"heading": "Marketing for Johar Town, Gulberg and DHA businesses", "content": "Many Lahore businesses serve a few nearby areas: a clinic in Johar Town, a restaurant in Gulberg or a salon in DHA. For them, area-targeted ads, a strong Google Business Profile with reviews and photos, and Instagram content about the neighbourhood bring more customers than city-wide campaigns. We set the targeting radius around your location and report enquiries by area."}],
    guideTitle: "Digital Marketing in Lahore: What Works in 2026",
    guide: [
      { heading: "Lahore runs on seasons", content: "Lawn launches, Eid, wedding season and back-to-school periods drive most of the year's demand for fashion, food, events and education brands. We plan creatives and budgets weeks ahead, so campaigns are ready before costs rise." },
      { heading: "Instagram and TikTok for discovery", content: "Lahore's fashion, beauty and restaurant brands win attention with short videos and strong offers. We test several creative hooks each month and move budget to the ones that bring messages and orders, not just views." },
      { heading: "Google search for services", content: "For clinics, schools, real estate and home services, people search on Google and Maps first. Search ads and local SEO capture those high-intent customers in areas like Gulberg, DHA, Johar Town and Bahria Town." },
      { heading: "WhatsApp is where sales happen", content: "Most Lahore customers ask questions on WhatsApp before buying. Click-to-WhatsApp ads, quick replies and same-day follow-up turn more ad clicks into orders and bookings." },
      { heading: "Track orders, not likes", content: "For cash-on-delivery brands, the number that matters is delivered orders. We connect ads, the website and order confirmation so campaigns are judged by real sales." },
    ],
    caseStudyIds: ["silayi-pret", "luxora-women", "mizn-abayas", "glitchy-digital-marketing", "motion-graphic-explainers", "ai-video-production"],
    keepFaqs: [0, 2],
    servicesTitle: "Digital Marketing for Lahore Brands",
    services: [
          {
                icon: "🛍️",
                title: "Sale & Launch Ads",
                text: "Meta and TikTok campaigns planned around Eid, wedding season and 11.11 sales, with budgets that scale on launch day."
          },
          {
                icon: "📦",
                title: "COD Order Quality",
                text: "Pixel and server-side tracking that optimises for confirmed, delivered orders instead of fake COD orders."
          },
          {
                icon: "🎬",
                title: "Reels & TikTok Creatives",
                text: "Short videos and UGC-style ads made for Lahore audiences, refreshed every week."
          },
          {
                icon: "🧑‍🤝‍🧑",
                title: "Influencer Campaigns",
                text: "Matching brands with Lahore creators, tracking codes and measuring the sales each one brings."
          },
          {
                icon: "💬",
                title: "WhatsApp Marketing",
                text: "Broadcasts, abandoned-cart reminders and order confirmations through the WhatsApp Business API."
          },
          {
                icon: "🛒",
                title: "Catalogue & Shopping Ads",
                text: "Product feeds for Meta catalogue and Google Shopping campaigns from your Shopify store.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          }
    ],
    pricing: [
      ["Starter: Meta Ads for a Lahore brand", "Monthly", "PKR 25,000 / mo", "Meta Ads, pixel & CAPI setup, 8 creatives / mo, weekly report"],
      ["Growth: Meta + TikTok + Google", "Monthly", "PKR 45,000 / mo", "Three platforms, Reels and TikTok creatives, landing page tests, 16 creatives / mo"],
      ["Scale: fashion & e-commerce", "Monthly", "PKR 75,000 / mo", "Catalogue and Shopping campaigns, COD quality tracking, retention flows, CRO"],
    ],
    highlights: {
      tag: "Lahore Campaigns",
      title: "Campaigns That Work for Lahore Brands",
      cards: [
        { icon: "🛍️", title: "Sale & Launch Campaigns", text: "Teaser, launch and last-chance phases for Eid, wedding season and new collections, with creatives prepared in advance." },
        { icon: "📦", title: "COD Order Quality", text: "Optimising for confirmed and delivered orders, not just checkouts, so you stop paying for fake or returned COD orders." },
        { icon: "🎥", title: "Short-Form Video", text: "Reels and TikTok creatives filmed and edited for Lahore audiences, tested in small batches before scaling spend." },
      ],
    },
    faqs: [
      { question: "How much ad budget does a Lahore clothing brand need to start?", answer: "We usually suggest starting with PKR 3,000 to 10,000 a day in ad spend, paid to Meta or TikTok directly, on top of our management fee. We begin with a two-week test of creatives and audiences, then move budget to the ads that bring delivered orders, not just clicks." },
      { question: "How do you reduce fake COD orders from ads?", answer: "We send confirmed and delivered orders back to Meta through the Conversions API so the algorithm learns from real buyers, and we add order confirmation by WhatsApp or call before dispatch." },
      { question: "Can you run campaigns for a sale starting next week?", answer: "Usually yes, if tracking is already in place. We need access to your ad accounts, the product feed and the offer details; creatives can be produced within a few days." }, {"question": "Do you run TikTok ads for Lahore businesses?", "answer": "Yes. We plan TikTok content, run TikTok ads targeted to Lahore audiences and track orders and WhatsApp messages from TikTok alongside your other channels."}, {"question": "Can you target customers only in Johar Town or Gulberg?", "answer": "Yes. Google, Meta and TikTok ads can be targeted to a radius around your location or to specific areas, so your budget reaches customers who can actually visit you."}],
  },
  "digital-marketing-agency-karachi": {
    guideExtra: [{"heading": "How much a digital marketing agency in Karachi charges", "content": "In Karachi you will see three price levels. Freelancers often charge a few thousand rupees for a set number of posts or a one-off ad set-up. Small agencies usually charge a monthly retainer that covers social media management, ad management or SEO, and the advertising budget is paid to Meta or Google on top of that fee. Larger agencies charge more for strategy, shoots and a bigger team. Always check what the fee covers: how many posts and designs, whether ad spend is included, who writes the captions, and what report you get. Our Karachi plans start from PKR 25,000 a month, with the ad budget paid directly by you to Meta or Google so you can see every rupee spent."}, {"heading": "What we need from a Karachi business to start", "content": "To start, we ask for access to your Facebook and Instagram pages, your Google Business Profile and any existing ad accounts, plus your best-selling products or services, your delivery or service areas in Karachi, and your monthly ad budget. In the first week we audit what is already running, fix tracking so WhatsApp messages, calls and orders are counted, and agree a 30-day plan with you. You keep ownership of every account and page throughout, so nothing is lost if you ever change agency."}, {"heading": "The main types of digital marketing, and which a Karachi business needs", "content": "Digital marketing usually covers seven areas: search engine optimisation (SEO), paid search ads on Google, social media ads on Meta and TikTok, social media content and community management, email and WhatsApp marketing, content such as articles and videos, and analytics and conversion tracking. Few Karachi businesses need all seven at once. A clinic or service business usually starts with Google Search ads, its Google Business Profile and call tracking; an online store with Meta ads, a fast product site and WhatsApp follow-up; a B2B supplier with SEO for product pages and LinkedIn. We recommend a starting mix after looking at your margins, customers and current website."}, {"heading": "How to choose a digital marketing agency in Karachi", "content": "Karachi has hundreds of agencies, from freelancers to large teams. Ask each one for results from businesses like yours, shown inside the real ad or analytics accounts rather than as screenshots of likes and reach. Check that the ad accounts, pixel and page will be in your company's name, that the monthly fee is separate from ad spend, and that the report will show cost per enquiry or sale. Ask who will run your campaigns day to day, and how quickly they reply on WhatsApp. An agency that is clear on these points is usually also clear about what is and is not working."}, {"heading": "What a monthly digital marketing plan includes", "content": "A typical Karachi plan combines Google Ads for people already searching for your service, Meta ads on Facebook and Instagram to reach new customers, Google Business Profile updates and reviews, and a monthly report showing spend, enquiries and cost per enquiry. Ad budgets are paid directly to Google and Meta from your own accounts, separate from our management fee."}, {"heading": "Choosing a digital marketing agency in Karachi", "content": "Ask how the agency measures results: clicks and likes are easy to buy, enquiries and sales are what matter. Check that ad accounts are created in your name, that you can see the campaigns yourself, and that there is no long lock-in contract. Ask for examples of campaigns in your industry and what they cost per enquiry."}, {"heading": "Social media management for Karachi brands", "content": "Alongside ads, we can manage your Facebook and Instagram pages: a monthly content calendar, designed posts and short videos, captions in English and Roman Urdu, replies to comments and messages during working hours, and a monthly look at which posts brought messages or sales. You approve the calendar before anything is published, and your brand pages stay in your name."}, {"heading": "Google Ads for Karachi service businesses", "content": "For clinics, schools, repair services, property dealers and B2B suppliers, Google Search ads usually bring the most ready-to-buy enquiries, because the person is already searching for the service. We pick keywords by area and service, write ads that show prices or offers where you are comfortable sharing them, block searches that waste money, and send each call or form to the right person in your team."}, {"heading": "Your first month with us", "content": "In week one we check your current ad accounts, website, tracking and Google Business Profile, and agree a target such as cost per enquiry or orders per week. In week two the first campaigns go live with tracking in place. In weeks three and four we cut what is not working, test new ads and audiences, and send a short report showing spend, enquiries and what we will change next month."}],
    guideTitle: "Digital Marketing in Karachi: What Works in 2026",
    guide: [
      { heading: "Karachi is a WhatsApp-first market", content: "Most Karachi buyers message before they buy, whether it is a restaurant in Clifton, a clothing brand in Tariq Road or a clinic in Gulshan. We run click-to-WhatsApp campaigns with quick replies and saved catalogues, and track each conversation back to the ad that started it." },
      { heading: "Target by area and delivery zone", content: "Delivery costs and customer budgets differ between DHA, Clifton, PECHS, Gulshan-e-Iqbal, North Nazimabad and Korangi. We split campaigns by area so you can show different offers and avoid paying for clicks from places you do not deliver to." },
      { heading: "Plan around Karachi's sales calendar", content: "Ramadan and Eid, 11.11 and year-end sales bring the biggest spikes in demand and in ad costs. We build creatives and budgets weeks ahead, so campaigns are ready when competition and prices rise." },
      { heading: "Cash on delivery needs follow-up", content: "For e-commerce, cash-on-delivery orders that are never accepted cost money twice. We add order confirmation on WhatsApp, track delivered orders rather than placed orders and tune campaigns toward customers who actually pay." },
      { heading: "Combine ads with search", content: "Paid ads create demand quickly, while Google search and Maps capture people already looking for your service. Running both, with one tracking setup, shows which channel brings profitable Karachi customers." },
    ],
    metaTitle: "Digital Marketing Agency in Karachi | PKR 25k/mo",
    caseStudyIds: ["scale-with-ads", "seven-figure-studio", "zahh-beverages", "rebecca-minkoff", "million-dollar-funnels", "qualified-leads-x"],
    keepFaqs: [0, 2],
    servicesTitle: "Digital Marketing for Karachi Businesses",
    services: [
          {
                icon: "🎯",
                title: "Area-Targeted Lead Generation",
                text: "Google and Meta ads aimed at the Karachi areas you actually serve, with call tracking for every lead."
          },
          {
                icon: "🥤",
                title: "FMCG & Food Brand Campaigns",
                text: "Awareness and trial campaigns for food, beverage and consumer brands across Sindh and Pakistan."
          },
          {
                icon: "💼",
                title: "B2B & LinkedIn Ads",
                text: "Lead generation for suppliers, logistics and service companies selling to other businesses."
          },
          {
                icon: "🔎",
                title: "Google Search Ads",
                text: "High-intent search campaigns for clinics, schools, real estate and professional services."
          },
          {
                icon: "📊",
                title: "Tracking & Reporting",
                text: "GA4, conversion tracking and a weekly report that shows cost per lead and per sale."
          },
          {
                icon: "📝",
                title: "Landing Pages",
                text: "Fast pages built for each campaign, tested to raise the share of visitors who enquire.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          }
    ],
    pricing: [
      ["Starter: Google Search leads", "Monthly", "PKR 25,000 / mo", "Google Search Ads for your Karachi areas, call tracking, 8 ad variations / mo, weekly report"],
      ["Growth: Google + Meta + LinkedIn", "Monthly", "PKR 45,000 / mo", "Three platforms, landing page tests, 16 creatives / mo, CRM lead sync"],
      ["Scale: brand & e-commerce", "Monthly", "PKR 75,000 / mo", "Full-funnel ads, Shopping campaigns, server-side tracking, CRO, retention"],
    ],
    highlights: {
      tag: "Karachi Campaigns",
      title: "Campaigns That Work for Karachi Businesses",
      cards: [
        { icon: "🎯", title: "Area-Targeted Lead Generation", text: "Radius and area targeting so clinics, showrooms and service businesses only pay for leads they can actually serve." },
        { icon: "🥤", title: "FMCG & Food Brands", text: "Awareness and trial campaigns for consumer brands, like our work for ZAHH Beverages, measured against store and online sales." },
        { icon: "🏢", title: "B2B Lead Generation", text: "LinkedIn and Google Search campaigns for suppliers and service firms selling to other businesses." },
      ],
    },
    faqs: [ {"question": "Is your digital marketing team based in Karachi?", "answer": "No. Our office is in Rawalpindi and we work with Karachi businesses online, through WhatsApp, video calls and shared reports. Ads, social media and SEO are all managed remotely, which is how most Karachi brands already work with agencies."}, 
      { question: "Which Karachi businesses do you run ads for?", answer: "Mostly retailers and clothing brands, food and beverage companies, clinics, real estate, education and B2B suppliers. Each gets campaigns built around its own goal, whether that is store orders, booked appointments or qualified leads." },
      { question: "Can you track which ads bring phone calls?", answer: "Yes. We set up call tracking numbers and WhatsApp click tracking for each campaign, so you can see which ad, keyword and Karachi area produced each call or chat, and stop paying for the ones that do not." },
      { question: "Do you run ads for B2B companies in Karachi?", answer: "Yes. For suppliers, logistics and service firms we combine Google Search ads for high-intent searches with LinkedIn ads aimed at job titles and industries, and send leads straight into your CRM or email." },
      { question: "Do you run B2B campaigns on LinkedIn?", answer: "Yes. For B2B companies we run LinkedIn and Google Search campaigns aimed at decision-makers, with lead forms connected to your CRM." },
      { question: "Can you target specific areas of Karachi?", answer: "Yes. Meta and Google both allow radius and location targeting, so campaigns can focus on the neighbourhoods you deliver to or serve." }, {"question": "How much does digital marketing cost in Karachi?", "answer": "Our management plans start at PKR 25,000, 45,000 or 75,000 a month depending on channels and scope. Ad spend is separate and paid directly to Google or Meta from your own accounts."}, {"question": "Will the ad accounts be in my name?", "answer": "Yes. Google Ads, Meta Business and Analytics accounts are created in your business name, and we work on them with access you can remove at any time."}, {"question": "Do you manage our Instagram and Facebook pages?", "answer": "Yes. We plan a monthly content calendar, design posts and short videos, publish after your approval and reply to comments and messages, alongside or without paid ads."}, {"question": "How soon will we see results from ads?", "answer": "Search and Meta campaigns usually bring the first enquiries within the first one to two weeks. The first month is used to find which ads, areas and audiences bring the lowest cost per enquiry, and results normally improve from the second month."}],
  },

  /* ---------------- Web development pages ---------------- */
  "web-development-lahore": {
    guideExtra: [{"heading": "Website developer in Lahore or a web development company?", "content": "A single website developer in Lahore can be cheaper for a small brochure site, but you depend on one person for design, coding, hosting, speed and fixes. A web development company gives you a designer, a developer and someone responsible for SEO and support, and the work continues if one person is away. Whichever you choose, insist on a written scope listing every page and feature, a fixed price, a staging link to review before launch, and the domain and hosting registered in your own name."}, {"heading": "How a website project runs with us", "content": "After a free call we send a fixed quote in PKR, design the key pages in Figma for your feedback, then build the site with a live preview link you can check at any time. Before launch we test speed and forms on real phones, connect Google Search Console and Analytics, and set up redirects if you are replacing an old site. Most Lahore business websites go live in two to four weeks."}, {"heading": "What you own at the end", "content": "The domain, hosting account, website files and admin logins are in your name. You can keep us on a monthly care plan for updates and backups, move to another developer or manage the site yourself, with nothing locked to us."}, {"heading": "What our website development services in Lahore include", "content": "Every project covers the full job rather than only the code: a short brief about your customers and services, page structure and wording, design of the key pages, development, contact forms that reach your inbox and WhatsApp, basic on-page SEO (titles, descriptions, headings and a sitemap), Google Analytics and Search Console, and a speed check on mobile data. If you do not have photos or copy ready, we help write the pages in plain English or Urdu and suggest what pictures to take."}, {"heading": "WordPress, Shopify or a custom website?", "content": "WordPress suits company websites, schools and clinics that publish news and want to edit pages themselves. Shopify suits clothing and retail brands that want a reliable store with little maintenance. A custom Next.js website suits businesses that need very fast pages, unusual features such as booking, quotes or dealer portals, or a site that connects to their own software. We recommend one after hearing what you sell and who updates the site, and we explain the running costs of each before you decide."}, {"heading": "Choosing a website development company in Lahore", "content": "Lahore has a large number of web developers, so compare more than price. Open a few websites each company built on your own phone and see how quickly they load. Ask whether the domain, hosting and admin logins will be in your name, whether the quote is fixed in writing, and who you contact after launch when something needs changing. A company that also handles SEO and Google Business Profile saves you from coordinating several people when you want the site to bring enquiries."}, {"heading": "Web applications and portals for Lahore companies", "content": "Some Lahore businesses need more than a public website: a dealer or distributor portal where orders and payments are tracked, a client login for documents and invoices, an admissions portal for a school, or an internal dashboard that replaces spreadsheets. We build these on the same codebase as the website, with role-based logins and an admin panel your team uses every day. Our own HR system, with facial-recognition attendance, leave and payroll, is built this way and runs daily, so you can see a working example before you decide."}, {"heading": "Website hosting, security and backups", "content": "A website is only as good as the hosting behind it. We set up fast hosting with SSL, daily backups and uptime monitoring, keep WordPress, plugins and frameworks updated, and fix problems before they cost you enquiries. The hosting account and domain are registered in your name, and if you already have hosting we can work with it or move the site without downtime."}],
    h1Before: "Website Development Company in",
    guideTitle: "Website Development in Lahore: A Practical Guide",
    guide: [
      { heading: "Fashion and retail stores that sell in season", content: "Lahore's lawn, bridal and pret brands make much of their revenue in a few weeks around each season and Eid. A store needs collections ready before launch day, product pages with fabric and size details, fast mobile pages and checkout with cash on delivery and order confirmation." },
      { heading: "Real estate and housing projects", content: "Developers and dealers around DHA, Bahria Town and the Raiwind Road corridor need project pages, plot availability, payment plans and lead forms that route enquiries to the right agent quickly." },
      { heading: "Schools, colleges and academies", content: "Lahore has hundreds of private schools and academies competing for admissions. Clear programme pages, fee information, online admission forms and a fast mobile site make a real difference during admission season." },
      { heading: "Clinics and healthcare", content: "Doctors and clinics in Gulberg, Model Town and Johar Town need appointment booking, doctor profiles and treatment pages that answer patients' questions in Urdu and English." },
      { heading: "Show up when Lahore searches", content: "Many searches include an area, such as Gulberg, Johar Town or DHA. Service pages that mention the areas you serve, a linked Google Business Profile and fast load times help you appear for those local searches." },
    ],
    metaTitle: "Website Development Company in Lahore",
    extraKeywords: ["web designer in lahore", "web designer lahore", "website designer lahore"],
    caseStudyIds: ["silayi-pret", "luxora-women", "mizn-abayas", "zahh-beverages", "doughi", "studio-pink-designs"],
    keepFaqs: [0, 3],
    servicesTitle: "Web Development for Lahore Businesses",
    services: [
          {
                icon: "👗",
                title: "Fashion & Lawn Stores",
                text: "Shopify stores with size guides, lookbooks, COD confirmation and courier booking for Lahore labels.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🍽️",
                title: "Restaurant & Café Websites",
                text: "Menus, online ordering, table booking and delivery zones across Lahore."
          },
          {
                icon: "🏘️",
                title: "Real Estate Project Sites",
                text: "Project pages, payment plans, plot maps and lead forms for developers and dealers."
          },
          {
                icon: "🏫",
                title: "School & Academy Websites",
                text: "Admissions, fee information, results and notices in English and Urdu."
          },
          {
                icon: "⚡",
                title: "Speed for Pakistani Networks",
                text: "Pages that load fast on 4G with image compression and caching."
          },
          {
                icon: "🔧",
                title: "Website Care",
                text: "Updates, backups, security and content edits every month."
          }
    ],
    pricing: [
      ["Restaurant or Clinic Website", "2 – 3 Weeks", "PKR 35,000 – 70,000", "Custom design, menu or services, booking, WhatsApp and Google Maps"],
      ["Fashion Store (Shopify)", "3 – 5 Weeks", "PKR 60,000 – 200,000", "Collections, size charts, JazzCash / Easypaisa / cards, courier integration"],
      ["Real Estate or School Portal", "4 – 10 Weeks", "PKR 150,000 – 500,000", "Project or student portal, admin panel, leads or admissions, payments"],
      ["Website Care Plan", "Ongoing", "From PKR 25,000 / mo", "Hosting management, updates, backups, uptime monitoring, content edits"],
    ],
    highlights: {
      tag: "Lahore Websites",
      title: "Websites We Build for Lahore Businesses",
      cards: [
        { icon: "🛍️", title: "Fashion Stores", text: "Lookbook-style collection pages, size guides, wishlist and fast checkout with COD and card payments." },
        { icon: "🍽️", title: "Restaurant & Café Sites", text: "Menus that are easy to update, table reservations, delivery ordering and Google Maps integration." },
        { icon: "🏢", title: "Corporate & Real Estate Sites", text: "Project pages, brochure downloads, lead forms connected to your CRM and fast loading on mobile data." },
      ],
    },
    faqs: [ {"question": "How long does it take to build a website for a Lahore business?", "answer": "A company website of 5 to 10 pages usually takes two to four weeks from approved content, and an online store four to eight weeks depending on products, payments and courier integration."}, 
      { question: "Can my website take orders on WhatsApp?", answer: "Yes. We add WhatsApp order and enquiry buttons that send the product, size and customer details as a ready-made message, and we can connect the WhatsApp Business API for automatic confirmations." },
      { question: "Can you redesign our existing website without losing Google rankings?", answer: "Yes. We keep URLs where possible, set up 301 redirects for any that change, carry over titles and content that already rank, and check Search Console after launch." },
      { question: "Will I be able to update the website myself?", answer: "Yes. We set up an easy content editor (WordPress, Shopify or a headless CMS) and show your team how to update pages, products and blog posts." }, {"question": "How much does website development cost in Lahore?", "answer": "A business website costs about PKR 35,000 to 70,000, a larger site with a CMS PKR 70,000 to 120,000, an online store PKR 60,000 to 200,000 and a custom web application from PKR 150,000. You receive a written fixed price after a free call."}, {"question": "Can you build a website in Urdu and English?", "answer": "Yes. We build bilingual websites with an Urdu version that reads right to left, proper Urdu fonts and a language switch, so each page can be found in Google in both languages."}, {"question": "Do you work with clients in Lahore?", "answer": "Yes. Most Lahore projects run over video calls and WhatsApp with a live preview link you can check at any time, and you are welcome to visit our office in Rawalpindi."}, {"question": "How long does website development take in Lahore?", "answer": "A company website usually takes two to four weeks, an online store three to six weeks, and a web portal with logins and an admin panel six weeks or more. You get the timeline in writing with the fixed price before work starts."}, {"question": "Do you build web portals and dashboards as well as websites?", "answer": "Yes. We build dealer and client portals, admissions and booking systems, and internal dashboards with role-based logins, either together with your website or on their own."}],
  },
  "web-development-karachi": {
    guideExtra: [{"heading": "What a web development company does for a Karachi business", "content": "A web development company plans, designs, builds and looks after your website as one job. For a Karachi business that usually means five things: deciding which pages your customers need before they will call you, designing them for a phone screen, writing the code, connecting the site to WhatsApp, couriers, payments or your stock system, and setting it up so Google can find and understand it. You should finish with a working site, every login in your own name, and a person to contact when something needs changing. If a quote covers only design, or only installing a theme, ask who will do the rest."}, {"heading": "Website, online store or portal: which one do you need?", "content": "Choose by what the visitor has to do.\n• If they need to check that you are genuine and then call, a company website is enough. This suits clinics, law firms, contractors and schools.\n• If they should order and pay without talking to you, you need an online store, with delivery charges by area, order confirmation and stock control.\n• If existing customers keep calling for the same information, such as shipment status, invoices or test reports, a login portal saves your staff the most time.\nMany companies need the first now and one of the others later. Tell us at the start, so the first site is built in a way that lets us add the store or portal without starting again."}, {"heading": "Taking over a website another developer left unfinished", "content": "Karachi businesses often come to a new developer with a site that is half built, or with a developer who no longer answers. Before paying for a rebuild, find out what you actually control. Check whose name the domain is registered in, who can log in to the hosting, and whether you have the admin password and the files. If you have those, the site can often be finished or repaired. If the domain is in someone else's name, sort that out first, because nothing else is safe until you own it. We review the existing site, tell you in writing what can be kept, and quote for finishing it and for rebuilding it, so you can compare both."}, {"heading": "How to choose a website development company in Karachi", "content": "Ask to see three live websites the company built for businesses like yours and open them on your phone. Check who will own the domain, hosting and code, whether the price is fixed in writing, how long the site takes to build and what happens if you need changes after launch. A company that asks about your customers and enquiries before talking about design is usually a good sign."}, {"heading": "What a website costs in Karachi", "content": "With DEVSYNX, a business website of 5 to 10 pages costs about PKR 35,000 to 70,000, a larger site with a CMS PKR 70,000 to 120,000, an online store PKR 60,000 to 200,000 and a custom web application PKR 150,000 to 500,000. The price depends on pages, features, languages and integrations, and you get a written fixed quote after a free call."}, {"heading": "E-commerce website development in Karachi", "content": "Karachi online stores live or die on delivery and cash on delivery. We build Shopify, WooCommerce and custom Next.js stores with order confirmation by WhatsApp or SMS before dispatch, booking with local couriers, COD reconciliation, JazzCash, Easypaisa and card payments, and stock that stays in sync with your shop or warehouse. Product pages are written and structured so they can rank on Google for the exact products people search for."}, {"heading": "Freelance web developer or web development company?", "content": "A freelancer can be a good fit for a small, simple website. A web development company makes more sense when you need design, development, testing and SEO handled together, a written contract and price, and someone to call when the developer is unavailable. With us you get a project manager, a designer and developers on one team, a live preview link throughout, and support after launch."}, {"heading": "Website maintenance and support after launch", "content": "A website needs care after it goes live: software and plugin updates, security checks, backups, broken form checks and small content changes. Our monthly care plans start from PKR 25,000 a month and cover updates, daily or weekly backups, uptime monitoring and a set amount of edit time. If you prefer, we hand everything over at launch and you can call us only when you need a change."}, {"heading": "Speed and Core Web Vitals", "content": "Slow pages lose customers, especially on mobile data, and Google uses page experience as a signal. We compress and resize images, load only the code each page needs, choose hosting with servers close to your visitors and check every page against Google's Core Web Vitals before launch. For existing Karachi websites that feel slow, we can audit the site and fix the main causes without a full rebuild."}],
    h1Before: "Website Development Company in",
    guideTitle: "Website Development in Karachi: What to Get Right",
    guide: [
      { heading: "Built for Karachi's mobile shoppers", content: "Most Karachi customers find businesses on their phones, often on mobile data while commuting. Pages need to load in a couple of seconds, show prices and contact options without scrolling, and open WhatsApp in one tap." },
      { heading: "Online stores that survive sale days", content: "Karachi brands run big promotions around Eid, 11.11 and year-end sales. Stores need hosting and checkout that cope with traffic spikes, inventory that updates in real time, and order confirmation for cash on delivery to reduce fake orders." },
      { heading: "Courier and payment integrations", content: "We connect stores to Karachi-based and national couriers such as TCS, Leopards, PostEx and Trax, and to JazzCash, Easypaisa and card gateways, so orders, tracking numbers and payments flow without manual entry." },
      { heading: "B2B websites for traders and manufacturers", content: "Distributors and manufacturers in SITE, Korangi and Port Qasim need product catalogues, dealer enquiry forms and export-ready English pages rather than a basic brochure site." },
      { heading: "Ranking in Karachi searches", content: "Searchers often add an area, such as Clifton, DHA, Gulshan or Saddar. Clear service pages, a Google Business Profile linked to your site and fast load times help you appear for those local searches." },
    ],
    metaTitle: "Web Development Company in Karachi | Websites",
    metaDescription: "Web development company for Karachi businesses: company websites from PKR 35,000, online stores with COD and courier booking, and customer portals. Written fixed price.",
    extraKeywords: ["web designer karachi", "web designer in karachi", "website designer karachi"],
    caseStudyIds: ["nw-canvas", "rbo-accounting", "smart-links-cabling", "zahh-beverages", "orvex-booths", "alpha-ahead-real-estate"],
    keepFaqs: [0, 3],
    servicesTitle: "Web Development for Karachi Companies",
    services: [
          {
                icon: "🏭",
                title: "Industrial & B2B Websites",
                text: "Product catalogues, specifications and RFQ forms for manufacturers and suppliers."
          },
          {
                icon: "⚖️",
                title: "Professional Services Sites",
                text: "Law, accounting and consulting websites built for trust and enquiries."
          },
          {
                icon: "🛒",
                title: "Retail & E-commerce",
                text: "Online stores for Karachi retailers with payments, courier booking and stock sync.",
                href: "/services/ecommerce-solutions/",
                linkLabel: "E-commerce"
          },
          {
                icon: "🚚",
                title: "Logistics & Client Portals",
                text: "Shipment tracking, document downloads and customer logins for logistics firms."
          },
          {
                icon: "💳",
                title: "Finance & Insurance Portals",
                text: "Secure application forms, document upload and customer dashboards."
          },
          {
                icon: "🌐",
                title: "Corporate Websites",
                text: "Multi-page company sites with careers, news and investor information.",
                href: "/services/custom-web-development/",
                linkLabel: "Web Development"
          }
    ],
    pricing: [
      ["Corporate or Professional Website", "2 – 3 Weeks", "PKR 35,000 – 70,000", "Custom design, services and team pages, contact and WhatsApp, on-page SEO"],
      ["B2B Catalogue or Retail Store", "3 – 5 Weeks", "PKR 60,000 – 200,000", "Product catalogue or Shopify / WooCommerce store, RFQ or payments, courier integration"],
      ["Logistics or Finance Portal", "4 – 10 Weeks", "PKR 150,000 – 500,000", "Customer logins, tracking or applications, document upload, admin panel and API"],
      ["Website Care Plan", "Ongoing", "From PKR 25,000 / mo", "Hosting management, updates, backups, uptime monitoring, content edits"],
    ],
    highlights: {
      tag: "Karachi Websites",
      title: "Websites We Build for Karachi Businesses",
      cards: [
        { icon: "🏭", title: "Industrial & B2B Websites", text: "Product catalogues with specifications, downloadable datasheets and RFQ forms for manufacturers and suppliers." },
        { icon: "📈", title: "Professional Services", text: "Sites for accounting, legal and consulting firms with service pages, team profiles and appointment booking." },
        { icon: "🛒", title: "Retail & E-commerce", text: "Online stores with branch pickup, delivery zones across Karachi and stock synced with your POS." },
      ],
    },
    faqs: [
      { question: "Can you build a portal where our customers log in?", answer: "Yes. We build secure customer portals with logins, document downloads, shipment or application status and an admin panel for your staff, connected to your existing systems through an API." },
      { question: "Do you provide hosting for Karachi businesses?", answer: "Yes. We set up fast hosting with daily backups, SSL and uptime monitoring, or deploy to your own cloud account so you keep full control." },
      { question: "Can our website show live stock from our POS?", answer: "Yes. We connect the website to your POS or ERP so product availability and prices update automatically." },
      { question: "Do you build catalogue websites for manufacturers?", answer: "Yes. We build searchable catalogues with specifications, datasheets and RFQ forms, similar to the export catalogue we built for NW Canvas Industry." }, {"question": "How long does website development take in Karachi?", "answer": "A business website usually takes two to three weeks, an online store three to five weeks and a custom web application four to ten weeks, depending on content and features."}, {"question": "Do you work with Karachi businesses remotely?", "answer": "Yes. Our team is in Rawalpindi and works with Karachi clients over video calls and WhatsApp, with a live preview link and a demo every week."}, {"question": "How much does an e-commerce website cost in Karachi?", "answer": "An online store on Shopify or WooCommerce with courier booking and COD usually costs PKR 60,000 to 200,000 depending on products, design and integrations. Custom stores are quoted after a short call, always as a written fixed price."}, {"question": "Do you offer website maintenance in Karachi?", "answer": "Yes. Care plans start from PKR 25,000 a month and include updates, backups, uptime monitoring and edit time. You can also pay per change if you only need occasional help."}, {"question": "Can you make our existing website faster?", "answer": "Usually, yes. We audit the site, then fix the main causes such as large images, heavy plugins, slow hosting and unused code, and show before-and-after speed scores."}],
  },
};
