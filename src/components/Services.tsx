"use client";

import { motion } from "framer-motion";

const services = [
  {
    eyebrow: "01 · AI AUTOMATION",
    title: "Autonomous workflows & agents",
    description:
      "Replace repetitive manual ops with reliable AI systems. We build lead qualification pipelines, customer support agents, document extraction, and automated reporting tailored to your stack.",
    metric: "15–25 hrs saved weekly",
  },
  {
    eyebrow: "02 · CUSTOM SOFTWARE",
    title: "Full-stack web applications",
    description:
      "Production-ready Next.js platforms, client portals, booking & ticketing systems, and high-converting brand websites engineered for speed and clarity.",
    metric: "Next.js · TypeScript · Postgres",
  },
  {
    eyebrow: "03 · INTEGRATIONS",
    title: "CRM, payments & API sync",
    description:
      "Connect Square, Stripe, Paystack, HubSpot, Slack, WhatsApp, and internal databases so orders, leads, and customer updates flow automatically with zero copy-pasting.",
    metric: "Real-time webhooks & APIs",
  },
  {
    eyebrow: "04 · PRODUCT LAUNCHES",
    title: "Rapid MVPs built to scale",
    description:
      "Go from concept to live cloud deployment in weeks. Clean architecture, thoughtful motion design, and full ownership of your codebase from day one.",
    metric: "End-to-end delivery",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-36">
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
            Capabilities
          </span>
          <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
            <span className="block font-semibold">
              Built for operational clarity,
            </span>
            <span className="block font-normal text-[#202020]">
              not unnecessary complexity.
            </span>
          </h2>
          <p className="mt-4 text-[16px] leading-[1.45] text-[#6F6F6F]">
            We focus on four core areas where software and AI automation deliver
            immediate, measurable business leverage.
          </p>
        </motion.div>

        {/* Clean 2x2 Elevated Light Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, filter: "blur(6px)", y: 18 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.39, 0.575, 0.565, 1],
              }}
              className="card-light flex flex-col justify-between rounded-[26px] p-8 transition-transform duration-300 hover:-translate-y-1 md:p-10"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#6F6F6F]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 border-t border-black/[0.06] pt-4">
                <span className="text-[13px] font-medium text-[#202020]">
                  {item.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
