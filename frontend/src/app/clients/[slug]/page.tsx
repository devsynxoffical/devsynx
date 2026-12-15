import type { Metadata } from "next";
import { caseStudyPublished } from "@/data/caseStudyDates";
import { servicesForCaseStudy } from "@/data/caseStudyServices";
import { notFound } from "next/navigation";
import { clientProjects, getAllClientSlugs, getClientBySlug } from "@/data/clients";
import { ClientProjectDetailClient } from "./ClientProjectDetailClient";
import {
  buildBreadcrumbSchema,
  buildCaseStudySchema,
  buildPageMetadata,
} from "@/seo/metadata";
import {
  brandVariantKeywords,
  coreIntentKeywords,
  highIntentLongTailKeywords,
  quickWinKeywords,
  trendingTechKeywords2026,
} from "@/seo/keywords";

// Required for Next.js static export
export function generateStaticParams() {
  return getAllClientSlugs().map((slug) => ({
    slug,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getClientBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
      robots: { index: false, follow: false },
    };
  }

  const customKeywords = [
    project.clientName,
    project.domain,
    `www.${project.domain}`,
    `${project.clientName} case study`,
    `${project.clientName} software development`,
    `${project.clientName} web platform`,
    `who built ${project.domain}`,
    `who developed ${project.domain}`,
    `${project.clientName} Devsynx`,
    `Devsynx ${project.clientName}`,
    ...project.seoKeywords,
    ...project.tags,
    ...brandVariantKeywords,
    ...coreIntentKeywords.slice(0, 6),
    ...highIntentLongTailKeywords.slice(0, 4),
    ...quickWinKeywords.slice(0, 4),
    ...trendingTechKeywords2026.slice(0, 6),
  ];

  const maxTitleLen = 52;
  const rawTitle = `${project.clientName}: ${project.projectTitle} Case Study`;
  const shortTitle = `${project.clientName}: ${project.projectTitle}`;
  // Fallback names the service delivered, e.g. "MIZN Abayas: Shopify Development Case Study"
  const serviceLabel = servicesForCaseStudy(project, 1)[0]?.label ?? "Software Development";
  const serviceTitle = `${project.clientName}: ${serviceLabel.replace(/\b[a-z]/g, (c) => c.toUpperCase())} Case Study`;
  const cleanTitle = rawTitle.length <= maxTitleLen
    ? rawTitle
    : shortTitle.length <= maxTitleLen
      ? shortTitle
      : serviceTitle.length <= maxTitleLen
        ? serviceTitle
        : `${project.clientName} Case Study`;

  const topMetric = project.metrics?.[0]?.value ? `${project.metrics[0].label}: ${project.metrics[0].value}. ` : "";
  const rawDesc = `How DEVSYNX built ${project.projectTitle} for ${project.clientName}: ${topMetric}${project.description}`;
  // Cut at a word boundary so descriptions never end mid-word
  const cleanDesc = rawDesc.length <= 155
    ? rawDesc
    : `${rawDesc.slice(0, 154).replace(/[\s,;:.]+\S*$/, "")}.`;

  return buildPageMetadata({
    title: cleanTitle,
    description: cleanDesc,
    path: `/clients/${project.id}/`,
    keywords: customKeywords,
    ogImageAlt: `${project.clientName} live platform architecture — Built by DEVSYNX`,
  });
}

export default async function ClientDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getClientBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = clientProjects.findIndex((p) => p.id === slug);
  // Related case studies: most shared services first, then portfolio order
  const ownServices = new Set(servicesForCaseStudy(project, 3).map((l) => l.href));
  const relatedProjects = clientProjects
    .map((p, i) => ({ p, i, score: servicesForCaseStudy(p, 3).filter((l) => ownServices.has(l.href)).length }))
    .filter(({ i }) => i !== currentIndex)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, 3)
    .map(({ p }) => p);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/clients/" },
    { name: project.clientName, path: `/clients/${project.id}/` },
  ]);

  const caseStudySchema = buildCaseStudySchema({
    title: project.projectTitle,
    clientName: project.clientName,
    description: project.description,
    path: `/clients/${project.id}/`,
    image: project.image,
    websiteUrl: project.websiteUrl,
    category: project.category,
    datePublished: caseStudyPublished[project.id],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      <ClientProjectDetailClient
        project={project}
        relatedProjects={relatedProjects}
      />
    </>
  );
}
