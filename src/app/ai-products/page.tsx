import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "AI Products",
  description:
    "Proprietary AI-powered products developed and owned by Emeka Builds, starting with Sermon AI.",
  alternates: { canonical: "/ai-products" },
};

const currentCapabilities = [
  {
    title: "YouTube Sermon Content Indexing",
    detail:
      "Ingests and structures sermon transcripts from YouTube channels into a searchable database.",
  },
  {
    title: "Natural-Language Questions",
    detail:
      "Allows users to ask everyday questions about topics, teachings, or scriptures covered in church messages.",
  },
  {
    title: "Source-Grounded Answers",
    detail:
      "Generates responses anchored directly to actual indexed sermon content rather than generic, unverified text.",
  },
  {
    title: "Relevant Sermon References & Timestamps",
    detail:
      "Links answers back to specific sermons and video timestamps so listeners can jump straight to the exact moment.",
  },
];

const plannedCapabilities = [
  "Expanded multi-church channel workspaces and custom organization portals",
  "Saved study collections, sermon summaries, and shareable scripture notes",
  "Deeper audio/video ingestion pipelines beyond YouTube sources",
];

export default function AiProductsPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip rounded-b-[40px] bg-white pb-16 pt-[148px] md:rounded-b-[48px] md:pb-24 md:pt-[172px]">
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
              Division 03 · AI Products
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px]">
              <span className="block font-semibold">Proprietary AI products,</span>
              <span className="block font-normal text-[#202020]">
                built to solve real-world problems.
              </span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              Alongside client engineering, Emeka Builds develops and owns
              focused AI-powered software products—starting with Sermon AI.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Product: Sermon AI */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="rounded-[32px] bg-[#111111] p-8 text-white sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
              <div>
                <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                  First Proprietary Product · Active Development
                </span>
                <h2 className="mt-4 text-[30px] font-semibold tracking-[-0.02em] text-white sm:text-[40px]">
                  Sermon AI
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://sermon-ai-nu.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[42px] items-center gap-1.5 rounded-[10px] bg-white px-5 text-[14px] font-semibold text-[#121212] transition-colors hover:bg-white/90"
                >
                  Preview Sermon AI
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-[42px] items-center rounded-[10px] border border-white/20 px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  Request Early Access
                </Link>
              </div>
            </div>

            <p className="mt-8 max-w-[760px] text-[17px] leading-[1.65] text-white/85">
              An AI-powered sermon intelligence platform that allows people to
              ask questions about church messages and discover answers grounded
              in actual sermons, with references to relevant video timestamps.
            </p>

            {/* Clear Distinction: Current vs Planned */}
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/55">
                  Current Core Capabilities
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {currentCapabilities.map((item) => (
                    <div
                      key={item.title}
                      className="card-dark rounded-[20px] p-5"
                    >
                      <h4 className="text-[15.5px] font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-[13.5px] leading-[1.55] text-white/65">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="card-dark h-full rounded-[22px] p-6">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/55">
                    Planned Roadmap (Not Yet Live)
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-white/60">
                    We clearly separate what is built today from what is planned
                    next:
                  </p>
                  <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.55] text-white/80">
                    {plannedCapabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Interested in Sermon AI or partnering on an AI product?"
        subheading="Reach out for early access, church pilot enquiries, or to discuss building a practical AI product for your organization."
        ctaLabel="Get in Touch"
      />
    </main>
  );
}
