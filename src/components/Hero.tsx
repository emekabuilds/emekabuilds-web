"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const rotatingCapabilities = [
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
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % rotatingCapabilities.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-x-clip bg-white pb-20 pt-[156px] md:pb-28 md:pt-[188px]">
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
            <span className="mt-1.5 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text text-[26px] font-medium leading-[1.2] tracking-[-0.015em] text-transparent sm:text-[42px]">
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
              className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-all hover:bg-black active:scale-[0.98]"
            >
              Discuss Your Project
            </Link>
            <Link
              href="/work"
              className="inline-flex h-[44px] items-center justify-center rounded-full bg-white/80 px-6 text-[14px] font-medium text-[#202020] shadow-framer backdrop-blur-sm transition-all hover:bg-white active:scale-[0.98]"
            >
              Explore Our Work
            </Link>
          </motion.div>

          {/* Dead-Center Animated Rotating Capability Text */}
          <div className="mt-12 flex flex-col items-center justify-center gap-1 text-center text-[14.5px] sm:flex-row sm:gap-1.5 sm:text-[15.5px]">
            <span className="font-normal text-[#6F6F6F]">Specialized in</span>
            <span className="relative inline-flex h-[26px] items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingCapabilities[index]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="font-semibold tracking-[-0.01em] text-[#121212]"
                >
                  {rotatingCapabilities[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
