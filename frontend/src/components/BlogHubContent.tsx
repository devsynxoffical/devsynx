"use client";

import Link from "next/link";
import { blogPosts } from "@/seo/blogPosts";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageHero } from "@/components/PageHero";
import { CtaSection } from "@/components/CtaSection";

export function BlogHubContent() {
  return (
    <>
      <PageHero
        label="Insights"
        title={
          <>
            Devsynx <span className="text-gradient">blog</span>
          </>
        }
        subtitle="Actionable articles on software development, AI, automation, cloud, and digital product strategy."
      />

      <section className="section">
        <div className="container">
          <div className="kit-insights">
            {blogPosts.map((post, index) => (
              <AnimatedSection key={post.slug} animation="fade-up" delay={(index % 4) * 60}>
                <Link href={`/blog/${post.slug}/`} className="kit-insight">
                  <div className="kit-insight__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/blog/${post.slug}.webp`} alt={post.title} loading={index < 3 ? "eager" : "lazy"} width={1344} height={752} />
                  </div>
                  <div className="kit-insight__body">
                    <span className="kit-insight__kicker">Guide</span>
                    <h2 className="kit-insight__title">{post.title}</h2>
                    <p className="kit-card__text">{post.description}</p>
                    <span className="kit-insight__more">Read the guide →</span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Want guidance for your next build?"
        subtitle="Talk to our team about software, AI, and automation tailored to your goals."
        primaryLabel="Talk to Devsynx"
        secondaryLabel="View services"
      />
    </>
  );
}
