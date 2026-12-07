"use client";

import { useRef, useState } from "react";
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
    tab: "AI Workflows",
    title: "Inbound Lead & CRM Pipeline",
    subtitle: "Automated qualification, enrichment, and instant routing",
    rows: [
      {
        source: "Website Inquiry",
        detail: "Enterprise catering request — 180 guests",
        status: "Qualified · CRM Synced",
        time: "0.4s",
      },
      {
        source: "WhatsApp / Email",
        detail: "Order confirmation & Square payment webhook",
        status: "Receipt Dispatched",
        time: "0.2s",
      },
      {
        source: "Internal Ops",
        detail: "Weekly revenue & pipeline summary report",
        status: "Delivered to Slack",
        time: "Scheduled",
      },
    ],
  },
  {
    id: "software",
    tab: "Web Platforms",
    title: "Production Software & Client Portals",
    subtitle: "Full-stack Next.js applications deployed on modern cloud",
    rows: [
      {
        source: "JMB Tickets",
        detail: "Event ticketing, QR validation & Paystack checkout",
        status: "Live · Production",
        time: "99.9%",
      },
      {
        source: "Sermon AI",
        detail: "AI-assisted sermon transcription & scripture indexing",
        status: "Live · Production",
        time: "Next.js",
      },
      {
        source: "5 Senses Cuisine",
        detail: "Corporate catering ordering & Square webhook sync",
        status: "Live · Production",
        time: "Vercel",
      },
    ],
  },
];

const marqueeItems = [
  "AI Lead Qualification",
  "Autonomous Support Agents",
  "Next.js Web Platforms",
  "Square & Stripe Webhooks",
  "CRM & Slack Sync",
  "Custom Internal Tools",
  "Vercel Cloud Architecture",
  "Document & Data Extraction",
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

  const showcaseY = useTransform(smoothProgress, [0, 1], [0, -48]);
  const showcaseScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip rounded-b-[40px] bg-white pb-16 pt-[148px] md:rounded-b-[48px] md:pb-24 md:pt-[176px]"
    >
      {/* Kinso-style Dual Painterly Ambient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.72) 0%, rgba(218, 246, 247, 0.35) 55%, rgba(255, 255, 255, 0) 100%),
            radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.78) 0%, rgba(236, 205, 186, 0.42) 52%, rgba(255, 255, 255, 0) 100%)
          `,
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Centered Dual-Weight Editorial Headline */}
        <div className="mx-auto max-w-[780px] text-center">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(8px)", y: 24 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-black"
          >
            <span className="block text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[52px] sm:leading-[1.12]">
              AI automation &amp; software,
            </span>
            <span className="mt-1 block text-[26px] font-normal leading-[1.22] tracking-[-0.01em] text-[#202020] sm:text-[42px] sm:leading-[1.18]">
              engineered for real business.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(6px)", y: 18 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.45] tracking-[-0.2px] text-[#6F6F6F] md:text-[19px]"
          >
            Emeka Builds designs autonomous AI workflows, CRM integrations, and
            production web applications that remove manual bottlenecks and help
            teams scale faster.
          </motion.p>

          {/* Crisp Primary & Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex h-[42px] items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium tracking-[-0.14px] text-white shadow-framer transition-colors hover:bg-black"
            >
              Start a project
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="inline-flex h-[42px] items-center justify-center rounded-[10px] bg-white/80 px-6 text-[14px] font-medium tracking-[-0.14px] text-[#202020] shadow-framer backdrop-blur-sm transition-colors hover:bg-white"
            >
              Tour our work
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll-Linked Parallax Desktop Product Showcase */}
        <motion.div
          style={{ y: showcaseY, scale: showcaseScale }}
          initial={{ opacity: 0, filter: "blur(10px)", y: 40 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-[960px]"
        >
          <div className="overflow-hidden rounded-[22px] border border-black/[0.07] bg-white/92 shadow-framer-soft backdrop-blur-xl">
            {/* Minimal macOS-style Bar + View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-[#FAFAFA]/90 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                <span className="ml-2 text-[12px] font-medium text-[#6F6F6F]">
                  Emeka Builds · Studio Operations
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

            {/* Crisp Editorial Product Feed */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
                    9+ systems shipped to production
                  </span>
                </div>

                <div className="mt-4 divide-y divide-black/[0.06]">
                  {current.rows.map((row, idx) => (
                    <motion.div
                      key={row.source}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-5">
                        <span className="w-36 shrink-0 text-[14px] font-semibold text-[#121212]">
                          {row.source}
                        </span>
                        <span className="text-[14px] text-[#6F6F6F]">
                          {row.detail}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[13px] font-medium text-[#202020]">
                          {row.status}
                        </span>
                        <span className="w-16 text-right text-[12px] text-[#6F6F6F]">
                          {row.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Smooth Continuous Capabilities Marquee (Kinso-style faded edges) */}
        <div className="relative mx-auto mt-14 max-w-[960px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex items-center gap-4 py-2">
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
