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

// Automations & extensions: presented as detailed case study cards (NOT in the iPhone mockup)
const automationCaseStudies = PROJECTS.filter(
  (p) => p.category === "AI & Automation"
);

// Web platforms & AI web apps: interactive live mobile tour inside the iPhone mockup
const webTourProjects = PROJECTS.filter(
  (p) => p.category !== "AI & Automation" && Boolean(p.liveUrl)
);

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  const safeIndex = activeIndex >= webTourProjects.length ? 0 : activeIndex;
  const activeProject = webTourProjects[safeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + webTourProjects.length) % webTourProjects.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % webTourProjects.length);
  };

  return (
    <section id="work" className="overflow-x-clip">
      {/* PART 1: AI Automation & Browser Systems — Distinct Warm Stone Band */}
      <div className="border-y border-black/[0.07] bg-[#F3F2EE] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          {/* Centered Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[660px] text-center"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
              Featured Projects
            </span>
            <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
              <span className="block font-semibold">
                AI Automation &amp; Browser Systems
              </span>
              <span className="block font-normal text-[#202020]">
                detailed case studies.
              </span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.5] text-[#6F6F6F]">
              Workflow pipelines and browser automations engineered to remove
              repetitive manual operations.
            </p>
          </motion.div>

          <div className="mt-12 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6F6F6F]">
              AI Automation &amp; Browser Systems · Detailed Case Studies
            </p>
            <span className="text-[11.5px] font-medium text-[#6F6F6F] md:hidden">
              Swipe left / right →
            </span>
          </div>

          {/* Mobile: Horizontal Left-to-Right Snap Carousel | Desktop: 3-Column Grid */}
          <div className="mt-4 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {automationCaseStudies.map((item) => (
              <article
                key={item.slug}
                className="card-light flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1 md:w-auto md:max-w-none"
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

      {/* PART 2: Live Web Platforms & AI Products — Crisp Pure White Band */}
      <div className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6F6F6F]">
                Web Platforms &amp; AI Products · Interactive Mobile Tour
              </p>
              <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-[#121212] sm:text-[30px]">
                Tour live builds right inside the frame.
              </h3>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#121212] hover:underline"
            >
              View all {PROJECTS.length} case studies
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Web Platform Selector List */}
            <div className="lg:col-span-6">
              <div className="space-y-2.5">
                {webTourProjects.map((project, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <motion.div
                      key={project.slug}
                      whileHover={{ x: isActive ? 0 : 4 }}
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      onClick={() => setActiveIndex(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      className={`w-full cursor-pointer rounded-[20px] p-5 text-left transition-all duration-200 ${
                        isActive
                          ? "card-light ring-1 ring-black/10"
                          : "border border-transparent bg-transparent hover:bg-black/[0.025]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-[12px] font-medium ${
                              isActive ? "text-[#121212]" : "text-[#6F6F6F]"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h4 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#121212]">
                            {project.name}
                          </h4>
                        </div>
                        <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.06em] text-[#6F6F6F]">
                          {project.engagementType}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 pl-7 text-[14px] leading-[1.55] text-[#6F6F6F]">
                              {project.summary}
                            </p>
                            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pl-7">
                              <Link
                                href={`/work/${project.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#121212] hover:underline"
                              >
                                Read case study
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              <div className="flex items-center gap-4">
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                                  >
                                    Live site
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                )}
                                {project.repoUrl && (
                                  <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="text-[12px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                                  >
                                    GitHub →
                                  </a>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right: Sleek iPhone 16 Pro Safari Preview */}
            <div className="flex flex-col items-center lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center"
              >
                <div className="relative w-[290px] sm:w-[310px]">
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

                  <div className="rounded-[52px] bg-gradient-to-b from-[#3f3f46] via-[#27272a] to-[#3f3f46] p-[2.5px] shadow-[0_34px_75px_-20px_rgba(0,0,0,0.45)]">
                    <div className="rounded-[49.5px] bg-[#0b0b0d] p-[9px]">
                      <div
                        className="relative flex w-full flex-col overflow-hidden rounded-[41px] bg-white"
                        style={{ aspectRatio: "390 / 844" }}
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

                        {/* Live Website Viewport */}
                        <div className="relative flex-1 overflow-hidden bg-white">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={`${activeProject.slug}-${reloadKey}`}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="relative h-full w-full overflow-hidden bg-white"
                            >
                              <iframe
                                src={activeProject.liveUrl}
                                title={`${activeProject.name} mobile preview`}
                                className="absolute top-0 left-1/2 border-0 bg-white"
                                style={{
                                  width: "390px",
                                  height: "136%",
                                  transform: "translateX(-50%) scale(0.736)",
                                  transformOrigin: "top center",
                                }}
                                loading="lazy"
                                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                              />
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        {/* iOS Safari Bottom Search Bar + Home Indicator */}
                        <div className="relative z-20 shrink-0 border-t border-black/[0.06] bg-[#F8F8FA]/95 px-3.5 pt-2.5 pb-2 backdrop-blur-md">
                          <div className="flex items-center justify-between gap-2 rounded-[14px] bg-white px-3 py-2 shadow-[0_1px_4px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05]">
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

                {/* Carousel Controls */}
                <div className="mt-6 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {webTourProjects.map((p, i) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => setActiveIndex(i)}
                        aria-label={`Select ${p.name}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          i === safeIndex
                            ? "w-6 bg-[#202020]"
                            : "w-2 bg-black/15 hover:bg-black/30"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
