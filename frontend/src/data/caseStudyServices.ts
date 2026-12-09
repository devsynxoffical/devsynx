import type { ClientProject } from "./clients";

type ServiceLink = { href: string; label: string };

// Rules are checked in order; the first three matches are shown on the case study.
const RULES: { test: RegExp; link: ServiceLink }[] = [
  { test: /\b(voice agent|calling agent|ai calling|voice ai|ivr)\b/, link: { href: "/services/voice-ai-bots/", label: "AI voice agent development" } },
  { test: /\b(chatbots?|whatsapp (bot|business api|automation)|ai assistant)\b/, link: { href: "/ai-chatbot-development-company/", label: "AI chatbot development" } },
  { test: /\b(crm|lead dispatch|lead generation|leads)\b/, link: { href: "/custom-crm-development/", label: "Custom CRM development" } },
  { test: /\b(erp|odoo|inventory|payroll|attendance|supply chain)\b/, link: { href: "/erp-development-company/", label: "ERP development" } },
  { test: /\b(telehealth|healthcare|clinic|pharmacy|patient|doctor)\b/, link: { href: "/healthcare-software-development/", label: "Healthcare software development" } },
  { test: /\b(fintech|banking|lending|investments?|investing|installments?|wallet)\b/, link: { href: "/fintech-software-development/", label: "Fintech software development" } },
  { test: /\b(real estate|property|rental|holiday homes?)\b/, link: { href: "/real-estate-software-development/", label: "Real estate software development" } },
  { test: /\b(edtech|e-learning|lms|students?|courses?)\b/, link: { href: "/edtech-software-development/", label: "EdTech software development" } },
  { test: /\b(seo|search rankings?|organic traffic)\b/, link: { href: "/services/seo-services/", label: "SEO services" } },
  { test: /\bshopify\b/, link: { href: "/shopify-development-agency/", label: "Shopify development" } },
  { test: /\b(e-?commerce|online store|storefront|checkout)\b/, link: { href: "/services/ecommerce-solutions/", label: "E-commerce development" } },
  { test: /\b(saas|subscription|multi-tenant)\b/, link: { href: "/services/saas-product-development/", label: "SaaS development" } },
  { test: /\b(ai|llm|gpt|openai|machine learning|computer vision)\b/, link: { href: "/ai-development-company/", label: "AI development" } },
  { test: /\b(ios|android|flutter|react native|mobile app|app store)\b/, link: { href: "/services/mobile-app-development/", label: "Mobile app development" } },
  { test: /\b(ui\/ux|ux|figma|product design)\b/, link: { href: "/services/ui-ux-design/", label: "UI/UX design" } },
  { test: /\b(kubernetes|devops|ci\/cd|docker|terraform)\b/, link: { href: "/services/devops-cicd/", label: "DevOps and CI/CD" } },
  { test: /\b(aws|azure|google cloud|gcp|serverless)\b/, link: { href: "/services/cloud-migration/", label: "Cloud services" } },
  { test: /\b(website|web app|web application|next\.js|react|portal|dashboard)\b/, link: { href: "/services/custom-web-development/", label: "Web development" } },
];

export function servicesForCaseStudy(p: ClientProject, max = 3): ServiceLink[] {
  const text = [
    p.projectTitle,
    p.tagline,
    p.description,
    p.category,
    p.tags.join(" "),
    p.whatWeDelivered.join(" "),
  ]
    .join(" ")
    .toLowerCase();
  const out: ServiceLink[] = [];
  for (const r of RULES) {
    if (out.length >= max) break;
    if (r.test.test(text) && !out.some((l) => l.href === r.link.href)) out.push(r.link);
  }
  if (out.length < max) out.push({ href: "/custom-software-development-company/", label: "Custom software development" });
  return out;
}
