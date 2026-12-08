"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(6px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[660px] text-center"
        >
          <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
            Three Divisions
          </span>
          <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
            <span className="block font-semibold">Focused technical divisions,</span>
            <span className="block font-normal text-[#202020]">
              built for real operational leverage.
            </span>
          </h2>
          <p className="mt-4 text-[16px] leading-[1.5] text-[#6F6F6F]">
            Building intelligent systems. Automating business operations.
            Engineering digital products.
          </p>
        </motion.div>

        {/* Primary Featured Division: AI Automation (Strongest Visual Emphasis) */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-[28px] bg-[#111111] p-8 text-white shadow-[0_28px_70px_-24px_rgba(0,0,0,0.45)] md:p-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                  01 · Primary Focus
                </span>
                <span className="text-[12px] font-medium text-white/60">
                  AI Automation
                </span>
              </div>
              <h3 className="mt-5 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[32px]">
                Automate repetitive operations with intelligent AI workflows.
              </h3>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-white/70">
                We partner with businesses to design workflow automation, AI
                agents, customer support pipelines, lead qualification systems,
                social media publishing workflows, and cross-tool integrations
                that remove manual bottlenecks.
              </p>
              <div className="mt-7">
                <Link
                  href="/ai-automation"
                  className="group inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-white px-6 text-[14px] font-semibold text-[#121212] transition-all hover:bg-white/90"
                >
                  Explore AI Automation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-dark rounded-[22px] p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/50">
                  Core Automation Areas
                </p>
                <ul className="mt-4 space-y-3 text-[14px] text-white/85">
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span>Business Workflow Automation</span>
                    <span className="text-[12px] text-white/50">Ops</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span>AI Agents &amp; Support Assistants</span>
                    <span className="text-[12px] text-white/50">AI</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span>Lead Generation &amp; CRM Routing</span>
                    <span className="text-[12px] text-white/50">Sales</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Social Media &amp; Browser Automation</span>
                    <span className="text-[12px] text-white/50">Growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Secondary Divisions: Software Engineering & AI Products */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="card-light flex flex-col justify-between rounded-[26px] p-8 transition-transform duration-300 hover:-translate-y-1 md:p-10"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                02 · Software Engineering
              </p>
              <h3 className="mt-3 text-[23px] font-semibold tracking-[-0.02em] text-[#121212]">
                Custom websites, apps &amp; digital platforms
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#6F6F6F]">
                We engineer reliable business websites, full-stack web
                applications, SaaS platforms, admin dashboards, APIs, and
                payment integrations built for long-term maintainability.
              </p>
            </div>

            <div className="mt-8 border-t border-black/[0.06] pt-5">
              <Link
                href="/software-engineering"
                className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#121212] hover:underline"
              >
                Explore Software Engineering
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="card-light flex flex-col justify-between rounded-[26px] p-8 transition-transform duration-300 hover:-translate-y-1 md:p-10"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                03 · AI Products
              </p>
              <h3 className="mt-3 text-[23px] font-semibold tracking-[-0.02em] text-[#121212]">
                Proprietary AI products built in-house
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#6F6F6F]">
                Beyond client engineering, Emeka Builds develops and owns
                practical AI-powered products designed to solve real problems—
                starting with Sermon AI, a sermon intelligence platform.
              </p>
            </div>

            <div className="mt-8 border-t border-black/[0.06] pt-5">
              <Link
                href="/ai-products"
                className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#121212] hover:underline"
              >
                Explore AI Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
