"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discovery & Workflow Audit",
    description:
      "We map your current operations, pinpoint the highest-ROI bottlenecks, and lock in a clear scope and timeline before writing a line of code.",
    deliverable: "Architecture plan & fixed scope",
  },
  {
    step: "02",
    title: "Focused Engineering Sprints",
    description:
      "We build your AI automations, APIs, and frontend in tight weekly iterations—with live preview links so you can test real progress early.",
    deliverable: "Live staging environment",
  },
  {
    step: "03",
    title: "Production Launch & Ownership",
    description:
      "We deploy to your infrastructure, verify reliability and security, and hand over clean documentation so your team owns the entire system.",
    deliverable: "Production deploy & handoff docs",
  },
];

export function Process() {
  return (
    <section id="process" className="px-2 py-8 sm:px-4">
      {/* Kinso-style High-Contrast Dark Rounded Section */}
      <div className="mx-auto max-w-[1400px] rounded-[40px] bg-[#111111] px-4 py-24 text-white md:rounded-[56px] md:px-10 md:py-32">
        <div className="mx-auto max-w-[1086px]">
          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)", y: 14 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.39, 0.575, 0.565, 1] }}
            className="mx-auto max-w-[620px] text-center"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white/10 px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-white ring-1 ring-inset ring-white/15">
              How We Work
            </span>
            <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
              <span className="block font-semibold">
                From idea to live system,
              </span>
              <span className="block font-normal text-white/75">
                in three transparent steps.
              </span>
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, filter: "blur(6px)", y: 18 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.39, 0.575, 0.565, 1],
                }}
                className="card-dark flex flex-col justify-between rounded-[26px] p-8"
              >
                <div>
                  <span className="text-[12px] font-semibold tracking-[0.12em] text-white/50">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-white/65">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-4">
                  <p className="text-[12px] font-medium text-white/90">
                    {item.deliverable}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
