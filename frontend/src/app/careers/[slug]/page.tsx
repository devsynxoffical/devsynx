import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@/styles/contact.css";
import "@/styles/careers.css";
import { PageHero } from "@/components/PageHero";
import { CareerForm } from "@/components/CareerForm";
import { ALL_ROLES, HIRING, OFFICE_ADDRESS } from "@/seo/careers";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/seo/metadata";
import { pathToAbsoluteUrl } from "@/seo/priorityPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ROLES.map((r) => ({ slug: r.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const role = ALL_ROLES.find((r) => r.slug === slug);
  if (!role) return {};
  if (!HIRING) {
    return {
      ...buildPageMetadata({
        title: `${role.title}: Position Closed`,
        description: `The ${role.title} position at DEVSYNX is closed. We are not hiring at the moment.`,
        path: `/careers/${role.slug}/`,
      }),
      robots: { index: false, follow: true },
    };
  }
  return buildPageMetadata({
    title: role.metaTitle,
    description: `${role.title} at DEVSYNX, Rawalpindi. ${role.summary}`.slice(0, 158),
    path: `/careers/${role.slug}/`,
    keywords: [`${role.title.toLowerCase()} rawalpindi`, `${role.title.toLowerCase()} islamabad`, `${role.title.toLowerCase()} job`, "devsynx careers"],
  });
}

const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const role = ALL_ROLES.find((r) => r.slug === slug);
  if (!role) notFound();
  const path = `/careers/${role.slug}/`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers/" },
    { name: role.title, path },
  ]);
  if (!HIRING) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <PageHero label="Position closed" title={<>{role.title}</>} subtitle="This position is closed. We are not hiring at the moment and are not accepting applications." />
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <Link href="/careers/" className="btn btn--primary btn--lg">Back to careers</Link>
          </div>
        </section>
      </>
    );
  }
  const jobSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: `<p>${role.about}</p><p><strong>What you will do</strong></p>${list(role.responsibilities)}<p><strong>What we are looking for</strong></p>${list(role.requirements)}<p><strong>Good to have</strong></p>${list(role.niceToHave)}<p><strong>What you get</strong></p>${list(role.youGet)}`,
    datePosted: role.datePosted,
    employmentType: role.employmentType,
    directApply: true,
    url: pathToAbsoluteUrl(path),
    hiringOrganization: {
      "@type": "Organization",
      name: "DEVSYNX",
      sameAs: pathToAbsoluteUrl("/"),
      logo: pathToAbsoluteUrl("/logo.png"),
    },
    jobLocation: { "@type": "Place", address: OFFICE_ADDRESS },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }} />

      <PageHero label={role.type} title={<>{role.title}</>} subtitle={role.summary} />

      <section className="section">
        <div className="container">
          <Link href="/careers/" className="job-back">All open roles</Link>
          <div className="job-detail">
            <div>
              <dl className="job-facts">
                <div className="job-fact"><dt>Type</dt><dd>{role.type}</dd></div>
                <div className="job-fact"><dt>Team</dt><dd>{role.department}</dd></div>
                <div className="job-fact"><dt>Location</dt><dd>{role.location}</dd></div>
              </dl>
              <h2>About the role</h2>
              <p>{role.about}</p>
              <h2>What you will do</h2>
              <ul className="job-list">{role.responsibilities.map((t) => <li key={t}>{t}</li>)}</ul>
              <h2>What we are looking for</h2>
              <ul className="job-list">{role.requirements.map((t) => <li key={t}>{t}</li>)}</ul>
              <h2>Good to have</h2>
              <ul className="job-list">{role.niceToHave.map((t) => <li key={t}>{t}</li>)}</ul>
              <h2>What you get</h2>
              <ul className="job-list">{role.youGet.map((t) => <li key={t}>{t}</li>)}</ul>
              <h2>How hiring works</h2>
              <ol className="job-list" style={{ listStyle: "decimal" }}>
                <li>Send your application and CV using the form on this page.</li>
                <li>We review it and shortlist candidates.</li>
                <li>A short introductory call.</li>
                <li>A practical task related to the role.</li>
                <li>Final interview and offer.</li>
              </ol>
              <p style={{ marginTop: "16px" }}>
                Questions about this role? Email{" "}
                <a href="mailto:hr@devsynx.com" style={{ textDecoration: "underline" }}>hr@devsynx.com</a>.
              </p>
            </div>

            <div className="job-apply contact-form-wrapper" id="apply">
              <div className="contact-form__header">
                <h2 className="contact-form__title">Apply for {role.title}</h2>
                <p className="contact-form__subtitle">Fill in the form and attach your CV. It takes about two minutes.</p>
              </div>
              <CareerForm defaultRole={role.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
