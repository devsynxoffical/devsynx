import { HIRING } from "./careers";
/**
 * Site navigation (header menus). Kept separate from the page-content data
 * files so the header's client bundle stays small. When you add a location or
 * industry page, add it here too.
 */

export type NavLink = { label: string; href: string; desc?: string };
export type NavColumn = { title: string; links: NavLink[] };
export type NavMenu = {
  id: string;
  label: string;
  href: string;
  columns: NavColumn[];
  footerLink?: NavLink;
};

export const navMenus: NavMenu[] = [
  {
    id: "services",
    label: "Services",
    href: "/services/",
    columns: [
      {
        title: "Build",
        links: [
          { label: "Custom Software Development", href: "/custom-software-development-company/", desc: "SaaS, portals, CRM & ERP" },
          { label: "Offshore Software Development", href: "/offshore-software-development/", desc: "Outsource to our team" },
          { label: "Custom CRM Development", href: "/custom-crm-development/" },
          { label: "ERP Development", href: "/erp-development-company/" },
          { label: "Web Development", href: "/services/custom-web-development/", desc: "Next.js, WordPress, Shopify" },
          { label: "Mobile App Development", href: "/services/mobile-app-development/", desc: "iOS & Android, Flutter" },
          { label: "Flutter App Development", href: "/flutter-app-development-company/" },
          { label: "Shopify Development", href: "/shopify-development-agency/" },
          { label: "MVP Development", href: "/mvp-development-company/", desc: "Launch in about 30 days" },
          { label: "SaaS Product Development", href: "/services/saas-product-development/" },
          { label: "UI/UX Design", href: "/services/ui-ux-design/" },
        ],
      },
      {
        title: "AI & Automation",
        links: [
          { label: "AI Development Company", href: "/ai-development-company/", desc: "Custom AI apps, RAG, LLMs" },
          { label: "AI Automation Agency", href: "/ai-automation-agency/", desc: "Agents, chatbots, workflows" },
          { label: "AI Voice Agents", href: "/services/voice-ai-bots/", desc: "Answer & book calls 24/7" },
          { label: "AI Chatbot Development", href: "/ai-chatbot-development-company/", desc: "Website & WhatsApp bots" },
          { label: "Process Automation", href: "/services/process-automation/" },
          { label: "Predictive Analytics", href: "/services/predictive-analytics/" },
          { label: "API Development & Integration", href: "/services/api-development-integration/" },
        ],
      },
      {
        title: "Grow & Scale",
        links: [
          { label: "SEO Services", href: "/services/seo-services/", desc: "Technical, local & e-commerce" },
          { label: "AI SEO (AEO & GEO)", href: "/ai-seo-agency/", desc: "Show up in ChatGPT & AI Overviews" },
          { label: "E-commerce Development", href: "/services/ecommerce-solutions/" },
          { label: "Hire Dedicated Developers", href: "/hire-dedicated-developers/", desc: "Full-time engineers, monthly" },
          { label: "DevOps & CI/CD", href: "/services/devops-cicd/" },
          { label: "Cloud Migration", href: "/services/cloud-migration/" },
        ],
      },
    ],
    footerLink: { label: "All services", href: "/services/" },
  },
  {
    id: "industries",
    label: "Industries",
    href: "/healthcare-software-development/",
    columns: [
      {
        title: "Industries",
        links: [
          { label: "Healthcare", href: "/healthcare-software-development/", desc: "Telehealth, clinics, pharmacy" },
          { label: "Real Estate", href: "/real-estate-software-development/", desc: "Portals, CRMs, booking" },
          { label: "Fintech", href: "/fintech-software-development/", desc: "Payments, lending, accounting" },
          { label: "EdTech & E-Learning", href: "/edtech-software-development/", desc: "Courses, LMS, schools" },
          { label: "Field Service & Contractors", href: "/field-service-app-development/", desc: "Leads, dispatch, job apps" },
        ],
      },
    ],
  },
  {
    id: "locations",
    label: "Locations",
    href: "/locations/",
    columns: [
      {
        title: "Pakistan",
        links: [
          { label: "Islamabad (HQ)", href: "/software-house-islamabad/" },
          { label: "Rawalpindi", href: "/software-house-rawalpindi/" },
          { label: "SEO, Rawalpindi", href: "/seo-services-rawalpindi/" },
          { label: "Digital Marketing, Rawalpindi", href: "/digital-marketing-agency-rawalpindi/" },
          { label: "Web Development, Rawalpindi", href: "/web-development-rawalpindi/" },
          { label: "Lahore", href: "/software-house-lahore/" },
          { label: "Karachi", href: "/software-house-karachi/" },
          { label: "Faisalabad", href: "/software-house-faisalabad/" },
          { label: "SEO, Faisalabad", href: "/seo-services-faisalabad/" },
          { label: "Multan", href: "/software-house-multan/" },
          { label: "SEO, Multan", href: "/seo-services-multan/" },
          { label: "Peshawar", href: "/software-house-peshawar/" },
          { label: "Gujranwala", href: "/software-house-gujranwala/" },
          { label: "Sialkot", href: "/software-house-sialkot/" },
          { label: "SEO, Sialkot", href: "/seo-services-sialkot/" },
          { label: "Bahawalpur", href: "/software-house-bahawalpur/" },
          { label: "Sargodha", href: "/software-house-sargodha/" },
          { label: "Gujrat", href: "/software-house-gujrat/" },
          { label: "Abbottabad", href: "/software-house-abbottabad/" },
          { label: "Hyderabad", href: "/software-house-hyderabad/" },
          { label: "All of Pakistan", href: "/software-house-pakistan/" },
        ],
      },
      {
        title: "Middle East",
        links: [
          { label: "All Middle East", href: "/middle-east/" },
          { label: "IT & Software, Dubai", href: "/software-development-company-dubai/" },
          { label: "SEO Agency, Dubai", href: "/seo-agency-dubai/" },
          { label: "Local SEO, Dubai", href: "/local-seo-dubai/" },
          { label: "SEO Agency, Abu Dhabi", href: "/seo-agency-abu-dhabi/" },
          { label: "SEO Company, Sharjah", href: "/seo-company-sharjah/" },
          { label: "SEO Company, Qatar", href: "/seo-company-qatar/" },
          { label: "SEO Company, Kuwait", href: "/seo-company-kuwait/" },
          { label: "Digital Marketing, Dubai", href: "/digital-marketing-agency-dubai/" },
          { label: "E-commerce, Dubai", href: "/ecommerce-website-development-dubai/" },
          { label: "Abu Dhabi", href: "/it-company-abu-dhabi/" },
          { label: "SEO & Marketing, Abu Dhabi", href: "/digital-marketing-agency-abu-dhabi/" },
          { label: "Sharjah", href: "/it-company-sharjah/" },
          { label: "Web Design, Sharjah", href: "/web-design-company-sharjah/" },
          { label: "Web Design, Abu Dhabi", href: "/web-design-company-abu-dhabi/" },
          { label: "Saudi Arabia", href: "/software-development-company-saudi-arabia/" },
          { label: "Riyadh, Saudi Arabia", href: "/software-development-company-riyadh/" },
          { label: "Jeddah, Saudi Arabia", href: "/software-development-company-jeddah/" },
          { label: "Bahrain", href: "/software-development-company-bahrain/" },
          { label: "Doha, Qatar", href: "/software-development-company-doha/" },
          { label: "SEO & Marketing, Qatar", href: "/digital-marketing-agency-qatar/" },
          { label: "Kuwait", href: "/it-company-kuwait/" },
          { label: "Digital Marketing, Kuwait", href: "/digital-marketing-agency-kuwait/" },
          { label: "App Development, Kuwait", href: "/app-development-company-kuwait/" },
          { label: "Oman", href: "/it-company-oman/" },
          { label: "Digital Marketing, Oman", href: "/digital-marketing-agency-oman/" },
        ],
      },
      {
        title: "North America",
        links: [
          { label: "New York", href: "/software-development-company-new-york/" },
          { label: "App Development, New York", href: "/app-development-company-new-york/" },
          { label: "Chicago", href: "/software-development-company-chicago/" },
          { label: "App Development, Chicago", href: "/app-development-company-chicago/" },
          { label: "Web Development, Chicago", href: "/web-development-company-chicago/" },
          { label: "App Development, Los Angeles", href: "/app-development-company-los-angeles/" },
          { label: "App Development, San Francisco", href: "/app-development-company-san-francisco/" },
          { label: "Dallas", href: "/app-development-company-dallas/" },
          { label: "Houston", href: "/app-development-company-houston/" },
          { label: "Austin", href: "/app-development-company-austin/" },
          { label: "Miami", href: "/app-development-company-miami/" },
          { label: "Toronto", href: "/software-development-company-toronto/" },
          { label: "Calgary", href: "/app-development-company-calgary/" },
          { label: "Web Development, Calgary", href: "/web-development-company-calgary/" },
          { label: "Web Development, Canada", href: "/web-development-company-canada/" },
          { label: "Web Design, New York", href: "/web-design-company-new-york/" },
          { label: "Web Design, Dallas", href: "/web-design-company-dallas/" },
          { label: "Web Design, Houston", href: "/web-design-company-houston/" },
          { label: "Web Design, Miami", href: "/web-design-company-miami/" },
          { label: "Web Design, Austin", href: "/web-design-company-austin/" },
          { label: "Web Design, San Francisco", href: "/web-design-company-san-francisco/" },
          { label: "Web Design, Los Angeles", href: "/web-design-company-los-angeles/" },
        ],
      },
      {
        title: "UK, Europe & Australia",
        links: [
          { label: "Europe (all countries)", href: "/europe/" },
          { label: "SEO Services, UK", href: "/seo-services-uk/" },
          { label: "SEO, Manchester", href: "/seo-agency-manchester/" },
          { label: "SEO, Birmingham", href: "/seo-agency-birmingham/" },
          { label: "SEO, Bristol", href: "/seo-agency-bristol/" },
          { label: "SEO, Leeds", href: "/seo-agency-leeds/" },
          { label: "SEO, Glasgow", href: "/seo-agency-glasgow/" },
          { label: "SEO, Edinburgh", href: "/seo-agency-edinburgh/" },
          { label: "SEO, Liverpool", href: "/seo-agency-liverpool/" },
          { label: "SEO, Belfast", href: "/seo-agency-belfast/" },
          { label: "SEO, Newcastle", href: "/seo-agency-newcastle/" },
          { label: "SEO, Cardiff", href: "/seo-agency-cardiff/" },
          { label: "SEO, Nottingham", href: "/seo-agency-nottingham/" },
          { label: "SEO, Southampton", href: "/seo-agency-southampton/" },
          { label: "SEO, Leicester", href: "/seo-agency-leicester/" },
          { label: "SEO, Sheffield", href: "/seo-agency-sheffield/" },
          { label: "SEO, Dublin & Ireland", href: "/seo-agency-dublin/" },
          { label: "Web Development, UK", href: "/web-development-company-uk/" },
          { label: "Web Development, Manchester", href: "/web-development-manchester/" },
          { label: "Web Design, Edinburgh", href: "/web-design-edinburgh/" },
          { label: "Web Development, Dublin & Ireland", href: "/web-development-dublin/" },
          { label: "App Development, Ireland", href: "/app-development-ireland/" },
          { label: "App Development, UK", href: "/app-development-company-uk/" },
          { label: "London", href: "/software-development-company-london/" },
          { label: "Web Design & Development, London", href: "/web-design-company-london/" },
          { label: "App Development, London", href: "/app-development-company-london/" },
          { label: "AI Automation, UK", href: "/ai-automation-agency-uk/" },
          { label: "Germany", href: "/germany/" },
          { label: "Sydney", href: "/software-development-company-sydney/" },
          { label: "Melbourne", href: "/app-development-company-melbourne/" },
        ],
      },
    ],
    footerLink: { label: "All locations", href: "/locations/" },
  },
  {
    id: "portfolio",
    label: "Portfolio",
    href: "/clients/",
    columns: [
      {
        title: "Our Work",
        links: [
          { label: "All Case Studies", href: "/clients/", desc: "70+ client projects" },
          { label: "Mobile Applications", href: "/portfolio/mobile-applications/" },
          { label: "Custom Software & SaaS", href: "/portfolio/software/" },
          { label: "SEO Portfolio", href: "/portfolio/seo-results/" },
          { label: "Digital Marketing", href: "/portfolio/digital-marketing/" },
          { label: "UI/UX Design", href: "/portfolio/ui-ux/" },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    href: "/blog/",
    columns: [
      {
        title: "Free Tools",
        links: [
          { label: "App Development Cost Calculator", href: "/tools/app-development-cost-calculator/" },
          { label: "Website Cost Calculator", href: "/tools/website-cost-calculator/" },
        ],
      },
      {
        title: "Guides",
        links: [
          { label: "Blog", href: "/blog/" },
          { label: "How to Choose a Dev Company", href: "/blog/how-to-choose-a-software-development-company/" },
          { label: "Software Development Cost", href: "/blog/how-much-does-software-development-cost/" },
          { label: "App Development Cost in Pakistan", href: "/blog/app-development-cost-in-pakistan/" },
          { label: "Build an MVP in 30 Days", href: "/blog/how-to-build-an-mvp-in-30-days/" },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "About",
    href: "/about/",
    columns: [
      {
        title: "Company",
        links: [
          { label: "About DEVSYNX", href: "/about/" },
          { label: "Our Team", href: "/team/" },
          ...(HIRING ? [{ label: "Careers", href: "/careers/", desc: "Jobs & internships" }] : []),
          { label: "Contact", href: "/contact/" },
        ],
      },
    ],
  },
];
