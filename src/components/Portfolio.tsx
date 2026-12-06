"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, RotateCw } from "lucide-react";

type Category = "All" | "AI & Automation" | "Web Platforms" | "Commerce & Events";

interface Project {
  name: string;
  category: Exclude<Category, "All">;
  summary: string;
  stack: string;
  repoUrl: string;
  liveUrl: string;
  displayUrl: string;
}

const projects: Project[] = [
  {
    name: "Sermon AI",
    category: "AI & Automation",
    summary:
      "AI-powered sermon transcription, scripture indexing, and searchable media library built for fast discovery.",
    stack: "Next.js · Prisma · PostgreSQL",
    repoUrl: "https://github.com/emekabuilds/sermon-ai",
    liveUrl: "https://sermon-ai-nu.vercel.app",
    displayUrl: "sermon-ai-nu.vercel.app",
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
    name: "5 Senses Cuisine",
    category: "Commerce & Events",
    summary:
      "Corporate catering ordering experience with automated Square payment webhooks, delivery coordination, and email campaigns.",
    stack: "Next.js · Square API · Resend",
    repoUrl: "https://github.com/emekabuilds/5senses",
    liveUrl: "https://5sensescuisine.vercel.app",
    displayUrl: "5sensescuisine.vercel.app",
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
    name: "RM Events",
    category: "Commerce & Events",
    summary:
      "High-impact event showcase and booking platform designed for clean visual storytelling and smooth mobile performance.",
    stack: "Next.js · Tailwind · Vercel",
    repoUrl: "https://github.com/emekabuilds/rmevents",
    liveUrl: "https://rmevents.vercel.app",
    displayUrl: "rmevents.vercel.app",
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
    <section id="work" className="bg-white py-24 md:py-36">
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(6px)", y: 14 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.39, 0.575, 0.565, 1] }}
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
            deployed site directly inside the mobile preview.
          </p>
        </motion.div>

        {/* Minimal Category Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`h-[34px] rounded-[10px] px-4 text-[13px] font-medium transition-all ${
                  active
                    ? "bg-[#202020] text-white shadow-framer"
                    : "bg-black/[0.04] text-[#6F6F6F] hover:bg-black/[0.07] hover:text-[#121212]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 50/50 Interactive Tour: Project Selector (Left) + Mini Phone (Right) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Project Selector List */}
          <div className="lg:col-span-6">
            <div className="space-y-2.5">
              {filtered.map((project, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={project.name}
                    type="button"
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
                          transition={{ duration: 0.25 }}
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
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Mini Phone Frame */}
          <div className="flex flex-col items-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.39, 0.575, 0.565, 1] }}
              className="relative w-full max-w-[340px]"
            >
              {/* Soft Painterly Ambient Wash Behind Phone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, rgba(157,202,209,0.45), transparent 60%), radial-gradient(circle at 75% 75%, rgba(223,181,157,0.45), transparent 60%)",
                }}
              />

              {/* Matte Dark iPhone Hardware Bezel */}
              <div className="relative rounded-[48px] border-[7px] border-[#18181B] bg-[#0B0B0D] p-2 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.38)] ring-1 ring-black/15">
                {/* Screen Container */}
                <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[38px] bg-white">
                  {/* Top Status Bar + Dynamic Island */}
                  <div className="relative z-10 flex items-center justify-between bg-[#FAFAFA] px-5 pt-3 pb-2 border-b border-black/[0.06]">
                    <span className="text-[11px] font-semibold text-[#121212]">
                      9:41
                    </span>
                    <div className="h-[22px] w-[86px] rounded-full bg-[#111111]" />
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#202020]/70" />
                      <span className="h-2 w-3.5 rounded-[3px] bg-[#202020]/70" />
                    </div>
                  </div>

                  {/* Mini Browser URL Bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] bg-[#FAFAFA] px-3 py-2">
                    <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[10px] bg-black/[0.05] px-2.5 py-1.5">
                      <Globe className="h-3 w-3 shrink-0 text-[#6F6F6F]" />
                      <span className="truncate text-[11px] font-medium text-[#202020]">
                        {activeProject.displayUrl}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReloadKey((k) => k + 1)}
                      aria-label="Reload preview"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[#6F6F6F] hover:bg-black/[0.05] hover:text-[#121212]"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open in new tab"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[#6F6F6F] hover:bg-black/[0.05] hover:text-[#121212]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Live Interactive Iframe Viewport (zoomed out slightly & scrollbar clipped) */}
                  <div className="relative flex-1 overflow-hidden bg-[#F5F5F7]">
                    <iframe
                      key={`${activeProject.liveUrl}-${reloadKey}`}
                      src={activeProject.liveUrl}
                      title={`${activeProject.name} mobile preview`}
                      className="origin-top-left border-0 bg-white"
                      style={{
                        width: "calc(128.2% + 18px)",
                        height: "128.2%",
                        transform: "scale(0.78)",
                      }}
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </div>

                  {/* Home Indicator Bar */}
                  <div className="flex justify-center bg-white py-2">
                    <div className="h-1 w-28 rounded-full bg-black/20" />
                  </div>
                </div>
              </div>

              {/* Kinso-style Carousel Controls Under Phone */}
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-all hover:bg-[#202020] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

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

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] shadow-framer transition-all hover:bg-[#202020] hover:text-white active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
