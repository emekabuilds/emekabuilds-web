import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { Portfolio } from "@/components/Portfolio";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore AI automation pipelines, proprietary AI products, and full-stack web platforms built by Emeka Builds.",
  alternates: { canonical: "/work" },
};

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
              Every project below has its own detailed case study covering the
              problem, solution, system architecture, and verified technologies.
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
