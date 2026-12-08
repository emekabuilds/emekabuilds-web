"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const views = [
  {
    id: "automation",
    tab: "AI Automation",
    title: "Operational Workflow Architecture",
    subtitle: "Structured AI pipelines that connect enquiries, CRMs, and team notifications",
    rows: [
      {
        stage: "01 · Capture",
        detail: "Customer enquiry arrives via web form, email, or messaging channel",
        outcome: "Structured input",
      },
      {
        stage: "02 · Analyze",
        detail: "AI classifies intent, extracts key details, and determines next action",
        outcome: "Context-aware routing",
      },
      {
        stage: "03 · Execute",
        detail: "CRM record updated, tailored response sent, and team notified",
        outcome: "End-to-end automation",
      },
    ],
  },
  {
    id: "engineering",
    tab: "Software & Products",
    title: "Custom Platforms & Proprietary AI",
    subtitle: "Full-stack web software and source-grounded AI products engineered for real use",
    rows: [
      {
        stage: "AI Product",
        detail: "Sermon AI — natural-language Q&A grounded in indexed church sermons",
        outcome: "In active development",
      },
      {
        stage: "Automation",
        detail: "Social media publishing & TikTok repost management workflows",
        outcome: "Custom pipelines",
      },
      {
        stage: "Web Platforms",
        detail: "Full-stack Next.js sites, ticketing systems, and payment integrations",
        outcome: "Production builds",
      },
    ],
  },
];

const marqueeItems = [
  "AI Workflow Automation",
  "AI Agents & Assistants",
  "Customer Support Automation",
  "Lead Qualification Pipelines",
  "Custom Web Applications",
  "SaaS & Admin Dashboards",
  "Payment & API Integrations",
  "Proprietary AI Products",
];

export function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const current = views[activeTab];
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  const showcaseY = useTransform(smoothProgress, [0, 1], [0, -40]);
  const showcaseScale = useTransform(smoothProgress, [0, 1], [1, 0.965]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip rounded-b-[40px] bg-white pb-16 pt-[148px] md:rounded-b-[48px] md:pb-24 md:pt-[172px]"
    >
      {/* Dual Painterly Ambient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.7) 0%, rgba(218, 246, 247, 0.34) 55%, rgba(255, 255, 255, 0) 100%),
            radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.76) 0%, rgba(236, 205, 186, 0.4) 52%, rgba(255, 255, 255, 0) 100%)
          `,
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Centered Editorial Positioning */}
        <div className="mx-auto max-w-[820px] text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6F6F6F]"
          >
            AI Automation &amp; Software Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, filter: "blur(8px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-black"
          >
            <span className="block text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[52px] sm:leading-[1.1]">
              Intelligent Automation.
            </span>
            <span className="mt-1 block text-[26px] font-normal leading-[1.22] tracking-[-0.015em] text-[#202020] sm:text-[40px] sm:leading-[1.18]">
              Powerful Software. Real Business Impact.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(6px)", y: 16 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[620px] text-[16px] leading-[1.5] tracking-[-0.15px] text-[#6F6F6F] md:text-[18.5px]"
          >
            Emeka Builds helps businesses automate operations, build custom
            digital platforms and turn practical AI ideas into powerful
            products.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium tracking-[-0.14px] text-white shadow-framer transition-all hover:bg-black active:scale-[0.98]"
            >
              Discuss Your Project
            </Link>
            <Link
              href="/work"
              className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-white/80 px-6 text-[14px] font-medium tracking-[-0.14px] text-[#202020] shadow-framer backdrop-blur-sm transition-all hover:bg-white active:scale-[0.98]"
            >
              Explore Our Work
            </Link>
          </motion.div>
        </div>

        {/* Restrained Interactive System Architecture Visual */}
        <motion.div
          style={{ y: showcaseY, scale: showcaseScale }}
          initial={{ opacity: 0, filter: "blur(10px)", y: 36 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-[940px]"
        >
          <div className="overflow-hidden rounded-[22px] border border-black/[0.07] bg-white/92 shadow-framer-soft backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-[#FAFAFA]/90 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="ml-2 text-[12px] font-medium text-[#6F6F6F]">
                  Emeka Builds · System Overview
                </span>
              </div>

              <div className="flex items-center gap-1 rounded-[10px] bg-black/[0.04] p-1">
                {views.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveTab(i)}
                    className={`rounded-[7px] px-3.5 py-1 text-[12px] font-medium transition-all ${
                      activeTab === i
                        ? "bg-white text-[#121212] shadow-sm"
                        : "text-[#6F6F6F] hover:text-[#202020]"
                    }`}
                  >
                    {v.tab}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-black/[0.06] pb-5 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[#121212]">
                      {current.title}
                    </h2>
                    <p className="mt-1 text-[14px] text-[#6F6F6F]">
                      {current.subtitle}
                    </p>
                  </div>
                  <span className="text-[12px] font-medium text-[#6F6F6F]">
                    Nigeria &amp; International Clients
                  </span>
                </div>

                <div className="mt-4 divide-y divide-black/[0.06]">
                  {current.rows.map((row, idx) => (
                    <motion.div
                      key={row.stage}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.07 }}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-5">
                        <span className="w-32 shrink-0 text-[13.5px] font-semibold text-[#121212]">
                          {row.stage}
                        </span>
                        <span className="text-[14px] text-[#6F6F6F]">
                          {row.detail}
                        </span>
                      </div>
                      <span className="shrink-0 text-[12.5px] font-medium text-[#202020]">
                        {row.outcome}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Smooth Capabilities Marquee */}
        <div className="relative mx-auto mt-12 max-w-[940px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex items-center gap-3.5 py-2">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="shrink-0 rounded-full bg-white/80 px-4 py-2 text-[13px] font-medium text-[#202020] shadow-framer backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
