"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const marqueeItems = [
  "AI Workflows",
  "AI Agents",
  "Support Automation",
  "Lead Routing",
  "Web Platforms",
  "SaaS & APIs",
  "Payment Integrations",
  "AI Products",
];

export function Hero() {
  return (
    <section className="relative overflow-x-clip bg-white pb-16 pt-[156px] md:pb-24 md:pt-[188px]">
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
        <div className="mx-auto max-w-[780px] text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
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
            <span className="block text-[38px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[56px]">
              Intelligent Automation.
            </span>
            <span className="mt-1.5 block text-[26px] font-normal leading-[1.2] tracking-[-0.015em] text-[#202020] sm:text-[42px]">
              Powerful Software. Real Impact.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[540px] text-[16px] leading-[1.5] text-[#6F6F6F] md:text-[18.5px]"
          >
            We automate business operations, engineer custom software, and build
            practical AI products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/contact?service=ai-automation"
              className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-all hover:bg-black active:scale-[0.98]"
            >
              Discuss Your Project
            </Link>
            <Link
              href="/work"
              className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-white/80 px-6 text-[14px] font-medium text-[#202020] shadow-framer backdrop-blur-sm transition-all hover:bg-white active:scale-[0.98]"
            >
              Explore Our Work
            </Link>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-14 max-w-[920px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
