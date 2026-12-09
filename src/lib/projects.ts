export type ProjectCategory =
  | "AI & Automation"
  | "AI Product"
  | "Web Platforms";

export type EngagementType =
  | "Client Work"
  | "Proprietary Product"
  | "Automation Demonstration"
  | "Personal Tool";

export interface CaseStudyProject {
  slug: string;
  name: string;
  category: ProjectCategory;
  engagementType: EngagementType;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  keyCapabilities: string[];
  stack: string[];
  stackLabel: string;
  liveUrl?: string;
  displayUrl: string;
  repoUrl?: string;
  embedBlocked?: boolean;
  featuredOnHome?: boolean;
}

export const PROJECTS: CaseStudyProject[] = [
  {
    slug: "ai-social-media-publishing-automation",
    name: "AI-Powered Social Media Publishing Automation",
    category: "AI & Automation",
    engagementType: "Automation Demonstration",
    status: "Built & Demonstrated",
    summary:
      "End-to-end automated content pipeline that prepares, formats, and schedules social media posts across channels—reducing repetitive manual publishing work.",
    problem:
      "Maintaining consistent social media publishing requires repetitive formatting, caption writing, metadata preparation, and manual scheduling across platforms.",
    solution:
      "Built an automated publishing workflow that ingests raw content inputs, applies structured AI formatting for channel-ready copy, and manages scheduled posting.",
    howItWorks: [
      {
        step: "01",
        title: "Content Intake",
        detail:
          "Raw content ideas, media assets, or source notes enter the automation pipeline in a structured format.",
      },
      {
        step: "02",
        title: "AI Formatting & Metadata",
        detail:
          "An AI step generates platform-appropriate captions, hooks, and structured metadata aligned with brand guidelines.",
      },
      {
        step: "03",
        title: "Scheduled Publishing",
        detail:
          "Approved posts are queued and dispatched automatically to target social channels with execution status tracking.",
      },
    ],
    keyCapabilities: [
      "Structured content intake and validation",
      "AI-assisted caption and copy adaptation",
      "Automated scheduling and publishing pipeline",
      "Repeatable workflow designed for ongoing content operations",
    ],
    stack: ["AI Workflows", "Platform APIs", "Automation Pipelines"],
    stackLabel: "AI Workflows · API Integrations · Automation",
    displayUrl: "automation · social-publishing",
    embedBlocked: true,
    featuredOnHome: true,
  },
  {
    slug: "sermon-ai",
    name: "Sermon AI",
    category: "AI Product",
    engagementType: "Proprietary Product",
    status: "In Active Development",
    summary:
      "An AI-powered sermon intelligence platform that allows people to ask questions about church messages and discover answers grounded in actual sermons, with references to relevant video timestamps.",
    problem:
      "Churches publish hundreds of hours of sermons on YouTube, making it difficult for members and listeners to search for specific teachings, scriptures, or exact video moments.",
    solution:
      "Developed Sermon AI—Emeka Builds’ first proprietary AI product—to index sermon transcripts and power natural-language search grounded directly in real messages.",
    howItWorks: [
      {
        step: "01",
        title: "YouTube Sermon Indexing",
        detail:
          "Church sermon videos are ingested and stored as structured transcripts and scripture references in PostgreSQL.",
      },
      {
        step: "02",
        title: "Natural-Language Retrieval",
        detail:
          "Users ask plain-language questions about topics, themes, or scriptures across indexed messages.",
      },
      {
        step: "03",
        title: "Source-Grounded Answers & Timestamps",
        detail:
          "The platform returns clear answers anchored to actual sermon excerpts with direct links to relevant video timestamps.",
      },
    ],
    keyCapabilities: [
      "YouTube sermon content indexing",
      "Natural-language question answering",
      "Source-grounded responses tied to real sermons",
      "Timestamp-based video navigation and scripture indexing",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    stackLabel: "Next.js · Prisma · PostgreSQL",
    liveUrl: "https://sermon-ai-nu.vercel.app",
    displayUrl: "sermon-ai-nu.vercel.app",
    repoUrl: "https://github.com/emekabuilds/sermon-ai",
    featuredOnHome: true,
  },
  {
    slug: "tiktok-repost-management-automation",
    name: "TikTok Repost Management Automation",
    category: "AI & Automation",
    engagementType: "Automation Demonstration",
    status: "Built & Demonstrated",
    summary:
      "Automated browser workflow built to manage, audit, and clean up TikTok reposts systematically without tedious manual clicking.",
    problem:
      "TikTok does not provide a native bulk-management tool for reposts, forcing users and digital operators to manually click through items one by one.",
    solution:
      "Engineered a controlled browser automation workflow that systematically detects reposted items and executes batch management actions reliably.",
    howItWorks: [
      {
        step: "01",
        title: "Session-Aware Detection",
        detail:
          "Runs inside an authenticated browser session and identifies reposted items in the user’s feed.",
      },
      {
        step: "02",
        title: "Controlled Batch Execution",
        detail:
          "Steps through reposted items with paced timing to avoid erratic UI behavior or missed elements.",
      },
      {
        step: "03",
        title: "Progress Tracking",
        detail:
          "Logs completed actions clearly so the operator can monitor or pause execution at any point.",
      },
    ],
    keyCapabilities: [
      "Automated detection of reposted items",
      "Paced, controlled browser task execution",
      "Eliminates repetitive manual clicking",
      "Clear operator visibility during runs",
    ],
    stack: ["Browser Automation", "JavaScript"],
    stackLabel: "Browser Automation · JavaScript",
    displayUrl: "automation · tiktok-repost-manager",
    embedBlocked: true,
    featuredOnHome: true,
  },
  {
    slug: "5-senses-cuisine",
    name: "5 Senses Cuisine",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Corporate catering ordering platform with automated Square payment webhooks, delivery coordination, and structured email workflows.",
    problem:
      "Managing corporate catering enquiries, package selections, payment confirmations, and customer notifications manually created operational friction.",
    solution:
      "Built a full-stack Next.js ordering platform integrated with Square payment webhooks and automated Resend email notifications.",
    howItWorks: [
      {
        step: "01",
        title: "Catering Package Selection",
        detail:
          "Customers browse structured catering menus and corporate packages on desktop or mobile.",
      },
      {
        step: "02",
        title: "Verified Square Checkout & Webhooks",
        detail:
          "Payments are processed through Square with server-side webhook signature verification.",
      },
      {
        step: "03",
        title: "Automated Confirmation & Ops Sync",
        detail:
          "Order confirmations and operational email updates are dispatched automatically upon verified payment.",
      },
    ],
    keyCapabilities: [
      "Custom corporate catering storefront",
      "Square payment and webhook signature verification",
      "Automated confirmation email workflows",
      "Responsive mobile and desktop ordering experience",
    ],
    stack: ["Next.js", "TypeScript", "Square API", "Resend", "Vercel"],
    stackLabel: "Next.js · Square API · Resend",
    liveUrl: "https://www.5sensescuisine.com",
    displayUrl: "5sensescuisine.com",
    repoUrl: "https://github.com/emekabuilds/5senses",
    featuredOnHome: true,
  },
  {
    slug: "rm-events",
    name: "RM Events",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Event showcase and booking platform designed for clear visual presentation and responsive mobile browsing.",
    problem:
      "Needed a polished, mobile-ready web presence to showcase event services clearly and make it easy for prospective clients to enquire.",
    solution:
      "Designed and deployed a responsive React web platform focused on clean visual hierarchy and smooth mobile performance.",
    howItWorks: [
      {
        step: "01",
        title: "Editorial Service Presentation",
        detail:
          "Organizes event offerings and visual highlights into a clean, scannable layout.",
      },
      {
        step: "02",
        title: "Responsive Mobile Experience",
        detail:
          "Optimized for visitors browsing from social media links on mobile devices.",
      },
      {
        step: "03",
        title: "Direct Client Enquiry Flow",
        detail:
          "Guides prospective clients straight to booking and contact actions.",
      },
    ],
    keyCapabilities: [
      "Clean, responsive event portfolio showcase",
      "Fast client-side navigation with React & Vite",
      "Mobile-first visual presentation",
      "Deployed on Vercel with custom domain",
    ],
    stack: ["React", "Vite", "Vercel"],
    stackLabel: "React · Vite · Vercel",
    liveUrl: "https://www.rmeventsexperience.com",
    displayUrl: "rmeventsexperience.com",
    repoUrl: "https://github.com/emekabuilds/rmevents",
    featuredOnHome: true,
  },
  {
    slug: "jmb-tickets",
    name: "JMB Tickets",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Full-stack event ticketing system featuring cryptographic QR ticket signing, gate scanner verification, and Paystack checkout.",
    problem:
      "Event organizers needed a dependable ticketing platform that prevents counterfeit tickets while supporting smooth local Paystack checkout.",
    solution:
      "Engineered a complete Next.js ticketing platform with Paystack integration, cryptographically signed QR tickets, and a staff gate-scanning flow.",
    howItWorks: [
      {
        step: "01",
        title: "Online Ticket Purchase",
        detail:
          "Attendees select event tickets and complete payment securely through Paystack.",
      },
      {
        step: "02",
        title: "Cryptographic QR Issuance",
        detail:
          "Verified purchases generate signed QR tickets tied to the booking ledger.",
      },
      {
        step: "03",
        title: "Gate Scanner Validation",
        detail:
          "Event staff scan QR codes at entry to verify authenticity and prevent duplicate check-ins.",
      },
    ],
    keyCapabilities: [
      "Paystack payment integration and verification",
      "Cryptographically signed QR ticket generation",
      "Staff gate-scanner verification workflow",
      "Admin event and financial ledger management",
    ],
    stack: ["Next.js", "TypeScript", "Paystack", "Prisma", "Vercel"],
    stackLabel: "Next.js · TypeScript · Paystack",
    liveUrl: "https://jmbtickets.vercel.app",
    displayUrl: "jmbtickets.vercel.app",
    repoUrl: "https://github.com/emekabuilds/jmbticket2",
    featuredOnHome: true,
  },
  {
    slug: "finesse-touch",
    name: "Finesse Touch",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Service booking and payment platform with Square webhook verification and an admin search dashboard.",
    problem:
      "Required a reliable online booking flow with verified payment tracking and a fast way for staff to search customer orders.",
    solution:
      "Built a full-stack Next.js application integrating Square payment webhooks with an internal admin search interface.",
    howItWorks: [
      {
        step: "01",
        title: "Customer Booking & Payment",
        detail:
          "Clients submit bookings and complete payment via Square.",
      },
      {
        step: "02",
        title: "Webhook Verification",
        detail:
          "Server routes verify Square webhook signatures before updating booking status.",
      },
      {
        step: "03",
        title: "Admin Search & Management",
        detail:
          "Staff locate and manage customer bookings quickly through a dedicated admin search utility.",
      },
    ],
    keyCapabilities: [
      "Square webhook signature verification",
      "Fast admin order search functionality",
      "Responsive service booking interface",
      "Clean Next.js & TypeScript architecture",
    ],
    stack: ["Next.js", "TypeScript", "Square Webhooks", "Tailwind CSS"],
    stackLabel: "Next.js · Square Webhooks · Tailwind",
    liveUrl: "https://finesse-touch.vercel.app",
    displayUrl: "finesse-touch.vercel.app",
    repoUrl: "https://github.com/emekabuilds/finesse-touch",
    featuredOnHome: true,
  },
  {
    slug: "vericalis",
    name: "Vericalis",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Modern corporate web platform engineered for executive brand clarity, fast page loads, and inbound lead capture.",
    problem:
      "Needed a crisp, professional corporate website that communicates authority and converts visitors into enquiries.",
    solution:
      "Built a fast, responsive Next.js platform with structured messaging and clean visual hierarchy.",
    howItWorks: [
      {
        step: "01",
        title: "Clear Positioning Architecture",
        detail:
          "Structures core services and brand messaging for immediate executive readability.",
      },
      {
        step: "02",
        title: "Optimized Next.js Delivery",
        detail:
          "Static and edge-ready rendering ensures fast load times across devices.",
      },
      {
        step: "03",
        title: "Streamlined Enquiry Path",
        detail:
          "Guides prospective clients cleanly from service overview to contact.",
      },
    ],
    keyCapabilities: [
      "Executive-grade corporate web design",
      "Responsive layout across mobile and desktop",
      "Fast production deployment on Vercel",
    ],
    stack: ["Next.js", "TypeScript", "Vercel"],
    stackLabel: "Next.js · TypeScript · Vercel",
    liveUrl: "https://vericalis.vercel.app",
    displayUrl: "vericalis.vercel.app",
    repoUrl: "https://github.com/emekabuilds/vericalis",
  },
  {
    slug: "techify-network",
    name: "Techify Network",
    category: "Web Platforms",
    engagementType: "Client Work",
    status: "Live in Production",
    summary:
      "Technology brand website with structured service positioning, interactive device previews, and a custom enquiry API.",
    problem:
      "Needed a cohesive digital studio website capable of showcasing multi-category creative and web work alongside a working enquiry backend.",
    solution:
      "Engineered a Next.js platform with interactive work galleries, device mockups, and a Prisma-backed enquiry route.",
    howItWorks: [
      {
        step: "01",
        title: "Interactive Work Gallery",
        detail:
          "Visitors filter projects by category and inspect interactive device previews.",
      },
      {
        step: "02",
        title: "Project Estimation & Enquiry",
        detail:
          "Prospective clients submit structured project enquiries through a validated API endpoint.",
      },
      {
        step: "03",
        title: "Database-Backed Storage",
        detail:
          "Prisma models support structured project and enquiry management.",
      },
    ],
    keyCapabilities: [
      "Interactive multi-category portfolio gallery",
      "Custom Next.js API route for enquiries",
      "Prisma data layer and responsive UI",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    stackLabel: "Next.js · Prisma · Tailwind",
    liveUrl: "https://techify-network.vercel.app",
    displayUrl: "techify-network.vercel.app",
    repoUrl: "https://github.com/emekabuilds/Techify",
  },
  {
    slug: "sportyextension",
    name: "SportyExtension",
    category: "AI & Automation",
    engagementType: "Personal Tool",
    status: "Built & Deployed",
    summary:
      "Browser workflow automation extension paired with an encrypted Vercel Blob status relay and over-the-air script updates.",
    problem:
      "Monitoring balance thresholds and executing repetitive browser wallet workflows manually required constant tab switching.",
    solution:
      "Built a Chrome Manifest V3 extension paired with serverless Vercel Functions for encrypted read-only phone status relay and OTA script updates.",
    howItWorks: [
      {
        step: "01",
        title: "Background Monitoring",
        detail:
          "The Chrome extension monitors configured thresholds cleanly in the background.",
      },
      {
        step: "02",
        title: "Encrypted Status Relay",
        detail:
          "Vercel serverless endpoints encrypt status updates with AES-256-GCM and store them privately in Vercel Blob.",
      },
      {
        step: "03",
        title: "OTA Script Delivery",
        detail:
          "An `/api/ota` endpoint allows controlled script updates without manual re-packaging.",
      },
    ],
    keyCapabilities: [
      "Chrome Manifest V3 background & content scripts",
      "AES-256-GCM encrypted Vercel Blob state relay",
      "Serverless OTA update endpoint on Vercel",
    ],
    stack: ["Chrome Extension", "JavaScript", "Vercel Functions", "Vercel Blob"],
    stackLabel: "Chrome Extension · Vercel Functions",
    liveUrl: "https://sportyextension.vercel.app",
    displayUrl: "sportyextension.vercel.app",
    repoUrl: "https://github.com/emekabuilds/sportyextension",
  },
];

export function getProjectBySlug(slug: string): CaseStudyProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
