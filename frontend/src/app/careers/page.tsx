import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers at DEVSYNX, Rawalpindi",
  absoluteTitle: true,
  description: "DEVSYNX is not hiring at the moment. New positions at our Rawalpindi office will be listed on this page when they open.",
  path: "/careers/",
  keywords: ["devsynx careers"],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers/" },
]);
const pageSchema = buildWebPageSchema({
  title: "Careers at DEVSYNX, Rawalpindi",
  description: "DEVSYNX is not hiring at the moment. New positions at our Rawalpindi office will be listed on this page when they open.",
  path: "/careers/",
});
export default function CareersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHero
        label="Careers"
        title={
          <>
            Careers at <span className="text-gradient">DEVSYNX</span>
          </>
        }
        subtitle="We have no open positions at the moment."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: "760px", textAlign: "center" }}>
          <h2 className="section__title">No Open <span className="text-gradient">Roles</span> Right Now</h2>
          <p className="section__subtitle" style={{ margin: "0 auto 28px" }}>
            We are not hiring at the moment and are not accepting applications. When a position opens, it will be listed on this page.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/team/" className="btn btn--primary btn--lg">Meet the team</Link>
            <Link href="/clients/" className="btn btn--outline btn--lg">See our work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
