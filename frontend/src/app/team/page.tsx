import React, { CSSProperties } from "react";
import "@/styles/team.css";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { teamMembers } from "@/data/team";
import { OPEN_ROLES } from "@/seo/careers";
import Image from "next/image";
import Link from "next/link";

import { buildBreadcrumbSchema, buildWebPageSchema } from "@/seo/metadata";

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Team", path: "/team/" },
]);

const pageSchema = buildWebPageSchema({
  title: "Executive Leadership & Engineering Team | DEVSYNX",
  description: "Meet the executive members, engineers, and specialists at DEVSYNX led by CEO Syed Hassan Ali Shah.",
  path: "/team/",
});

const teamPersonSchemas = teamMembers.map((member) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: member.name,
  jobTitle: member.role,
  description: member.bio,
  ...(member.image ? { image: `https://devsynx.com${member.image}` } : {}),
  worksFor: {
    "@type": "Organization",
    "@id": "https://devsynx.com/#organization",
    name: "DEVSYNX",
    url: "https://devsynx.com/",
  },
}));

export default function TeamPage() {
  const executiveMembers = teamMembers.filter((m) => m.isLeadership);
  const specialists = teamMembers.filter((m) => !m.isLeadership);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamPersonSchemas) }}
      />
      {/* Hero Banner matching reference Image 2 */}
      <PageHero
        label="Our People"
        title={
          <>
            Meet Our <span className="text-gradient">Team</span>
          </>
        }
        subtitle="The leaders driving innovation, strategy, and growth at Devsynx."
      />

      {/* Executive Members Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header" style={{ marginBottom: "48px" }}>
              <h2 className="section__title" style={{ fontSize: "2.25rem" }}>
                Executive <span className="text-gradient">Members</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="executive-grid--leadership">
            {executiveMembers.map((member, index) => (
              <AnimatedSection key={member.id} animation="fade-up" delay={index * 80}>
                <div className="exec-card" style={{ "--exec-accent": member.accent } as CSSProperties}>
                  <div className="exec-card__avatar-frame">
                    <div className="exec-card__avatar-inner" style={member.avatarBg ? { background: member.avatarBg } : undefined}>
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={130}
                          height={130}
                          className="exec-card__avatar-img"
                          style={{
                            objectPosition: member.objectPosition ?? "center top",
                            transform: member.avatarScale ? `scale(${member.avatarScale})` : undefined,
                          }}
                        />
                      ) : (
                        member.initials
                      )}
                    </div>
                  </div>
                  <h3 className="exec-card__name">{member.name}</h3>
                  <span className="exec-card__role">{member.role}</span>
                  <p className="exec-card__bio">{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Core Specialists Section (rendered only if specialists exist) */}
      {specialists.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <AnimatedSection animation="fade-up">
              <div className="section__header" style={{ marginBottom: "48px" }}>
                <h2 className="section__title" style={{ fontSize: "2.25rem" }}>
                  Domain <span className="text-gradient">Specialists</span>
                </h2>
                <p className="section__subtitle">
                  Engineers, architects, and specialists delivering client excellence worldwide.
                </p>
              </div>
            </AnimatedSection>

            <div className="executive-grid">
              {specialists.map((member, index) => (
                <AnimatedSection key={member.id} animation="fade-up" delay={index * 80}>
                  <div className="exec-card" style={{ "--exec-accent": member.accent } as CSSProperties}>
                    <div className="exec-card__avatar-frame">
                      <div className="exec-card__avatar-inner" style={member.avatarBg ? { background: member.avatarBg } : undefined}>
                        {member.image ? (
                          <Image
                            src={member.image}
                            alt={member.name}
                            width={130}
                            height={130}
                            className="exec-card__avatar-img"
                            style={{
                              objectPosition: member.objectPosition ?? "center top",
                              transform: member.avatarScale ? `scale(${member.avatarScale})` : undefined,
                            }}
                          />
                        ) : (
                          member.initials
                        )}
                      </div>
                    </div>
                    <h3 className="exec-card__name">{member.name}</h3>
                    <span className="exec-card__role">{member.role}</span>
                    <p className="exec-card__bio">{member.bio}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How Our Engineering Team Delivers (E-E-A-T & internal links) */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header" style={{ marginBottom: "36px" }}>
              <h2 className="section__title" style={{ fontSize: "2.1rem" }}>
                How Our <span className="text-gradient">Team Works</span>
              </h2>
              <p className="section__subtitle" style={{ maxWidth: "720px", margin: "12px auto 0" }}>
                Every DEVSYNX project is built in-house from our Islamabad–Rawalpindi headquarters—no anonymous subcontracting, direct engineer access, weekly live staging demos and full code ownership from day one.
              </p>
            </div>
          </AnimatedSection>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            <div className="about-card">
              <h3 className="about-card__title">Full-Stack &amp; SaaS Engineering</h3>
              <p className="about-card__text">
                Next.js, React, TypeScript, Node.js, Python and PostgreSQL engineers delivering{" "}
                <Link href="/custom-software-development-company/">custom software</Link>,{" "}
                <Link href="/services/saas-product-development/">SaaS platforms</Link> and{" "}
                <Link href="/erp-development-company/">ERP systems</Link>.
              </p>
            </div>
            <div className="about-card">
              <h3 className="about-card__title">Mobile &amp; Cross-Platform Apps</h3>
              <p className="about-card__text">
                Flutter and React Native specialists shipping production iOS and Android apps with backend APIs, admin panels and store launches. See our{" "}
                <Link href="/services/mobile-app-development/">mobile app development</Link> capabilities.
              </p>
            </div>
            <div className="about-card">
              <h3 className="about-card__title">AI Agents &amp; Automation</h3>
              <p className="about-card__text">
                Dedicated AI engineers building voice agents, WhatsApp workflows and document automation through our{" "}
                <Link href="/ai-automation-agency/">AI automation agency</Link> practice.
              </p>
            </div>
            <div className="about-card">
              <h3 className="about-card__title">SEO &amp; Growth Engineering</h3>
              <p className="about-card__text">
                Technical SEO, AEO and digital marketing specialists working alongside developers—backed by verified client results on our{" "}
                <Link href="/portfolio/seo-results/">SEO portfolio</Link> and{" "}
                <Link href="/clients/">70+ client case studies</Link>.
              </p>
            </div>
          </div>

          <div style={{ textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            <Link href="/hire-dedicated-developers/" className="btn btn--outline">
              Hire Dedicated Developers →
            </Link>
            <Link href="/about/" className="btn btn--outline">
              About DEVSYNX →
            </Link>
            <Link href="/contact/" className="btn btn--primary">
              Talk to Our Team →
            </Link>
          </div>
        </div>
      </section>

      {/* Join Our Team Banner matching reference Image 2 */}
      {OPEN_ROLES.length > 0 && (
      <section className="section" style={{ background: "var(--color-bg-alt)", textAlign: "center", borderTop: "1px solid var(--color-border)" }}>
        <div className="container">
          <AnimatedSection animation="fade-up">
            <h2 className="section__title" style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
              Join Our <span className="text-gradient">Team</span>
            </h2>
            <p className="section__subtitle" style={{ maxWidth: "600px", margin: "0 auto 32px" }}>
              Ready to be part of our innovative team? Explore career opportunities and grow with us.
            </p>
            <Link href="/careers/" className="btn btn--primary btn--lg">
              View Careers &amp; Open Roles
            </Link>
            {OPEN_ROLES.length > 0 && (
              <p style={{ marginTop: "20px" }}>
                Open now:{" "}
                {OPEN_ROLES.map((r, i) => (
                  <React.Fragment key={r.slug}>
                    {i > 0 && " · "}
                    <Link href={`/careers/${r.slug}/`} style={{ color: "var(--color-primary)", fontWeight: 600, textDecoration: "underline" }}>{r.title}</Link>
                  </React.Fragment>
                ))}
              </p>
            )}
          </AnimatedSection>
        </div>
      </section>
      )}
    </>
  );
}
