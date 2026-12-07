"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCw,
  Wifi,
} from "lucide-react";

type Category = "All" | "AI & Automation" | "Web Platforms" | "Commerce & Events";

interface Project {
  name: string;
  category: Exclude<Category, "All">;
  summary: string;
  stack: string;
  repoUrl: string;
  liveUrl: string;
  displayUrl: string;
  embedBlocked?: boolean;
}

const projects: Project[] = [
  {
    name: "5 Senses Cuisine",
    category: "Commerce & Events",
    summary:
      "Corporate catering ordering experience with automated Square payment webhooks, delivery coordination, and email campaigns.",
    stack: "Next.js · Square API · Resend",
    repoUrl: "https://github.com/emekabuilds/5senses",
    liveUrl: "https://www.5sensescuisine.com",
    displayUrl: "5sensescuisine.com",
  },
  {
    name: "RM Events",
    category: "Commerce & Events",
    summary:
      "High-impact event showcase and booking platform designed for clean visual storytelling and smooth mobile performance.",
    stack: "React · Vite · Vercel",
    repoUrl: "https://github.com/emekabuilds/rmevents",
    liveUrl: "https://www.rmeventsexperience.com",
    displayUrl: "rmeventsexperience.com",
  },
  {
    name: "Sermon AI",
    category: "AI & Automation",
    summary:
      "AI-powered sermon transcription, scripture indexing, and searchable media library built for fast discovery.",
    stack: "Next.js · Prisma · PostgreSQL",
    repoUrl: "https://github.com/emekabuilds/sermon-ai",
    liveUrl: "https://sermon-ai-nu.vercel.app",
    displayUrl: "sermon-ai-nu.vercel.app",
    embedBlocked: true,
  },
  {
    name: "JMB Tickets",
    category: "Commerce & Events",
    summary:
      "End-to-end event ticketing platform with cryptographic QR ticket signing, gate scanner verification, and Paystack payments.",
    stack: "Next.js · TypeScript · Paystack",
    repoUrl: "https://github.com/emekabuilds/jmbticket2",
    liveUrl: "https://jmbtickets.vercel.app",
    displayUrl: "jmbtickets.vercel.app",
  },
  {
    name: "Finesse Touch",
    category: "Commerce & Events",
    summary:
      "Full-stack booking and payment platform featuring Square webhook verification and a fast admin search dashboard.",
    stack: "Next.js · Square Webhooks · Tailwind",
    repoUrl: "https://github.com/emekabuilds/finesse-touch",
    liveUrl: "https://finesse-touch.vercel.app",
    displayUrl: "finesse-touch.vercel.app",
  },
  {
    name: "Vericalis",
    category: "Web Platforms",
    summary:
      "Sleek modern web platform engineered for executive brand clarity, fast page loads, and inbound lead capture.",
    stack: "Next.js · TypeScript · Vercel",
    repoUrl: "https://github.com/emekabuilds/vericalis",
    liveUrl: "https://vericalis.vercel.app",
    displayUrl: "vericalis.vercel.app",
  },
  {
    name: "Techify Network",
    category: "Web Platforms",
    summary:
      "Technology brand website with structured service positioning, interactive previews, and a custom enquiry API.",
    stack: "Next.js · Prisma · Tailwind",
    repoUrl: "https://github.com/emekabuilds/Techify",
    liveUrl: "https://techify-network.vercel.app",
    displayUrl: "techify-network.vercel.app",
  },
  {
    name: "2Dawn",
    category: "Web Platforms",
    summary:
      "Multi-service web platform with a dedicated frontend experience and cloud-ready deployment architecture.",
    stack: "Next.js · Cloud API · Vercel",
    repoUrl: "https://github.com/emekabuilds/2dawn",
    liveUrl: "https://twodawn-frontend-real.vercel.app",
    displayUrl: "twodawn-frontend-real.vercel.app",
  },
  {
    name: "SportyExtension",
    category: "AI & Automation",
    summary:
      "Browser workflow automation extension paired with an encrypted Vercel Blob status relay and over-the-air script updates.",
    stack: "Chrome Extension · Vercel Functions",
    repoUrl: "https://github.com/emekabuilds/sportyextension",
    liveUrl: "https://sportyextension.vercel.app",
    displayUrl: "sportyextension.vercel.app",
  },
];

const categories: Category[] = [
  "All",
  "AI & Automation",
  "Web Platforms",
  "Commerce & Events",
];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;
  const activeProject = filtered[safeIndex];

  const handleCategoryChange = (cat: Category) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  };

  return (
    <section id="work" className="overflow-x-clip bg-white py-24 md:py-36">
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(6px)", y: 24 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[640px] text-center"
        >
          <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
            Selected Work
          </span>
          <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
            <span className="block font-semibold">Tour our live builds,</span>
            <span className="block font-normal text-[#202020]">
              right inside the frame.
            </span>
          </h2>
          <p className="mt-4 text-[16px] leading-[1.45] text-[#6F6F6F]">
            Select any project below to scroll and interact with the live
            deployed site directly inside the iOS preview.
          </p>
        </motion.div>

        {/* Minimal Category Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleCategoryChange(cat)}
                className={`h-[34px] rounded-[10px] px-4 text-[13px] font-medium transition-all ${
                  active
                    ? "bg-[#202020] text-white shadow-framer"
                    : "bg-black/[0.04] text-[#6F6F6F] hover:bg-black/[0.07] hover:text-[#121212]"
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* 50/50 Interactive Tour: Project Selector (Left) + Sleek Techify-style iOS Frame (Right) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Project Selector List */}
          <div className="lg:col-span-6">
            <div className="space-y-2.5">
              {filtered.map((project, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <motion.button
                    key={project.name}
                    type="button"
                    whileHover={{ x: isActive ? 0 : 4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full rounded-[20px] p-5 text-left transition-all duration-200 ${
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
                        <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#121212]">
                          {project.name}
                        </h3>
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6F6F6F]">
                        {project.category}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pl-7 text-[14px] leading-[1.5] text-[#6F6F6F]">
                            {project.summary}
                          </p>
                          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pl-7">
                            <span className="text-[12px] font-medium text-[#202020]">
                              {project.stack}
                            </span>
                            <div className="flex items-center gap-4">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#121212] hover:underline"
                              >
                                Live site
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="text-[12px] font-medium text-[#6F6F6F] hover:text-[#121212]"
                              >
                                GitHub →
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right: Sleek Techify-style Pure CSS iOS Mockup with Gentle Float Motion */}
          <div className="flex flex-col items-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-[290px] sm:w-[310px]"
              >
                {/* Hardware Side Buttons (Left: Action + Volume, Right: Power) */}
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

                {/* Outer Titanium Metallic Bezel */}
                <div className="rounded-[52px] bg-gradient-to-b from-[#3f3f46] via-[#27272a] to-[#3f3f46] p-[2.5px] shadow-[0_34px_75px_-20px_rgba(0,0,0,0.45)]">
                  {/* Inner Matte Black Glass Frame */}
                  <div className="rounded-[49.5px] bg-[#0b0b0d] p-[9px]">
                    {/* 390/844 Edge-to-Edge iOS Screen */}
                    <div
                      className="relative flex w-full flex-col overflow-hidden rounded-[41px] bg-white"
                      style={{ aspectRatio: "390 / 844" }}
                    >
                      {/* Authentic iOS Status Bar + Dynamic Island */}
                      <div className="relative z-20 flex h-[42px] shrink-0 items-center justify-between bg-white px-6 pt-1">
                        <span className="text-[12px] font-semibold tracking-tight text-[#121212]">
                          9:41
                        </span>

                        {/* Dynamic Island with Subtle Camera Lens */}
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

                      {/* Live Interactive Website Viewport (Exact 100% width after 0.75x scale — zero right-side cut-off) */}
                      <div className="relative flex-1 overflow-hidden bg-white">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeProject.liveUrl}-${reloadKey}`}
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.015 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full w-full overflow-hidden bg-white"
                          >
                            {activeProject.embedBlocked ? (
                              <div className="flex h-full flex-col justify-between bg-[#FAFAFA] p-5 text-left">
                                <div>
                                  <span className="inline-block rounded-full bg-black/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#202020]">
                                    {activeProject.category}
                                  </span>
                                  <h4 className="mt-3 text-[20px] font-semibold tracking-tight text-[#121212]">
                                    {activeProject.name}
                                  </h4>
                                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#6F6F6F]">
                                    {activeProject.summary}
                                  </p>
                                  <div className="mt-4 space-y-2">
                                    <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/[0.05]">
                                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6F6F6F]">
                                        AI Pipeline
                                      </p>
                                      <p className="mt-0.5 text-[12px] font-medium text-[#121212]">
                                        YouTube &amp; Audio → Transcript → Scripture Index
                                      </p>
                                    </div>
                                    <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/[0.05]">
                                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6F6F6F]">
                                        Stack
                                      </p>
                                      <p className="mt-0.5 text-[12px] font-medium text-[#121212]">
                                        {activeProject.stack}
                                      </p>
                                    </div>
                                  </div>
                                </div>

                                <a
                                  href={activeProject.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#202020] py-2.5 text-[12px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                                >
                                  Open {activeProject.name}
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            ) : (
                              <div className="relative h-full w-full overflow-hidden bg-white">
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
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Authentic iOS Safari Bottom Search Bar + Home Indicator */}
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
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open website in new tab"
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#6F6F6F] transition-colors hover:bg-black/[0.05] hover:text-[#121212]"
                            >
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>

                        {/* iOS Home Indicator */}
                        <div className="mt-2.5 flex justify-center">
                          <div className="h-[4px] w-[108px] rounded-full bg-[#121212]/80" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Active Project Pill + Carousel Controls */}
              <div className="mt-6 flex flex-col items-center gap-3">
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-[#202020] shadow-framer transition-colors hover:bg-[#202020] hover:text-white"
                >
                  {activeProject.displayUrl}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <div className="flex items-center justify-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>

                  <div className="flex items-center gap-1.5">
                    {filtered.map((p, i) => (
                      <button
                        key={p.name}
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

                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-colors hover:bg-[#202020] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
