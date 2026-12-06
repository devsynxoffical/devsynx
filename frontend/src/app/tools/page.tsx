import type { Metadata } from "next";
import Link from "next/link";
import { toolPages } from "@/seo/toolPages";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/seo/metadata";
import { ImageHero, SectionHead, CardGrid, InsightsCards } from "@/components/kit/PageKit";
import { LeadForm } from "@/components/kit/LeadForm";
import { FAQ } from "@/components/FAQ";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Software & Website Cost Calculators",
  description: "Free calculators to estimate app and website development cost, hours and timeline by team location. No sign-up required.",
  path: "/tools/",
});

const PRICE_ROWS: { project: string; hours: string; devsynx: string }[] = [
  { project: "Landing page", hours: "20–40 hours", devsynx: "About $100–150" },
  { project: "Small business website (5–10 pages)", hours: "50–100 hours", devsynx: "About $200–250" },
  { project: "Business website with CMS", hours: "120–200 hours", devsynx: "About $300–450" },
  { project: "E-commerce store", hours: "200–400 hours", devsynx: "About $500–700" },
  { project: "Custom web application", hours: "500 hours and up", devsynx: "About $1,000–2,000" },
  { project: "Simple mobile app (5–10 screens)", hours: "About 300 hours", devsynx: "About $600–850" },
  { project: "Medium mobile app with payments and admin panel", hours: "About 650 hours", devsynx: "About $850–1,300" },
  { project: "Complex marketplace or on-demand app", hours: "About 1,300 hours", devsynx: "About $1,450–2,500" },
];

const FAQS = [
  {
    question: "Are these cost calculators really free?",
    answer:
      "Yes. Both calculators run in your browser, need no sign-up and do not ask for your email address. You only contact us if you want a written fixed-price proposal for your exact scope.",
  },
  {
    question: "How accurate is an online cost estimate?",
    answer:
      "An estimate is a range, not a quote. It is usually close for standard websites and apps, and less precise for projects with many integrations, unusual features or compliance work. A written scope with acceptance criteria turns the range into a fixed price.",
  },
  {
    question: "Why do agencies quote such different prices for the same project?",
    answer:
      "Most of the difference is the hourly rate, which depends on where the team is based and how senior it is. Agencies in the US and UK often charge $80–160 an hour, so the same 300-hour app can cost many times more there than with an offshore team. Compare quotes on the same written feature list.",
  },
  {
    question: "Can I get a fixed price after using the calculator?",
    answer:
      "Yes. Send us the options you picked or a short description of the project, and we reply with a written scope, milestones and one fixed price, normally within 48 hours.",
  },
];

export default function ToolsHubPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free Tools", path: "/tools/" },
  ]);
  return (
    <div className="city-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }} />

      <ImageHero
        image="/images/hero/dev-desk.webp"
        badge="Free tools · No sign-up"
        title={<>Free App &amp; Website <span>Cost Calculators</span></>}
        subtitle="Estimate what your app or website will cost before you talk to anyone. Each calculator shows hours, timeline and a price range, and compares it with typical agency rates in other countries."
        actions={
          <>
            {toolPages.map((t) => (
              <Link key={t.slug} href={t.path} className="kit-btn kit-btn--primary">
                {t.h1}
              </Link>
            ))}
          </>
        }
      />

      <CardGrid
        tag="Calculators"
        title="Pick a calculator"
        desc="Both tools use the same method: you choose the size, design level and features, and the calculator turns that into hours, a timeline and a price range."
        cards={toolPages.map((t) => ({
          icon: t.slug.includes("app") ? "📱" : "🌐",
          title: t.h1,
          text: t.metaDescription,
          href: t.path,
          linkLabel: "Open calculator",
        }))}
      />

      <section className="kit-section kit-section--alt">
        <div className="container">
          <SectionHead
            tag="Method"
            title="How the estimates are calculated"
            desc="Every software estimate comes down to two numbers: the hours the work needs and the hourly rate of the team doing it."
          />
          <div className="kit-split__text" style={{ maxWidth: 860 }}>
            <p>
              The hours depend on the number of pages or screens, the features behind them, the platforms you build for and
              the quality of the design. Login, payments, chat, maps, an admin panel, offline sync and integrations with
              systems such as a CRM or ERP each add a known block of work. Building two separate native mobile apps nearly
              doubles the front-end work, while a cross-platform framework such as Flutter or React Native usually adds
              20–30% over a single platform.
            </p>
            <p>
              The rate depends mostly on where the team is based and how senior it is. That is why the same app can be
              quoted at $30,000 by one company and $150,000 by another, and both can be honest. Our calculators show the
              hours first, then a DEVSYNX fixed-price range, so you can compare any quote you receive on the same basis.
            </p>
            <p>
              The biggest cause of cost overruns is unclear scope, not the hourly rate. Before you ask anyone for a price,
              write down the users of the product, the main workflow, the features you need for the first version and the
              ones that can wait. Starting with a focused first version and adding features your users ask for is almost
              always cheaper than building everything at once.
            </p>
          </div>
        </div>
      </section>

      <section className="kit-section">
        <div className="container">
          <SectionHead
            tag="Typical ranges"
            title="Typical hours and DEVSYNX prices"
            desc="The same ranges the calculators use. Your project can sit outside them if it needs many integrations, large data imports or compliance work."
          />
          <div style={{ overflowX: "auto" }}>
            <table className="kit-table" style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 10px", borderBottom: "2px solid var(--border-color, #e5e7eb)" }}>Project</th>
                  <th style={{ textAlign: "left", padding: "12px 10px", borderBottom: "2px solid var(--border-color, #e5e7eb)" }}>Typical effort</th>
                  <th style={{ textAlign: "left", padding: "12px 10px", borderBottom: "2px solid var(--border-color, #e5e7eb)" }}>DEVSYNX fixed price</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_ROWS.map((r) => (
                  <tr key={r.project}>
                    <td style={{ padding: "12px 10px", borderBottom: "1px solid var(--border-color, #e5e7eb)" }}>{r.project}</td>
                    <td style={{ padding: "12px 10px", borderBottom: "1px solid var(--border-color, #e5e7eb)" }}>{r.hours}</td>
                    <td style={{ padding: "12px 10px", borderBottom: "1px solid var(--border-color, #e5e7eb)" }}>{r.devsynx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16 }}>
            For comparison, Western agencies often charge $1,500–15,000 for a small business website, $5,000–60,000 for an
            online store and $10,000–250,000 or more for a mobile app, mainly because their hourly rates are higher.
          </p>
        </div>
      </section>

      <CardGrid
        alt
        tag="Next step"
        title="From estimate to fixed price"
        cards={[
          { icon: "🧮", title: "1. Run the calculator", text: "Pick the size, design level and features that match your idea and note the range it shows." },
          { icon: "📝", title: "2. Send us your scope", text: "Share the options you picked or a short brief. A rough list of screens or pages is enough to start." },
          { icon: "✅", title: "3. Get a written proposal", text: "We reply with a scope, milestones and one fixed price, normally within 48 hours, with the code owned by you." },
        ]}
      />

      <InsightsCards seed="tools-hub" />

      <section className="kit-section">
        <div className="container">
          <FAQ items={FAQS} title="Cost calculator questions" />
        </div>
      </section>

      <LeadForm context="/tools/" />
    </div>
  );
}
