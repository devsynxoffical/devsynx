import { Glyph } from "@/components/kit/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/contact.css";
import "@/styles/careers.css";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { CareerForm } from "@/components/CareerForm";
import { OPEN_ROLES } from "@/seo/careers";
import { FAQ } from "@/components/FAQ";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata, buildWebPageSchema } from "@/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers at DEVSYNX: Jobs & Internships",
  absoluteTitle: true,
  description:
    "Two open roles at DEVSYNX in Rawalpindi: Social Media Intern (paid internship) and Business Developer. Read what each role involves and apply online.",
  path: "/careers/",
  keywords: ["devsynx careers", "software house jobs rawalpindi", "paid internship rawalpindi", "social media internship islamabad", "business developer jobs rawalpindi", "business development jobs islamabad"],
});

const faqs = [
  { question: "Which positions are open right now?", answer: "Two: Social Media Intern, which is a paid internship, and Business Developer. We are not hiring for other roles at the moment." },
  { question: "Is the internship paid?", answer: "Yes. The Social Media Intern role is a paid internship with a monthly stipend. The amount is discussed at the interview." },
  { question: "Where is the office?", answer: "Our office is on Old Airport Road, Chaklala Cantt., Rawalpindi, close to Islamabad." },
  { question: "What does the hiring process look like?", answer: "We review your application and CV, then invite shortlisted candidates to a short call, followed by a practical task related to the role and a final interview." },
  { question: "Can I apply without a CV?", answer: "Yes. Share a LinkedIn profile, portfolio or the social media pages you manage instead, and tell us about your work in the form." },
  { question: "I am a developer or designer. Can I still apply?", answer: "Those roles are closed for now. New openings will be listed on this page when they are available." },
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Careers", path: "/careers/" },
]);
const pageSchema = buildWebPageSchema({
  title: "Careers at DEVSYNX: Jobs & Internships",
  description: "Open roles at DEVSYNX in Rawalpindi: Social Media Intern (paid internship) and Business Developer.",
  path: "/careers/",
});
const faqSchema = buildFaqSchema(faqs);

const perks = [
  { icon: "", title: "Real work from day one", text: "Your posts go live and your leads become real projects for clients in Pakistan, the Gulf, the US and Europe." },
  { icon: "", title: "Paid, including the internship", text: "Both open roles are paid. The Social Media Intern role comes with a monthly stipend." },
  { icon: "", title: "Learn and grow", text: "Senior guidance, regular feedback and room to take on more responsibility as you prove yourself." },
  { icon: "", title: "Small, close team", text: "Your work is visible and your ideas reach the people who make decisions." },
];

export default function CareersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        label="Careers"
        title={
          <>
            Build Your Career at <span className="text-gradient">DEVSYNX</span>
          </>
        }
        subtitle="We are hiring for two roles at our Rawalpindi office: a Social Media Intern (paid internship) and a Business Developer."
      />

      <section className="city-section city-section--alt" id="open-roles">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header" style={{ marginBottom: "32px" }}>
              <h2 className="section__title">Open <span className="text-gradient">Roles</span></h2>
              <p className="section__subtitle">Two positions are open right now. Read the details, then apply in about two minutes.</p>
            </div>
          </AnimatedSection>
          <div className="job-grid">
            {OPEN_ROLES.map((r) => (
              <article className="job-card" key={r.slug}>
                <div className="job-card__top">
                  <span className="job-badge">{r.type}</span>
                  <span className="job-badge job-badge--soft">{r.department}</span>
                </div>
                <h3 className="job-card__title">{r.title}</h3>
                <p className="job-card__text">{r.summary}</p>
                <p className="job-card__meta">{r.location}</p>
                <div className="job-card__actions">
                  <Link href={`/careers/${r.slug}/`} className="btn btn--primary">View role and apply</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="section__header" style={{ marginBottom: "40px" }}>
              <h2 className="section__title">Why Work With <span className="text-gradient">Us</span></h2>
            </div>
          </AnimatedSection>
          <div className="city-grid">
            {perks.map((p) => (
              <div className="city-card" key={p.title}>
                <div className="city-card__icon" aria-hidden="true">{typeof p.icon === "string" ? <Glyph value={p.icon} /> : p.icon}</div>
                <h3 className="city-card__title">{p.title}</h3>
                <p className="city-card__text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="apply">
        <div className="container">
          <div className="contact-layout">
            <AnimatedSection animation="fade-right" className="contact-form-wrapper">
              <div className="contact-form__header">
                <h2 className="contact-form__title">Apply Now</h2>
                <p className="contact-form__subtitle">
                  Choose the role, fill in the form and attach your CV. It takes about two minutes.
                </p>
              </div>
              <CareerForm />
            </AnimatedSection>

            <AnimatedSection animation="fade-left" delay={200}>
              <div className="contact-info">
                <div className="contact-info__card">
                  <div className="contact-info__card-badge">How hiring works</div>
                  <h3 className="contact-info__title">Our Process</h3>
                  <ol className="contact-info__text" style={{ paddingLeft: "20px", display: "grid", gap: "10px", listStyle: "decimal" }}>
                    <li>Send your application and CV.</li>
                    <li>We review it and shortlist candidates for each role.</li>
                    <li>A short introductory call.</li>
                    <li>A practical round related to the role.</li>
                    <li>Final interview and offer.</li>
                  </ol>
                  <p className="contact-info__text" style={{ marginTop: "16px" }}>
                    Office: Old Airport Road, Chaklala Cantt., Rawalpindi. Job questions? Email{" "}
                    <a href="mailto:hr@devsynx.com" style={{ textDecoration: "underline" }}>hr@devsynx.com</a>.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="city-section city-section--alt">
        <div className="container">
          <FAQ items={faqs} title="Careers FAQ" />
        </div>
      </section>
    </>
  );
}
