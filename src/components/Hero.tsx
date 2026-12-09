"use client";

import Link from "next/link";
import { motion } from "framer-motion";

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
  return (
    <section className="relative overflow-x-clip bg-white pb-20 pt-[164px] md:pb-28 md:pt-[196px]">
      {/* Dual Painterly Ambient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.72) 0%, rgba(218, 246, 247, 0.34) 55%, rgba(255, 255, 255, 0) 100%),
            radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.78) 0%, rgba(236, 205, 186, 0.4) 52%, rgba(255, 255, 255, 0) 100%)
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-black"
          >
            <span className="block text-[38px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[56px] sm:leading-[1.08]">
              Intelligent Automation.
            </span>
            <span className="mt-1.5 block text-[26px] font-normal leading-[1.22] tracking-[-0.015em] text-[#202020] sm:text-[42px] sm:leading-[1.16]">
              Powerful Software. Real Business Impact.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-6 max-w-[620px] text-[16px] leading-[1.55] tracking-[-0.15px] text-[#6F6F6F] md:text-[19px]"
          >
            Emeka Builds helps businesses automate operations, build custom
            digital platforms and turn practical AI ideas into powerful
            products.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/contact?service=ai-automation"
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

        {/* Smooth Capabilities Marquee */}
        <div className="relative mx-auto mt-14 max-w-[980px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
