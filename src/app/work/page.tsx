import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Portfolio } from "@/components/Portfolio";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore AI automation pipelines, proprietary AI products, and full-stack web platforms built by Emeka Builds.",
  alternates: { canonical: "/work" },
};

const caseStudies = [
  {
    name: "AI-Powered Social Media Publishing Automation",
    category: "AI Automation",
    status: "Built & Demonstrated",
    problem:
      "Preparing captions, formatting media, and publishing consistently across social platforms manually consumes hours every week.",
    solution:
      "An automated content publishing pipeline that structures content inputs, assists with formatting and metadata, and handles scheduled posting.",
    howItWorks:
      "Content items enter the workflow → AI formats copy and hashtags according to channel rules → posts are queued and published automatically.",
    tech: "AI Workflows · Platform APIs · Automation Pipelines",
  },
  {
    name: "Sermon AI",
    category: "AI Product",
    status: "In Active Development",
    problem:
      "Long-form church sermons on YouTube contain valuable teachings, but listeners struggle to search for specific topics or find exact moments.",
    solution:
      "An AI-powered sermon intelligence platform that indexes sermon transcripts and answers natural-language questions grounded in actual messages.",
    howItWorks:
      "YouTube sermons are indexed into a structured database → users ask questions in plain language → the system returns source-grounded answers with video timestamp references.",
    tech: "Next.js · TypeScript · Prisma · PostgreSQL",
    liveUrl: "https://sermon-ai-nu.vercel.app",
    repoUrl: "https://github.com/emekabuilds/sermon-ai",
  },
  {
    name: "TikTok Repost Management Automation",
    category: "AI & Browser Automation",
    status: "Built & Demonstrated",
    problem:
      "Managing or cleaning up large volumes of TikTok reposts manually requires repetitive clicking with no native bulk-management interface.",
    solution:
      "A controlled browser automation workflow that systematically detects and manages reposted items with clear execution feedback.",
    howItWorks:
      "Runs within an authenticated browser session → identifies reposted items in batches → executes controlled cleanup actions with logging.",
    tech: "Browser Automation · JavaScript",
  },
  {
    name: "5 Senses Cuisine",
    category: "Full-Stack Web Platform",
    status: "Live in Production",
    problem:
      "Needed a dedicated digital storefront for corporate catering orders with reliable payment confirmation and customer communication.",
    solution:
      "Built a full-stack Next.js ordering platform integrated with Square payment webhooks and automated email workflows.",
    howItWorks:
      "Customers browse corporate catering packages and check out → Square webhooks verify payment events → order confirmations and notifications are triggered automatically.",
    tech: "Next.js · TypeScript · Square API · Resend · Vercel",
    liveUrl: "https://www.5sensescuisine.com",
    repoUrl: "https://github.com/emekabuilds/5senses",
  },
  {
    name: "JMB Tickets",
    category: "Full-Stack Web Platform",
    status: "Live in Production",
    problem:
      "Event organizers needed a trustworthy online ticketing flow with verifiable QR tickets and smooth local payment support.",
    solution:
      "Engineered a complete ticketing platform with Paystack checkout, cryptographic QR ticket signing, and gate scanner verification.",
    howItWorks:
      "Attendees purchase tickets via Paystack → signed QR tickets are issued → gate staff scan and validate tickets securely at entry.",
    tech: "Next.js · TypeScript · Paystack · Prisma · Vercel",
    liveUrl: "https://jmbtickets.vercel.app",
    repoUrl: "https://github.com/emekabuilds/jmbticket2",
  },
  {
    name: "Finesse Touch",
    category: "Full-Stack Web Platform",
    status: "Live in Production",
    problem:
      "Required a clean service booking experience paired with verified payment webhooks and searchable admin management.",
    solution:
      "Built a Next.js web application with Square webhook signature verification and a structured admin search interface.",
    howItWorks:
      "Bookings and payments flow through Square → webhook verification updates internal records → admins search and manage orders from one dashboard.",
    tech: "Next.js · TypeScript · Square Webhooks · Tailwind CSS",
    liveUrl: "https://finesse-touch.vercel.app",
    repoUrl: "https://github.com/emekabuilds/finesse-touch",
  },
  {
    name: "RM Events",
    category: "Web Platform",
    status: "Live in Production",
    problem:
      "Needed an elevated, mobile-friendly digital showcase to present event services clearly to prospective clients.",
    solution:
      "Designed and deployed a responsive React web platform focused on clean presentation and fast loading.",
    howItWorks:
      "Visitors explore event services and portfolio highlights across mobile and desktop and submit enquiries directly.",
    tech: "React · Vite · Vercel",
    liveUrl: "https://www.rmeventsexperience.com",
    repoUrl: "https://github.com/emekabuilds/rmevents",
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip rounded-b-[40px] bg-white pb-12 pt-[148px] md:rounded-b-[48px] md:pb-16 md:pt-[172px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.6) 0%, rgba(218, 246, 247, 0.28) 55%, rgba(255, 255, 255, 0) 100%),
              radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.65) 0%, rgba(236, 205, 186, 0.32) 52%, rgba(255, 255, 255, 0) 100%)
            `,
          }}
        />
        <div className="relative mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[740px]">
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
              Work &amp; Case Studies
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px]">
              <span className="block font-semibold">Selected builds,</span>
              <span className="block font-normal text-[#202020]">
                documented honestly.
              </span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              Every project below is a real system we built—spanning AI
              automation workflows, proprietary products, and full-stack web
              platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive iOS Tour */}
      <Portfolio />

      {/* Detailed Structured Case Studies */}
      <section className="border-t border-black/[0.06] bg-[#FAFAFA] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[640px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              Technical breakdowns
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-[#6F6F6F]">
              The problem each build addressed, how the system works, and the
              verified technologies used.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {caseStudies.map((cs) => (
              <article
                key={cs.name}
                className="card-light rounded-[26px] p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.06] pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                        {cs.category}
                      </span>
                      <span className="text-black/20">·</span>
                      <span className="text-[11px] font-medium text-[#202020]">
                        {cs.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                      {cs.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4">
                    {cs.liveUrl && (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-[8px] bg-[#202020] px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-black"
                      >
                        Live site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {cs.repoUrl && (
                      <a
                        href={cs.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                      Problem
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#202020]">
                      {cs.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                      Solution
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#202020]">
                      {cs.solution}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                      How It Works
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#202020]">
                      {cs.howItWorks}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-black/[0.06] pt-4">
                  <span className="text-[12.5px] font-medium text-[#6F6F6F]">
                    Verified stack:{" "}
                    <strong className="font-medium text-[#121212]">
                      {cs.tech}
                    </strong>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
