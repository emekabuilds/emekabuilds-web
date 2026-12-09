"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section
      id="services"
      className="border-y border-black/[0.06] bg-[#F7F7F5] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Division 01: Primary Featured AI Automation Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 overflow-hidden rounded-[28px] bg-[#111111] text-white shadow-[0_28px_70px_-24px_rgba(0,0,0,0.4)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="flex flex-col justify-between p-8 md:p-11 lg:col-span-7">
              <div>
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
                <p className="mt-3.5 text-[15.5px] leading-[1.65] text-white/75">
                  We partner with businesses to design workflow automation, AI
                  agents, customer support pipelines, lead qualification
                  systems, social media publishing workflows, and cross-tool
                  integrations that remove manual bottlenecks and keep
                  operations running smoothly behind the scenes.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/ai-automation"
                  className="group inline-flex h-[44px] items-center gap-2 rounded-[10px] bg-white px-6 text-[14px] font-semibold text-[#121212] transition-all hover:bg-white/90"
                >
                  Explore AI Automation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/contact?service=ai-automation"
                  className="inline-flex h-[44px] items-center rounded-[10px] border border-white/20 px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            {/* Right Bespoke Editorial Studio Artwork */}
            <div className="relative min-h-[260px] border-t border-white/10 bg-[#18181B] lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
              <Image
                src="/images/studio-automation.jpg"
                alt="Modular architectural sculpture representing Emeka Builds AI automation workflows"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Divisions 02 & 03: Software Engineering & AI Products with Bespoke Studio Visuals */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="card-light group flex flex-col justify-between overflow-hidden rounded-[26px]"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-black/[0.06] bg-[#F7F7F5]">
                <Image
                  src="/images/studio-software.jpg"
                  alt="Minimalist layered frosted glass interfaces representing custom software engineering"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-8 pb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  02 · Software Engineering
                </p>
                <h3 className="mt-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                  Custom websites, apps &amp; digital platforms
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#6F6F6F]">
                  We engineer reliable business websites, full-stack web
                  applications, SaaS platforms, admin dashboards, APIs, and
                  payment integrations built for long-term maintainability.
                </p>
              </div>
            </div>

            <div className="border-t border-black/[0.06] px-8 py-5">
              <Link
                href="/software-engineering"
                className="group/link inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#121212] hover:underline"
              >
                Explore Software Engineering
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="card-light group flex flex-col justify-between overflow-hidden rounded-[26px]"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-black/[0.06] bg-[#F7F7F5]">
                <Image
                  src="/images/studio-ai-products.jpg"
                  alt="Obsidian prism and acoustic glass rings representing Sermon AI and proprietary AI products"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-8 pb-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  03 · AI Products
                </p>
                <h3 className="mt-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                  Proprietary AI products built in-house
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#6F6F6F]">
                  Beyond client engineering, Emeka Builds develops and owns
                  practical AI-powered products designed to solve real
                  problems—starting with Sermon AI, a sermon intelligence
                  platform.
                </p>
              </div>
            </div>

            <div className="border-t border-black/[0.06] px-8 py-5">
              <Link
                href="/ai-products"
                className="group/link inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#121212] hover:underline"
              >
                Explore AI Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
