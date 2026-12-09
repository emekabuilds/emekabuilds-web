import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { Portfolio } from "@/components/Portfolio";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore AI automation pipelines, proprietary AI products, and full-stack web platforms built by EmekaBuilds.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip bg-white pb-12 pt-[148px] md:pb-16 md:pt-[176px]">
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
          <div className="max-w-[740px]">
            <span className="inline-flex h-[28px] items-center rounded-full border border-black/[0.08] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EA580C]">
              Work &amp; Case Studies
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.1] tracking-[-0.025em] text-black sm:text-[50px]">
              <span className="block font-semibold">Selected builds,</span>
              <span className="mt-1 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text font-medium text-transparent">
                documented honestly.
              </span>
            </h1>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              Real AI automations, proprietary products, and full-stack web
              platforms with full technical case studies.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive iOS Tour */}
      <Portfolio />

      {/* All Individual Case Study Cards */}
      <section className="border-t border-black/[0.06] bg-[#FAFAFA] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[640px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              All case studies
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-[#6F6F6F]">
              Open any project to read the full technical breakdown.
            </p>
          </div>

          <div className="no-scrollbar mt-12 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {PROJECTS.map((cs) => (
              <article
                key={cs.slug}
                className="flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                        {cs.category}
                      </span>
                      <span className="text-black/20">·</span>
                      <span className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#202020]">
                        {cs.engagementType}
                      </span>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#6F6F6F]">
                      {cs.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[21px] font-semibold tracking-[-0.02em] text-[#121212]">
                    <Link
                      href={`/work/${cs.slug}`}
                      className="hover:underline"
                    >
                      {cs.name}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <Link
                    href={`/work/${cs.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#121212] hover:underline"
                  >
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {cs.liveUrl && (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {cs.repoUrl && (
                      <a
                        href={cs.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12.5px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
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
