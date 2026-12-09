import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AiProductsVectorVisual } from "@/components/DivisionVisuals";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "AI Products",
  description:
    "Proprietary AI-powered products developed and owned by EmekaBuilds, starting with Sermon AI.",
  alternates: { canonical: "/ai-products" },
};

const currentCapabilities = [
  {
    title: "YouTube Sermon Indexing",
    detail: "Ingests church sermon transcripts into a searchable database.",
  },
  {
    title: "Natural-Language Questions",
    detail: "Ask everyday questions about teachings or scriptures.",
  },
  {
    title: "Source-Grounded Answers",
    detail: "Responses anchored directly to actual indexed sermons.",
  },
  {
    title: "Timestamp Navigation",
    detail: "Links answers straight to the exact video moment.",
  },
];

const plannedCapabilities = [
  "Multi-church workspaces and organization portals",
  "Saved study collections and shareable scripture notes",
  "Audio/video ingestion beyond YouTube sources",
];

export default function AiProductsPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip bg-white pb-16 pt-[148px] md:pb-24 md:pt-[176px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(95% 78% at -22% 84%, rgba(56, 189, 248, 0.28) 0%, rgba(14, 165, 233, 0.12) 48%, rgba(255, 255, 255, 0) 100%),
              radial-gradient(82% 72% at 114% 80%, rgba(249, 115, 22, 0.24) 0%, rgba(251, 146, 60, 0.12) 48%, rgba(255, 255, 255, 0) 100%)
            `,
          }}
        />
        <div className="relative mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex h-[28px] items-center rounded-full border border-black/[0.08] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EA580C]">
                Division 03 · AI Products
              </span>
              <h1 className="mt-5 text-[34px] leading-[1.1] tracking-[-0.025em] text-black sm:text-[50px]">
                <span className="block font-semibold">Proprietary AI products,</span>
                <span className="mt-1 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text font-medium text-transparent">
                  built in-house.
                </span>
              </h1>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
                Alongside client builds, EmekaBuilds develops and owns focused
                AI software—starting with Sermon AI.
              </p>
            </div>

            <div className="rounded-[28px] border border-black/[0.08] bg-white/90 py-4 lg:col-span-5">
              <AiProductsVectorVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product: Sermon AI */}
      <section className="border-y border-black/[0.06] bg-[#F7F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="rounded-[32px] bg-[#111111] p-8 text-white sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
              <div>
                <span className="inline-flex rounded-full bg-[#FB923C]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FDBA74]">
                  First Product · In Development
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
                  className="inline-flex h-[42px] items-center gap-1.5 rounded-full bg-white px-6 text-[14px] font-semibold text-[#121212] transition-colors hover:bg-white/90"
                >
                  Preview Sermon AI
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact?service=ai-products"
                  className="inline-flex h-[42px] items-center rounded-full border border-white/20 px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  Request Early Access
                </Link>
              </div>
            </div>

            <p className="mt-7 max-w-[740px] text-[16.5px] leading-[1.6] text-white/85">
              An AI-powered sermon intelligence platform that allows people to
              ask questions about church messages and discover answers grounded
              in actual sermons, with references to relevant video timestamps.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                  Current Core Capabilities
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {currentCapabilities.map((item) => (
                    <div
                      key={item.title}
                      className="card-dark rounded-[20px] p-5"
                    >
                      <h4 className="text-[15px] font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-[1.55] text-white/65">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="card-dark h-full rounded-[22px] p-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FDBA74]">
                    Planned Roadmap (Not Yet Live)
                  </h3>
                  <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.55] text-white/80">
                    {plannedCapabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB923C]" />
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
        heading="Interested in Sermon AI or building an AI product?"
        subheading="Reach out for early access, pilot enquiries, or custom AI product engineering."
        ctaLabel="Get in Touch"
        href="/contact?service=ai-products"
      />
    </main>
  );
}
