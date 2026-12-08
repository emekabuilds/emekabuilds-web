"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  href?: string;
}

export function CtaBand({
  heading = "Have a process worth automating or an idea worth building?",
  subheading = "Tell us what you are working on. We will review the problem, outline a practical technical approach, and recommend the right next step.",
  ctaLabel = "Let’s Talk",
  href = "/contact",
}: CtaBandProps) {
  return (
    <section className="px-2 py-12 sm:px-4 md:py-16">
      <motion.div
        initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1086px] overflow-hidden rounded-[36px] bg-[#111111] px-6 py-16 text-center text-white sm:px-12 md:py-20"
      >
        <h2 className="mx-auto max-w-[680px] text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[38px]">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[540px] text-[15.5px] leading-[1.55] text-white/65">
          {subheading}
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href={href}
            className="group inline-flex h-[44px] items-center gap-2 rounded-[10px] bg-white px-7 text-[14px] font-semibold tracking-[-0.14px] text-[#121212] transition-all hover:bg-white/90 active:scale-[0.98]"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
