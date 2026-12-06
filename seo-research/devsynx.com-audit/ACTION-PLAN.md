# DEVSYNX SEO Action Plan (December 2026)

## Quick wins (days 1–7)

| # | Action | Who | Effort | Check |
|---|---|---|---|---|
| Q1 | Create free company profiles with the **same name, address and phone as the Google Business Profile**: Clutch, GoodFirms, DesignRush, Crunchbase, Facebook Page, Pakistan Software Export Board (PSEB) and P@SHA member directory (if registered), Rozee.pk company page. Each links to devsynx.com | Owner | 2–3 hours | Profiles live; add each URL to `ORGANIZATION_SAME_AS` in `seo/metadata.ts` |
| Q2 | Ask 10 past clients for a Google review (the footer already has the review link). Ask 3–5 to also leave a Clutch review | Owner | 1 hour + follow-ups | Number of GBP reviews |
| Q3 | Ask clients whose sites we built to add "Website by DEVSYNX" in their footer, linking to devsynx.com (only where the client agrees) | Owner | 1 hour | New referring domains in Search Console → Links |
| Q4 | Connect GA4 in OpenSEO (Settings → Integrations) and mark `generate_lead` as a key event in GA4 | Owner | 10 minutes | Key events appear in OpenSEO |
| Q5 | Confirm or correct: "300+ businesses", case-study metrics (45,000+ consultations, 99.4% etc.), team facts for /team/ | Owner | 30 minutes | Site updated by the next scheduled run |
| ✓ | Footer links to Pakistan money pages, Rawalpindi HQ address, GBP in schema, /portfolio/ link, /tools/ rebuilt | Done | n/a | Live on 6 Dec |

## Strategic work (weeks 2–8)

| # | Action | Who | Notes |
|---|---|---|---|
| S1 | **Focus**: scheduled runs work only on Pakistan + Gulf pages (positions 9–35) and stop creating new US/UK/CA/AU city pages | Scheduled runs | Written into GROWTH_PLAN.md |
| S2 | Push page-2 Pakistan pages to page 1: seo-services-lahore (1,583 impressions, #27.7), seo-services-karachi (695, #22.8), web-development-islamabad (457, #31), software-house-faisalabad (753, #15.5), app-development-company-pakistan (434, #26) | Scheduled runs | Content depth + internal links |
| S3 | Gulf: software-development-company-dubai (#14–24), Abu Dhabi digital marketing (#40), Sharjah IT (#41) | Scheduled runs | Real UAE/Qatar case studies on each page |
| S4 | Earn real links: 2 guest articles per month on Pakistani tech/business sites (e.g. TechJuice, ProPakistani contributors), one data-backed blog post per month that others can cite (e.g. software prices in Pakistan 2027 from our real quotes) | Owner + runs | Links move page 2 → page 1 |
| S5 | Review far-market city pages after 60 days (early February 2027): pages with 0 clicks may be set to noindex, **only with owner approval** (no deletions or redirects) | Owner decision | Reduces low-value pages |

## How we will know it is working (leading indicators)

- Referring domains in Search Console → Links increase every month
- Brand searches ("devsynx") grow beyond about 90 impressions a month
- Pakistan average position improves from 19.9 toward 12
- Number of queries on page 1 (position ≤ 10) grows week over week
- GA4 `generate_lead` events per week (once connected)

## 30-day recheck (around 5 January 2027)

1. Search Console: clicks and impressions for 6 Dec–4 Jan vs 6 Nov–5 Dec, Pakistan and UAE separately
2. Positions for: seo services in lahore, seo services in islamabad, digital marketing agency karachi, software house in islamabad, software development company dubai
3. Internal links: digital-marketing-agency-karachi should now show 226+ internal links in Search Console → Links
4. Count of new listings (Q1) and reviews (Q2)
5. Re-run `claude-seo` crawl to confirm no regressions
