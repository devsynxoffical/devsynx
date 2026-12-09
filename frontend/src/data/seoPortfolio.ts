// Verified Google Search Console results for DEVSYNX SEO clients.
// Source: Search Console exports supplied by the owner (web search, data to 6 Dec 2026).
// Only entries marked visible are included. Do not edit numbers without new screenshots.

export type SeoCountry = { country: string; clicks: number; impressions: number };
export type SeoResult = {
  slug: string;
  client: string;
  domain: string | null;
  country: string;
  niche: string;
  services: string[];
  status: string;
  headline: string;
  featured: boolean;
  gsc?: { clicks: number; impressions: number; ctr: string; avg_position: number; data_since: string; as_of: string };
  countries?: SeoCountry[];
  ai_features?: { clicks: number; impressions: number; ctr: string; data_since: string };
  monthly_clicks?: { month: string; clicks: number }[];
  top_queries?: { query: string; position: number }[];
  gbp?: { rating: number; reviews: number; calls: number | null; direction_requests: number | null; website_clicks: number | null };
  screenshots?: { gsc?: string; ai?: string };
  caseStudy?: string;
};

export const SEO_RESULTS_AS_OF = "6 December 2026";

export const seoResults: SeoResult[] = [
  {
    "slug": "progeniusstudents-com",
    "client": "Progenius Students",
    "domain": "progeniusstudents.com",
    "country": "Pakistan",
    "niche": "Student education portal",
    "services": [
      "SEO",
      "AEO",
      "GEO"
    ],
    "status": "Feature",
    "headline": "147,000 clicks and 1.01 million impressions at a 14.5% CTR",
    "featured": true,
    "gsc": {
      "clicks": 147000,
      "impressions": 1010000,
      "ctr": "14.5%",
      "avg_position": 11.3,
      "data_since": "8 Aug 2025",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "Pakistan",
        "clicks": 145427,
        "impressions": 899001
      },
      {
        "country": "India",
        "clicks": 183,
        "impressions": 12462
      },
      {
        "country": "USA",
        "clicks": 150,
        "impressions": 39019
      },
      {
        "country": "Saudi Arabia",
        "clicks": 109,
        "impressions": 2105
      }
    ],
    "ai_features": {
      "clicks": 2000,
      "impressions": 35800,
      "ctr": "5.6%",
      "data_since": "18 May 2026"
    },
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/progeniusstudents-com.webp",
      "ai": "/portfolio-assets/seo-gsc/progeniusstudents-com-ai.webp"
    },
    "caseStudy": "/clients/progenius-students-seo/"
  },
  {
    "slug": "worldwidedatahub-com",
    "client": "Worldwide Data Hub",
    "domain": "worldwidedatahub.com",
    "country": "USA",
    "niche": "B2B email and phone data",
    "services": [
      "SEO",
      "AEO"
    ],
    "status": "Feature",
    "headline": "3,900 clicks and 183,000 impressions from buyers in 6+ countries",
    "featured": true,
    "gsc": {
      "clicks": 3900,
      "impressions": 183000,
      "ctr": "2.1%",
      "avg_position": 38.9,
      "data_since": "8 Aug 2025",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "India",
        "clicks": 481,
        "impressions": 9252
      },
      {
        "country": "UAE",
        "clicks": 367,
        "impressions": 2395
      },
      {
        "country": "Pakistan",
        "clicks": 362,
        "impressions": 5534
      },
      {
        "country": "Singapore",
        "clicks": 251,
        "impressions": 1660
      },
      {
        "country": "Nigeria",
        "clicks": 198,
        "impressions": 3582
      },
      {
        "country": "USA",
        "clicks": 182,
        "impressions": 83970
      }
    ],
    "ai_features": {
      "clicks": 89,
      "impressions": 2020,
      "ctr": "4.4%",
      "data_since": "18 May 2026"
    },
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/worldwidedatahub-com.webp"
    }
  },
  {
    "slug": "ustaad-ae",
    "client": "Ustaad.ae",
    "domain": "ustaad.ae",
    "country": "UAE",
    "niche": "Online tutoring",
    "services": [
      "SEO",
      "AEO",
      "GEO"
    ],
    "status": "Feature",
    "headline": "Clicks up 129% and impressions up 398% in 3 months",
    "featured": true,
    "gsc": {
      "clicks": 1290,
      "impressions": 129000,
      "ctr": "1%",
      "avg_position": 11.4,
      "data_since": "18 May 2026",
      "as_of": "2026-12-06"
    },
    "ai_features": {
      "clicks": 312,
      "impressions": 25000,
      "ctr": "1.2%",
      "data_since": "18 May 2026"
    },
    "monthly_clicks": [
      {
        "month": "2026-06",
        "clicks": 67
      },
      {
        "month": "2026-07",
        "clicks": 97
      },
      {
        "month": "2026-08",
        "clicks": 167
      },
      {
        "month": "2026-09",
        "clicks": 305
      },
      {
        "month": "2026-10",
        "clicks": 233
      },
      {
        "month": "2026-11",
        "clicks": 321
      }
    ],
    "top_queries": [
      {
        "query": "online tutoring uae",
        "position": 10.1
      },
      {
        "query": "a level tutor",
        "position": 9.5
      },
      {
        "query": "physics tutor uae",
        "position": 5.4
      },
      {
        "query": "uae tutors",
        "position": 6.2
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/ustaad-ae.webp",
      "ai": "/portfolio-assets/seo-gsc/ustaad-ae-ai.webp"
    },
    "caseStudy": "/clients/ustaad-ae/"
  },
  {
    "slug": "rboaccounting-ae",
    "client": "RBO Accounting",
    "domain": "rboaccounting.ae",
    "country": "UAE",
    "niche": "Accounting firm, Ajman Free Zone",
    "services": [
      "SEO",
      "AEO",
      "GBP"
    ],
    "status": "Feature",
    "headline": "45,000 search impressions in 4 months plus a 5-star Google Business Profile",
    "featured": true,
    "gsc": {
      "clicks": 181,
      "impressions": 45100,
      "ctr": "0.4%",
      "avg_position": 41.9,
      "data_since": "9 Aug 2026",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "UAE",
        "clicks": 79,
        "impressions": 40276
      },
      {
        "country": "UK",
        "clicks": 39,
        "impressions": 320
      },
      {
        "country": "Pakistan",
        "clicks": 22,
        "impressions": 327
      },
      {
        "country": "India",
        "clicks": 15,
        "impressions": 1100
      },
      {
        "country": "Egypt",
        "clicks": 5,
        "impressions": 150
      },
      {
        "country": "Saudi Arabia",
        "clicks": 4,
        "impressions": 168
      },
      {
        "country": "USA",
        "clicks": 2,
        "impressions": 787
      }
    ],
    "ai_features": {
      "clicks": 33,
      "impressions": 3400,
      "ctr": "1%",
      "data_since": "9 Aug 2026"
    },
    "gbp": {
      "rating": 5.0,
      "reviews": 2,
      "calls": null,
      "direction_requests": null,
      "website_clicks": null
    },
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/rboaccounting-ae.webp"
    },
    "caseStudy": "/clients/rbo-accounting/"
  },
  {
    "slug": "alphaaheadllc-com",
    "client": "Alpha Ahead LLC",
    "domain": "alphaaheadllc.com",
    "country": "USA",
    "niche": "Virtual assistant agency",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "300 clicks at a 9.1% CTR",
    "featured": false,
    "gsc": {
      "clicks": 300,
      "impressions": 3300,
      "ctr": "9.1%",
      "avg_position": 19.2,
      "data_since": "8 Aug 2025 (gap Jan to Nov 2026)",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "Pakistan",
        "clicks": 237,
        "impressions": 895
      },
      {
        "country": "USA",
        "clicks": 18,
        "impressions": 1311
      },
      {
        "country": "UAE",
        "clicks": 18,
        "impressions": 202
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/alphaaheadllc-com.webp"
    },
    "caseStudy": "/clients/alpha-ahead-llc/"
  },
  {
    "slug": "nw-canvas-com",
    "client": "NW Canvas",
    "domain": "nw-canvas.com",
    "country": "Pakistan",
    "niche": "Tent and canvas manufacturer",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "249 clicks and 46,200 impressions from buyers in 6 countries",
    "featured": false,
    "gsc": {
      "clicks": 249,
      "impressions": 46200,
      "ctr": "0.5%",
      "avg_position": 24.0,
      "data_since": "8 Aug 2025",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "Pakistan",
        "clicks": 70,
        "impressions": 1049
      },
      {
        "country": "USA",
        "clicks": 53,
        "impressions": 25270
      },
      {
        "country": "Canada",
        "clicks": 16,
        "impressions": 2225
      },
      {
        "country": "UK",
        "clicks": 12,
        "impressions": 5102
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/nw-canvas-com.webp"
    },
    "caseStudy": "/clients/nw-canvas/"
  },
  {
    "slug": "milliondollarmedia-us",
    "client": "Million Dollar Media",
    "domain": "milliondollarmedia.us",
    "country": "USA",
    "niche": "Content and brand agency",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "171 clicks at a 2.4% CTR, average position 13.9",
    "featured": false,
    "gsc": {
      "clicks": 171,
      "impressions": 7280,
      "ctr": "2.4%",
      "avg_position": 13.9,
      "data_since": "4 Feb 2026",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "USA",
        "clicks": 127,
        "impressions": 6010
      },
      {
        "country": "India",
        "clicks": 17,
        "impressions": 187
      },
      {
        "country": "Pakistan",
        "clicks": 12,
        "impressions": 87
      }
    ],
    "ai_features": {
      "clicks": 4,
      "impressions": 366,
      "ctr": "1.1%",
      "data_since": "18 May 2026"
    },
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/milliondollarmedia-us.webp"
    },
    "caseStudy": "/clients/million-dollar-media/"
  },
  {
    "slug": "alphamediassist-com",
    "client": "Alpha Medi Assist",
    "domain": "alphamediassist.com",
    "country": "USA",
    "niche": "Medical billing",
    "services": [
      "SEO",
      "AEO"
    ],
    "status": "Show",
    "headline": "Impressions up from 471 to 9,788 in 3 months",
    "featured": false,
    "gsc": {
      "clicks": 163,
      "impressions": 23100,
      "ctr": "0.7%",
      "avg_position": 36.2,
      "data_since": "8 Aug 2025",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "USA",
        "clicks": 69,
        "impressions": 18060
      },
      {
        "country": "Pakistan",
        "clicks": 59,
        "impressions": 454
      },
      {
        "country": "India",
        "clicks": 11,
        "impressions": 1738
      },
      {
        "country": "UK",
        "clicks": 10,
        "impressions": 359
      }
    ],
    "ai_features": {
      "clicks": 7,
      "impressions": 1090,
      "ctr": "0.6%",
      "data_since": "18 May 2026"
    },
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/alphamediassist-com.webp"
    },
    "caseStudy": "/clients/alphamedi-assist/"
  },
  {
    "slug": "sevenfigurestudio-us",
    "client": "Seven Figure Studio",
    "domain": "sevenfigurestudio.us",
    "country": "USA",
    "niche": "UGC and video ads studio",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "Top 5 for ugc jobs remote within 7 weeks",
    "featured": false,
    "gsc": {
      "clicks": 54,
      "impressions": 8410,
      "ctr": "0.6%",
      "avg_position": 31.4,
      "data_since": "19 Oct 2026",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "USA",
        "clicks": 33,
        "impressions": 7095
      },
      {
        "country": "India",
        "clicks": 4,
        "impressions": 98
      },
      {
        "country": "Pakistan",
        "clicks": 4,
        "impressions": 53
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/sevenfigurestudio-us.webp"
    },
    "caseStudy": "/clients/seven-figure-studio/"
  },
  {
    "slug": "mespl-com-pk",
    "client": "MESPL",
    "domain": "mespl.com.pk",
    "country": "Pakistan",
    "niche": "Engineering, MEP and solar",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "Average position 11.8 within 3 weeks of launch",
    "featured": false,
    "gsc": {
      "clicks": 53,
      "impressions": 5120,
      "ctr": "1%",
      "avg_position": 11.8,
      "data_since": "18 Nov 2026",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "Pakistan",
        "clicks": 49,
        "impressions": 4411
      },
      {
        "country": "Saudi Arabia",
        "clicks": 1,
        "impressions": 36
      },
      {
        "country": "Canada",
        "clicks": 1,
        "impressions": 16
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/mespl-com-pk.webp"
    }
  },
  {
    "slug": "zingoassist-us",
    "client": "Zingo Assist",
    "domain": "zingoassist.us",
    "country": "USA",
    "niche": "Real estate virtual assistants",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "Impressions up from 81 to 2,639 in 3 months",
    "featured": false,
    "gsc": {
      "clicks": 31,
      "impressions": 3040,
      "ctr": "1%",
      "avg_position": 19.0,
      "data_since": "6 Nov 2025",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "USA",
        "clicks": 17,
        "impressions": 2743
      },
      {
        "country": "Pakistan",
        "clicks": 5,
        "impressions": 53
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/zingoassist-us.webp"
    },
    "caseStudy": "/clients/zingo-assist/"
  },
  {
    "slug": "bestseocompany-us",
    "client": "Best SEO Company",
    "domain": "bestseocompany.us",
    "country": "USA",
    "niche": "SEO agency",
    "services": [
      "SEO"
    ],
    "status": "Show",
    "headline": "210,000 impressions in the first 3 weeks",
    "featured": false,
    "gsc": {
      "clicks": 9,
      "impressions": 210000,
      "ctr": "0%",
      "avg_position": 25.7,
      "data_since": "17 Nov 2026",
      "as_of": "2026-12-06"
    },
    "countries": [
      {
        "country": "USA",
        "clicks": 3,
        "impressions": 201256
      },
      {
        "country": "Netherlands",
        "clicks": 0,
        "impressions": 5686
      },
      {
        "country": "UK",
        "clicks": 0,
        "impressions": 593
      }
    ],
    "screenshots": {
      "gsc": "/portfolio-assets/seo-gsc/bestseocompany-us.webp"
    }
  },
  {
    "slug": "qualified-leadsx-gbp",
    "client": "Qualified LeadsX",
    "domain": null,
    "country": "India",
    "niche": "Lead generation agency",
    "services": [
      "GBP"
    ],
    "status": "Show",
    "headline": "Verified Google Business Profile rated 5.0",
    "featured": false,
    "gbp": {
      "rating": 5.0,
      "reviews": 3,
      "calls": null,
      "direction_requests": null,
      "website_clicks": null
    },
    "caseStudy": "/clients/qualified-leads-x/"
  }
];
