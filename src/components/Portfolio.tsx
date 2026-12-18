"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCw,
  Wifi,
} from "lucide-react";
import { PROJECTS } from "@/lib/projects";

const automationCaseStudies = PROJECTS.filter(
  (p) => p.category === "AI & Automation"
);

const webTourProjects = PROJECTS.filter(
  (p) =>
    p.category !== "AI & Automation" &&
    (Boolean(p.liveUrl) || p.slug === "sermon-ai")
).sort((a, b) => Number(Boolean(a.embedBlocked)) - Number(Boolean(b.embedBlocked)));

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);
  const [loadedSlugs, setLoadedSlugs] = useState<Record<string, boolean>>({});
  const [visitedSlugs, setVisitedSlugs] = useState<string[]>([
    webTourProjects[0]?.slug ?? "",
  ]);

  const safeIndex = activeIndex >= webTourProjects.length ? 0 : activeIndex;
  const activeProject = webTourProjects[safeIndex];

  const selectIndex = (idx: number) => {
    setActiveIndex(idx);
    const slug = webTourProjects[idx]?.slug;
    if (slug) {
      setVisitedSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
    }
  };

  const handlePrev = () => {
    selectIndex(
      (safeIndex - 1 + webTourProjects.length) % webTourProjects.length
    );
  };

  const handleNext = () => {
    selectIndex((safeIndex + 1) % webTourProjects.length);
  };

  return (
    <section id="work" className="overflow-x-clip">
      {/* PART 1: AI Automation & Browser Systems — Bold Brand Orange Band */}
      <div className="bg-[#EA580C] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[660px] text-center"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EA580C]">
              Featured Projects
            </span>
            <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
              <span className="block font-semibold">
                AI Automation &amp; Browser Systems
              </span>
              <span className="block font-normal text-white/90">
                detailed case studies.
              </span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.5] text-white/85">
              Workflow pipelines and browser automations engineered to remove
              repetitive manual operations.
            </p>
          </motion.div>

          {/* Horizontal Swipe Cards on Mobile, 3-Col Grid on Desktop — Zero Shadow */}
          <div className="no-scrollbar mt-12 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {automationCaseStudies.map((item) => (
              <article
                key={item.slug}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-[24px] bg-white p-6 transition-transform duration-300 hover:-translate-y-1 md:w-auto md:max-w-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                      {item.engagementType}
                    </span>
                    <span className="text-[11px] font-medium text-[#202020]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-[#121212]">
                    <Link href={`/work/${item.slug}`} className="hover:underline">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[#6F6F6F]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
                  <Link
                    href={`/work/${item.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#121212] hover:underline"
                  >
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2: Redesigned Editorial Studio Stage — Interactive Mobile Tour */}
      <div className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-[620px] text-center">
            <span className="inline-flex h-[28px] items-center rounded-full border border-black/[0.08] bg-[#F7F7F5] px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
              Web Platforms &amp; AI Products
            </span>
            <h3 className="mt-4 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#121212] sm:text-[36px]">
              Tour live builds inside the frame.
            </h3>
          </div>

          {/* Clean Wrapped Pill Switcher — Zero Cut-off on Any Screen */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
            {webTourProjects.map((project, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => selectIndex(idx)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "bg-[#F4F4F5] text-[#6F6F6F] hover:bg-black/[0.08] hover:text-[#121212]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tour-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#121212]"
                    />
                  )}
                  <span className="relative z-10">{project.name}</span>
                </button>
              );
            })}
          </div>

          {/* Unified Split Studio Stage */}
          <div className="relative mt-8 overflow-hidden rounded-[32px] border border-black/[0.07] bg-[#F7F7F5] p-6 sm:p-10 lg:p-12">
            {/* Subtle Studio Corner Wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-75"
              style={{
                background: `
                  radial-gradient(65% 65% at 0% 100%, rgba(56, 189, 248, 0.14) 0%, transparent 70%),
                  radial-gradient(60% 60% at 100% 0%, rgba(249, 115, 22, 0.12) 0%, transparent 70%)
                `,
              }}
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Editorial Project Spotlight */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[12px] leading-none">
                      <span className="font-semibold tracking-[0.06em] text-[#6F6F6F]">
                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                        {String(webTourProjects.length).padStart(2, "0")}
                      </span>
                      <span className="text-black/25">·</span>
                      <span className="font-semibold uppercase tracking-[0.06em] text-[#0284C7]">
                        {activeProject.engagementType}
                      </span>
                      <span className="text-black/25">·</span>
                      <span className="font-medium text-[#202020]">
                        {activeProject.status}
                      </span>
                    </div>

                    <h4 className="mt-5 text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#121212] sm:text-[36px]">
                      {activeProject.name}
                    </h4>

                    <p className="mt-4 max-w-[460px] text-[15.5px] leading-[1.6] text-[#6F6F6F]">
                      {activeProject.summary}
                    </p>

                    {/* Verified Stack Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-black/[0.07] bg-white px-3.5 py-1 text-[12px] font-medium text-[#202020]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Crisp Pill Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${activeProject.slug}`}
                        className="group inline-flex h-[44px] items-center gap-2 rounded-full bg-[#202020] px-6 text-[13.5px] font-medium text-white transition-all hover:bg-black active:scale-[0.98]"
                      >
                        Read Case Study
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      {activeProject.liveUrl ? (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-[44px] items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-5 text-[13.5px] font-medium text-[#121212] transition-colors hover:bg-black/[0.03]"
                        >
                          Open Live Site
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : activeProject.slug === "sermon-ai" ? (
                        <Link
                          href="/contact?service=ai-products"
                          className="inline-flex h-[44px] items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-5 text-[13.5px] font-medium text-[#121212] transition-colors hover:bg-black/[0.03]"
                        >
                          Request Access Link
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ) : null}
                      {activeProject.repoUrl && (
                        <a
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 text-[13px] font-medium text-[#6F6F6F] transition-colors hover:text-[#121212]"
                        >
                          GitHub →
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Navigation Controls */}
                <div className="mt-10 flex items-center gap-3 border-t border-black/[0.07] pt-6">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#202020] transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#202020] transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="ml-2 text-[12.5px] font-medium text-[#6F6F6F]">
                    Next:{" "}
                    <strong className="font-semibold text-[#121212]">
                      {webTourProjects[(safeIndex + 1) % webTourProjects.length].name}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Right: Sleek Titanium iPhone 16 Pro Safari Preview */}
              <div className="flex justify-center lg:col-span-6">
                <div className="relative w-[284px] sm:w-[306px]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[96px] h-6 w-[3px] rounded-l-sm bg-[#3a3a40]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[134px] h-11 w-[3px] rounded-l-sm bg-[#3a3a40]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-[188px] h-11 w-[3px] rounded-l-sm bg-[#3a3a40]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[2.5px] top-[152px] h-16 w-[3px] rounded-r-sm bg-[#3a3a40]"
                  />

                  <div className="rounded-[52px] bg-gradient-to-b from-[#3f3f46] via-[#27272a] to-[#3f3f46] p-[2.5px] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.38)]">
                    <div className="rounded-[49.5px] bg-[#0b0b0d] p-[9px]">
                      <div
                        className="relative isolate flex w-full flex-col overflow-hidden rounded-[41px] bg-white"
                        style={{
                          aspectRatio: "390 / 844",
                          clipPath: "inset(0 round 41px)",
                        }}
                      >
                        {/* iOS Status Bar + Dynamic Island */}
                        <div className="relative z-20 flex h-[42px] shrink-0 items-center justify-between bg-white px-6 pt-1">
                          <span className="text-[12px] font-semibold tracking-tight text-[#121212]">
                            9:41
                          </span>
                          <div className="flex h-[24px] w-[92px] items-center justify-end rounded-full bg-[#0a0a0c] pr-2.5 shadow-inner ring-1 ring-white/[0.06]">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#1a2235] ring-1 ring-[#2a3b5c]/60" />
                          </div>
                          <div className="flex items-center gap-1.5 text-[#121212]">
                            <Wifi className="h-3 w-3" />
                            <div className="flex items-center gap-[1px]">
                              <div className="h-[10px] w-[18px] rounded-[3px] border border-[#121212]/70 p-[1.5px]">
                                <div className="h-full w-full rounded-[1.5px] bg-[#121212]" />
                              </div>
                              <span className="h-1 w-[1.5px] rounded-r-full bg-[#121212]/70" />
                            </div>
                          </div>
                        </div>

                        {/* Cached Multi-Iframe Viewport (Instant Smooth Switching, No Sandbox Crash) */}
                        <div className="relative flex-1 overflow-hidden bg-[#FAFAFA]">
                          {webTourProjects.map((project) => {
                            const isCurrent = project.slug === activeProject.slug;
                            const isVisited = visitedSlugs.includes(project.slug);
                            const isLoaded = Boolean(loadedSlugs[project.slug]);

                            if (!isVisited && !isCurrent) return null;

                            return (
                              <div
                                key={project.slug}
                                aria-hidden={!isCurrent}
                                className={`absolute inset-0 transition-opacity duration-300 ${
                                  isCurrent
                                    ? "z-10 opacity-100 pointer-events-auto"
                                    : "z-0 opacity-0 pointer-events-none"
                                }`}
                              >
                                {project.embedBlocked ? (
                                  <div className="flex h-full flex-col justify-between bg-[#FAFAFA] p-5 text-left">
                                    <div>
                                      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#EA580C]">
                                        {project.engagementType} · {project.status}
                                      </span>
                                      <h5 className="mt-2.5 text-[20px] font-semibold tracking-tight text-[#121212]">
                                        {project.name}
                                      </h5>
                                      <p className="mt-2 text-[12.5px] leading-relaxed text-[#6F6F6F]">
                                        {project.summary}
                                      </p>

                                      <div className="mt-4 space-y-2">
                                        {project.howItWorks.map((step) => (
                                          <div
                                            key={step.step}
                                            className="flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-white px-3 py-2.5"
                                          >
                                            <span className="text-[10px] font-semibold text-[#0284C7]">
                                              {step.step}
                                            </span>
                                            <span className="text-[12px] font-medium text-[#121212]">
                                              {step.title}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    {project.liveUrl ? (
                                      <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#202020] py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-black"
                                      >
                                        Open {project.name}
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                      </a>
                                    ) : (
                                      <Link
                                        href="/contact?service=ai-products"
                                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#202020] py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-black"
                                      >
                                        Request Access Link
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                      </Link>
                                    )}
                                  </div>
                                ) : (
                                  <div className="relative h-full w-full overflow-hidden bg-white">
                                    {!isLoaded && (
                                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#FAFAFA]">
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/15 border-t-[#121212]" />
                                        <span className="text-[11px] font-medium text-[#6F6F6F]">
                                          Loading {project.name}…
                                        </span>
                                      </div>
                                    )}
                                    <iframe
                                      key={isCurrent ? `${project.slug}-${reloadKey}` : project.slug}
                                      src={project.liveUrl}
                                      title={`${project.name} mobile preview`}
                                      onLoad={() =>
                                        setLoadedSlugs((prev) => ({
                                          ...prev,
                                          [project.slug]: true,
                                        }))
                                      }
                                      className="absolute top-0 left-1/2 border-0 bg-white"
                                      style={{
                                        width: "390px",
                                        height: "136%",
                                        transform: "translateX(-50%) scale(0.736)",
                                        transformOrigin: "top center",
                                      }}
                                      referrerPolicy="no-referrer-when-downgrade"
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* iOS Safari Bottom Search Bar + Home Indicator */}
                        <div className="relative z-20 shrink-0 border-t border-black/[0.06] bg-[#F8F8FA]/95 px-3.5 pt-2.5 pb-2 backdrop-blur-md">
                          <div className="flex items-center justify-between gap-2 rounded-[14px] bg-white px-3 py-2 ring-1 ring-black/[0.06]">
                            <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 pl-4">
                              <Lock className="h-2.5 w-2.5 shrink-0 text-[#6F6F6F]" />
                              <span className="truncate text-[11.5px] font-medium text-[#121212]">
                                {activeProject.displayUrl}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setReloadKey((k) => k + 1)}
                                aria-label="Reload preview"
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#6F6F6F] transition-colors hover:bg-black/[0.05] hover:text-[#121212]"
                              >
                                <RotateCw className="h-3 w-3" />
                              </button>
                              {activeProject.liveUrl && (
                                <a
                                  href={activeProject.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Open website in new tab"
                                  className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#6F6F6F] transition-colors hover:bg-black/[0.05] hover:text-[#121212]"
                                >
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="mt-2.5 flex justify-center">
                            <div className="h-[4px] w-[108px] rounded-full bg-[#121212]/80" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Centered View All Case Studies Pill Button */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/work"
              className="group inline-flex h-[44px] items-center gap-2 rounded-full bg-[#202020] px-7 text-[14px] font-medium text-white transition-all hover:bg-black active:scale-[0.98]"
            >
              View all {PROJECTS.length} case studies
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
