/** Open roles shown on /careers/, on each role page and in the application form. */
export type OpenRole = {
  slug: string;
  title: string;
  metaTitle: string;
  /** Short label shown on cards. */
  type: string;
  /** schema.org employmentType */
  employmentType: "INTERN" | "FULL_TIME";
  department: string;
  location: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  youGet: string[];
  datePosted: string;
};

/**
 * Hiring switch. false = no open roles: openings, job schema and the application
 * form are hidden everywhere and the role pages say the position is closed.
 * Set to true (and refresh datePosted) to reopen the roles below.
 */
export const HIRING: boolean = false;

export const ALL_ROLES: OpenRole[] = [
  {
    slug: "social-media-intern",
    title: "Social Media Intern",
    metaTitle: "Paid Social Media Internship in Rawalpindi",
    type: "Paid internship",
    employmentType: "INTERN",
    department: "Marketing",
    location: "Rawalpindi office (Old Airport Road, Chaklala Cantt.)",
    summary:
      "A paid internship for someone who enjoys making content. You will help plan, create and publish posts for DEVSYNX and learn how a software house markets itself.",
    about:
      "You will work with our marketing team on the DEVSYNX pages on Instagram, Facebook, LinkedIn and TikTok. The internship is paid, and you will have a senior team member to learn from and to review your work.",
    responsibilities: [
      "Plan a weekly content calendar with the marketing team",
      "Design posts, carousels and stories in Canva or a similar tool",
      "Shoot and edit short videos and reels on a phone",
      "Write clear captions in English, and in Urdu where it fits",
      "Publish posts on schedule and reply to comments and messages",
      "Note what performs well each week and suggest what to try next",
    ],
    requirements: [
      "A student or fresh graduate (any field) with a real interest in social media",
      "Good written English",
      "Comfortable with Canva and a phone video editor such as CapCut",
      "Reliable, on time and willing to learn from feedback",
    ],
    niceToHave: [
      "A page, channel or account you have grown yourself",
      "Basic knowledge of Meta Business Suite or LinkedIn pages",
      "Interest in technology, apps and AI",
    ],
    youGet: [
      "A paid internship with a monthly stipend",
      "Real work on a company brand, with your posts going live",
      "Guidance and feedback from a senior team member",
      "An experience letter when you complete the internship",
    ],
    datePosted: "2026-12-15",
  },
  {
    slug: "business-developer",
    title: "Business Developer",
    metaTitle: "Business Developer Job in Rawalpindi",
    type: "Paid role",
    employmentType: "FULL_TIME",
    department: "Sales",
    location: "Rawalpindi office (Old Airport Road, Chaklala Cantt.)",
    summary:
      "Find and win new clients for our web, mobile app, AI automation and SEO services, in Pakistan and abroad.",
    about:
      "You will be the first person a potential client talks to. You will find leads, understand what the client needs, work with our developers on the proposal and follow up until the project is signed.",
    responsibilities: [
      "Find new leads through LinkedIn, freelance platforms, email and referrals",
      "Reply to enquiries from the website and WhatsApp quickly and professionally",
      "Hold discovery calls to understand what the client needs",
      "Prepare proposals and quotes with the technical team",
      "Follow up with leads and keep the pipeline up to date",
      "Hand over signed projects to the delivery team with clear notes",
    ],
    requirements: [
      "Confident spoken and written English",
      "Experience in sales or business development, ideally for software or digital services",
      "Able to explain websites, apps and SEO in simple words",
      "Organised follow-up: you do not let a lead go cold",
    ],
    niceToHave: [
      "Experience with Upwork, Fiverr or LinkedIn outreach",
      "Experience selling to clients in the Gulf, the UK or the US",
      "A record of deals you have closed",
    ],
    youGet: [
      "A paid position in a growing software house",
      "A full range of services to sell: websites, apps, AI automation and SEO",
      "Direct support from the founders and the technical team on every proposal",
      "Room to grow into a senior sales role as the team expands",
    ],
    datePosted: "2026-12-15",
  },
];

export const OPEN_ROLES: OpenRole[] = HIRING ? ALL_ROLES : [];

/** Roles offered in the application form. */
export const CAREER_ROLES = OPEN_ROLES.map((r) => r.title);

export const OFFICE_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Old Airport Road, Chaklala Cantt.",
  addressLocality: "Rawalpindi",
  addressRegion: "Punjab",
  addressCountry: "PK",
};
