import type { Metadata } from "next";
import {
  blogIntentKeywords,
  brandVariantKeywords,
  coreIntentKeywords,
  highIntentLongTailKeywords,
  quickWinKeywords,
  topCountryKeywords,
} from "@/seo/keywords";
import { buildPageMetadata } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About DEVSYNX: Software & AI Company in Rawalpindi–Islamabad",
  absoluteTitle: true,
  description:
    "DEVSYNX is a software and AI engineering company in Rawalpindi–Islamabad, Pakistan, founded by CEO Syed Hassan Ali Shah, serving the US, UK, UAE and Pakistan.",
  path: "/about/",
  keywords: [
    "about devsynx",
    "software company pakistan",
    "ai agency islamabad",
    ...brandVariantKeywords,
    ...coreIntentKeywords.slice(0, 10),
    ...highIntentLongTailKeywords.slice(0, 6),
    ...quickWinKeywords.slice(0, 6),
    ...blogIntentKeywords.slice(0, 6),
    ...topCountryKeywords.slice(0, 10),
  ],
  ogImageAlt: "About DEVSYNX: software and AI company",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
