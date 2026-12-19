export const PRIMARY_CTA = {
  label: "Book a Demo",
  href: "/book-demo",
};

export const SECONDARY_CTA = {
  label: "See How It Works",
  href: "/how-it-works",
};

export const SITE_INFO = {
  name: "Mendly",
  domain: "https://getmendlyai.com",
  tagline: "We find your biggest bottleneck and mend it with AI.",
  founder: "Husnain Akram",
  founderRole: "Founder, Full-Stack & AI Engineer",
  email: "info@getmendlyai.com",
  founderEmail: "husnainakram@getmendlyai.com",
  bookingUrl: "https://calendly.com/husnainn-akram",
  regions: ["Saudi Arabia", "UAE", "Middle East (GCC)", "United Kingdom"],
  socials: {
    linkedin: "https://www.linkedin.com/company/122674000/",
    instagram: "https://www.instagram.com/getmendlyai/?hl=en",
    facebook: "https://www.facebook.com/profile.php?id=61597545394953",
  },
};

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  category: "Prospecting & Outreach" | "AI & Connected Systems";
  shortDesc: string;
  problem: string;
  whatMendlyDoes: string;
  goodFitWhen: string;
  deliverables: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    slug: "ai-prospect-research",
    number: "01",
    title: "AI Prospect Research",
    category: "Prospecting & Outreach",
    shortDesc:
      "Analyzes publicly available professional profiles, company details, and recent activity to build a clear research brief for each prospect.",
    problem:
      "Sales teams spend excessive time manually reading profiles, company pages, and posts before writing a single useful message.",
    whatMendlyDoes:
      "Turns public profile info, company context, and recent activity into a structured, verifiable research brief in minutes.",
    goodFitWhen:
      "Your team wastes hours researching prospects manually before outreach.",
    deliverables: [
      "Structured prospect research briefs",
      "Company & role context extraction",
      "Recent activity and trigger signals",
      "Verified conversation angles",
    ],
  },
  {
    slug: "ideal-customer-profiling",
    number: "02",
    title: "Ideal Customer Profiling",
    category: "Prospecting & Outreach",
    shortDesc:
      "Defines and refines your Ideal Customer Profile (ICP), including company type, decision-maker roles, market segment, and buying context.",
    problem:
      "Teams contact the wrong titles or poor-fit accounts because targeting criteria are vague.",
    whatMendlyDoes:
      "Clarifies target company types, market segments, buyer authority, and operational pain points.",
    goodFitWhen:
      "You get silence or low-fit replies from outbound outreach.",
    deliverables: [
      "Defined ICP & buyer persona matrix",
      "Decision-maker role mapping",
      "Market segment prioritization",
      "Buying-context criteria",
    ],
  },
  {
    slug: "lead-qualification",
    number: "03",
    title: "Lead Qualification",
    category: "Prospecting & Outreach",
    shortDesc:
      "Prioritizes prospects who are relevant, active, and genuinely open to a meaningful business conversation.",
    problem:
      "Reps waste energy chasing inactive profiles or people without decision-making authority.",
    whatMendlyDoes:
      "Applies the Mendly Lead Qualification Scorecard across relevance, authority, business fit, activity level, and likely need.",
    goodFitWhen:
      "Your team needs to focus on high-intent, qualified decision-makers.",
    deliverables: [
      "5-factor Lead Qualification Scorecard",
      "Authority & relevance grading",
      "Activity-level filtering",
      "Priority batch sorting",
    ],
  },
  {
    slug: "personalized-outreach-support",
    number: "04",
    title: "Personalized Outreach Support",
    category: "Prospecting & Outreach",
    shortDesc:
      "Generates research-based conversation starters and outreach drafts grounded in real prospect context rather than generic templates.",
    problem:
      "Mass-produced cold messages feel robotic and get ignored immediately.",
    whatMendlyDoes:
      "Prepares human-reviewed opening drafts referencing verified prospect research and your chosen conversation angle.",
    goodFitWhen:
      "You want every outbound message to feel personal while saving drafting time.",
    deliverables: [
      "Research-backed opening drafts",
      "Multi-channel message variations",
      "Human-review approval workflow",
      "Tone & brand alignment guidelines",
    ],
  },
  {
    slug: "problem-discovery-messaging",
    number: "05",
    title: "Problem-Discovery Messaging",
    category: "Prospecting & Outreach",
    shortDesc:
      "Supports a consultative outreach approach: understand operational or growth challenges first before pitching a solution.",
    problem:
      "Immediate product pitches trigger resistance and hurt credibility with senior buyers.",
    whatMendlyDoes:
      "Frames outreach around likely operational bottlenecks and relevant business questions.",
    goodFitWhen:
      "You sell high-trust B2B services, consulting, or custom solutions.",
    deliverables: [
      "Consultative conversation frameworks",
      "Bottleneck-focused opening angles",
      "Non-pushy follow-up sequences",
      "Reply-handling prompt guides",
    ],
  },
  {
    slug: "campaign-planning",
    number: "06",
    title: "Campaign Planning",
    category: "Prospecting & Outreach",
    shortDesc:
      "Organizes outreach into focused batches with clear target audiences, messaging angles, research steps, and follow-up schedules.",
    problem:
      "Inconsistent prospecting leads to feast-or-famine pipelines and forgotten prospects.",
    whatMendlyDoes:
      "Structures outbound into disciplined, manageable batches with clear completion rules and follow-up dates.",
    goodFitWhen:
      "Your outreach feels scattered or lacks a repeatable weekly rhythm.",
    deliverables: [
      "Batch-by-batch campaign structure",
      "Audience & messaging angle pairing",
      "Scheduled follow-up cadence",
      "Batch completion criteria",
    ],
  },
  {
    slug: "sales-workflow-design",
    number: "07",
    title: "Sales Workflow Design",
    category: "Prospecting & Outreach",
    shortDesc:
      "Builds repeatable prospecting systems including lead lists, account lists, saved searches, trackers, and connected CRM follow-ups.",
    problem:
      "Leads live across chats, spreadsheets, and inboxes with zero shared ownership.",
    whatMendlyDoes:
      "Connects lead lists, CRM stages, task reminders, AI voice/chat receptionists, and booking calendars into one pipeline.",
    goodFitWhen:
      "Follow-ups slip through the cracks between tools and team members.",
    deliverables: [
      "Central CRM pipeline & ownership rules",
      "Automated task & follow-up reminders",
      "Calendar & booking integration",
      "Repeatable weekly tracker",
    ],
  },
  {
    slug: "conversation-intelligence",
    number: "08",
    title: "Conversation Intelligence",
    category: "Prospecting & Outreach",
    shortDesc:
      "Helps teams interpret replies, identify real pain points, and choose the next best action in a sales conversation.",
    problem:
      "Teams struggle to read nuanced prospect replies or measure which messaging angles actually work.",
    whatMendlyDoes:
      "Analyzes reply themes, tracks outcomes in Sales Tracker, and feeds insights back into targeting and messaging.",
    goodFitWhen:
      "You want clear visibility into what converts conversations into booked calls.",
    deliverables: [
      "Reply interpretation & pain-point tagging",
      "Next-best-action guidance",
      "Audience & angle Insight Reports",
      "Continuous campaign refinement",
    ],
  },
];

export const PRODUCTS = [
  {
    id: "prospect-research-engine",
    name: "Mendly Prospect Research Engine",
    tag: "Research",
    shortDesc:
      "An AI research workspace that turns a prospect's public profile, company details, and recent activity into a structured research brief.",
    outcomes: [
      "Cuts manual research time from hours to minutes",
      "Surfaces verified, relevant conversation hooks",
    ],
    bestFor: "Founders, SDRs, and consultants preparing personalized outreach.",
  },
  {
    id: "outreach-assistant",
    name: "Mendly Outreach Assistant",
    tag: "Messaging",
    shortDesc:
      "A messaging assistant that creates personalized, professional outreach drafts based on verified prospect research and your chosen angle.",
    outcomes: [
      "Eliminates generic cold templates",
      "Keeps human review and approval before every send",
    ],
    bestFor: "Teams that want consultative, high-reply LinkedIn and email openers.",
  },
  {
    id: "lead-qualification-scorecard",
    name: "Mendly Lead Qualification Scorecard",
    tag: "Qualification",
    shortDesc:
      "A structured framework for scoring prospects on relevance, decision-making authority, business fit, activity level, and likely need.",
    outcomes: [
      "Stops teams from messaging the wrong people",
      "Prioritizes high-fit decision-makers first",
    ],
    bestFor: "Sales leaders and agencies managing targeted B2B prospect lists.",
  },
  {
    id: "campaign-builder",
    name: "Mendly Campaign Builder",
    tag: "Planning",
    shortDesc:
      "Organizes outreach into small, focused batches with clear messaging angles, research steps, and scheduled follow-up dates.",
    outcomes: [
      "Replaces scattered outreach with batch discipline",
      "Ensures every batch has clear completion criteria",
    ],
    bestFor: "BD teams running consistent weekly outbound campaigns.",
  },
  {
    id: "sales-tracker",
    name: "Mendly Sales Tracker",
    tag: "Pipeline",
    shortDesc:
      "A clear pipeline tracker for recording outreach status, connections, replies, follow-ups, and conversation outcomes.",
    outcomes: [
      "Prevents warm leads from being forgotten",
      "Creates shared visibility across the team",
    ],
    bestFor: "Lean teams and service providers needing structured follow-up.",
  },
  {
    id: "insight-reports",
    name: "Mendly Insight Reports",
    tag: "Analytics",
    shortDesc:
      "Market and campaign reports showing which audiences, messaging angles, and outreach approaches generate real conversations.",
    outcomes: [
      "Replaces guesswork with clear response evidence",
      "Refines ICP and messaging over every batch",
    ],
    bestFor: "Founders and growth leaders optimizing outbound ROI.",
  },
];

export const PROBLEMS = [
  {
    problem: "Manual prospect research takes too long",
    cost: "Teams spend hours reading profiles, company pages, and posts before writing one message.",
    solution:
      "Mendly Prospect Research Engine turns public profile, company, and activity data into a fast, structured brief.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
  {
    problem: "Generic outreach gets ignored",
    cost: "Mass-produced templates feel irrelevant and damage brand credibility.",
    solution:
      "Mendly Outreach Assistant drafts messages grounded in verified context and consultative problem-discovery.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
  {
    problem: "Teams contact the wrong people",
    cost: "Random title searches waste effort on contacts with no buying authority or need.",
    solution:
      "Ideal Customer Profiling + Lead Qualification Scorecard filter for genuine decision-makers.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
  {
    problem: "No clear outreach process",
    cost: "Inconsistent, ad-hoc prospecting makes pipeline unpredictable.",
    solution:
      "Mendly Campaign Builder creates a repeatable batch-by-batch workflow with clear completion rules.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
  {
    problem: "Weak follow-up discipline",
    cost: "Prospects are contacted once and forgotten when busy weeks hit.",
    solution:
      "Mendly Sales Tracker organizes follow-up schedules, statuses, and next-step reminders.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
  {
    problem: "Limited visibility into what works",
    cost: "Decisions rely on guesswork instead of knowing which angles win replies.",
    solution:
      "Mendly Insight Reports track which audiences and messages create meaningful conversations.",
    ctaLabel: "Book a Demo",
    ctaHref: "/book-demo",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Define the target",
    desc: "Define the exact type of business, buyer role, and operational or growth problem you want to explore.",
    tool: "Ideal Customer Profile",
  },
  {
    step: "02",
    title: "Build a prospect list",
    desc: "Organize qualified prospects into small, focused lists and manageable campaign batches.",
    tool: "Campaign Builder & Scorecard",
  },
  {
    step: "03",
    title: "Research each prospect",
    desc: "Review public profile, company details, and recent activity to uncover a credible conversation angle.",
    tool: "Prospect Research Engine",
  },
  {
    step: "04",
    title: "Create a personalized message",
    desc: "Prepare a research-based, problem-discovery opening draft — reviewed and approved by a human.",
    tool: "Outreach Assistant",
  },
  {
    step: "05",
    title: "Send and track",
    desc: "Verify facts, send the message manually, record the outcome, and schedule structured follow-ups.",
    tool: "Sales Tracker",
  },
  {
    step: "06",
    title: "Improve continuously",
    desc: "Use campaign evidence to refine audience targeting, conversation angles, and follow-up timing.",
    tool: "Insight Reports",
  },
];

export const DIFFERENTIATORS = [
  {
    title: "Research first, sell later",
    desc: "Understand the prospect's role, priorities, and context before deciding to pitch.",
  },
  {
    title: "Personalization with human review",
    desc: "AI handles research and drafting while your team verifies facts and approves every message.",
  },
  {
    title: "Quality over volume",
    desc: "Smaller batches of well-researched decision-makers outperform mass blasts of unqualified contacts.",
  },
  {
    title: "Built for repeatable growth",
    desc: "Prospecting becomes a structured, documented system that improves batch after batch.",
  },
  {
    title: "Consultative sales approach",
    desc: "Start conversations around real business bottlenecks, not immediate pushy product pitches.",
  },
];

export const AUDIENCES = [
  {
    role: "Founders",
    pain: "No time to manually research prospects while running delivery and product.",
    fit: "Get verified briefs and human-reviewed drafts ready to approve in minutes a day.",
    tools: ["Prospect Research Engine", "Outreach Assistant", "Insight Reports"],
  },
  {
    role: "Sales Leaders",
    pain: "Inconsistent rep outreach, weak follow-up, and zero visibility into winning angles.",
    fit: "Standardize ICP qualification, batch workflows, and team pipeline tracking.",
    tools: ["Qualification Scorecard", "Sales Tracker", "Insight Reports"],
  },
  {
    role: "Business-Development Teams",
    pain: "Hours wasted switching tabs to piece together company context before messaging.",
    fit: "One structured workspace for research, drafting, sending, and follow-up.",
    tools: ["Prospect Research Engine", "Campaign Builder", "Sales Tracker"],
  },
  {
    role: "Agencies",
    pain: "Generic cold pitches damage reputation with high-value retainer prospects.",
    fit: "Consultative, problem-discovery outreach tailored to each prospect's live activity.",
    tools: ["Outreach Assistant", "Campaign Builder", "Insight Reports"],
  },
  {
    role: "Consultants",
    pain: "Winning business requires credibility and proof of understanding before a call.",
    fit: "Start thoughtful executive conversations grounded in real operational context.",
    tools: ["Prospect Research Engine", "Outreach Assistant", "Qualification Scorecard"],
  },
  {
    role: "Service Providers",
    pain: "Leads fall through the cracks across LinkedIn DMs, emails, and missed calls.",
    fit: "Connect outbound prospecting with CRM pipelines, booking calendars, and reminders.",
    tools: ["Sales Tracker", "Campaign Builder", "CRM & Booking Workflows"],
  },
];

export const PRICING_PLANS = [
  {
    name: "Launch",
    price: "$297",
    period: "/month",
    stage: "Stage 01: Capture",
    bestFor:
      "Businesses that want to capture enquiries, respond faster, and keep new leads organized.",
    highlights: [
      "CRM & organized contact records",
      "Forms, surveys, landing pages & chat widget",
      "Missed-call text-back & Voice AI entry points",
      "Prospecting tool & lead scorecard setup",
    ],
  },
  {
    name: "Growth",
    price: "$597",
    period: "/month",
    stage: "Stages 01–02: Capture + Nurture",
    bestFor:
      "Teams that need shared conversations, lead nurturing, pipeline visibility, and consistent follow-up.",
    popular: true,
    highlights: [
      "Everything in Launch",
      "Consolidated inbox (SMS, social DMs, WhatsApp, chat)",
      "Sales pipelines, team ownership & reminders",
      "Calendars, automations & Sales Tracker view",
    ],
  },
  {
    name: "Studio",
    price: "$797",
    period: "/month",
    stage: "All 5 Stages: Capture → Reactivate",
    bestFor:
      "Businesses ready to connect sales, payments, customer advocacy, loyalty, and reactivation.",
    highlights: [
      "Everything in Growth",
      "Lead scoring, proposals, invoices & payment links",
      "Reputation, review workflows & referral tracking",
      "Segmented reactivation & newsletter campaigns",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "/month",
    stage: "Discovery-Led Custom System",
    bestFor:
      "Multi-location, high-volume, or technically complex organizations needing tailored engineering.",
    highlights: [
      "All Studio capabilities scoped to your org",
      "Custom websites, portals & role-based dashboards",
      "Bespoke APIs, webhooks & AI voice/data retrieval",
      "Multi-location architecture & dedicated testing",
    ],
  },
];