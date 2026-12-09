"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  AutomationVectorVisual,
  SoftwareVectorVisual,
  AiProductsVectorVisual,
} from "@/components/DivisionVisuals";

export function Services() {
  return (
    <section
      id="services"
      className="border-y border-black/[0.06] bg-[#F7F7F5] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[580px] text-center"
        >
          <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
            Three Divisions
          </span>
          <h2 className="mt-4 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
            <span className="block font-semibold">What we build.</span>
          </h2>
        </motion.div>

        {/* Division 01: AI Automation (Transparent Vector Visual on Dark Surface) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-hidden rounded-[28px] bg-[#111111] text-white shadow-[0_28px_70px_-24px_rgba(0,0,0,0.4)]"
        >
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="p-8 md:p-11 lg:col-span-7">
              <span className="rounded-full bg-[#38BDF8]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7DD3FC]">
                01 · AI Automation
              </span>
              <h3 className="mt-5 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[32px]">
                Automate repetitive operations.
              </h3>
              <p className="mt-3 max-w-lg text-[15px] leading-[1.6] text-white/70">
                Intelligent workflows, AI agents, lead routing, and system
                integrations that eliminate manual busywork.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/ai-automation"
                  className="group inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-white px-5 text-[13.5px] font-semibold text-[#121212] transition-all hover:bg-white/90"
                >
                  Explore AI Automation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact?service=ai-automation"
                  className="inline-flex h-[42px] items-center rounded-[10px] border border-white/20 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AutomationVectorVisual />
            </div>
          </div>
        </motion.div>

        {/* Divisions 02 & 03: Transparent Vector Visuals on Clean White Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="card-light flex flex-col justify-between overflow-hidden rounded-[26px]"
          >
            <div>
              <SoftwareVectorVisual />
              <div className="px-8 pb-6 pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0284C7]">
                  02 · Software Engineering
                </p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                  Custom websites &amp; web apps
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                  Full-stack Next.js platforms, SaaS, dashboards, and payment
                  integrations built to scale.
                </p>
              </div>
            </div>

            <div className="border-t border-black/[0.06] px-8 py-4">
              <Link
                href="/software-engineering"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#121212] hover:underline"
              >
                Explore Software
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="card-light flex flex-col justify-between overflow-hidden rounded-[26px]"
          >
            <div>
              <AiProductsVectorVisual />
              <div className="px-8 pb-6 pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#EA580C]">
                  03 · AI Products
                </p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                  Proprietary AI products
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                  In-house AI software solving real problems—starting with
                  Sermon AI.
                </p>
              </div>
            </div>

            <div className="border-t border-black/[0.06] px-8 py-4">
              <Link
                href="/ai-products"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#121212] hover:underline"
              >
                Explore AI Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
