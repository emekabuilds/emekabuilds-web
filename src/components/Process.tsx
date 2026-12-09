"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discover",
    description: "Map your workflow and pinpoint the real operational problem.",
  },
  {
    step: "02",
    title: "Strategize",
    description: "Choose the cleanest AI or software architecture for the job.",
  },
  {
    step: "03",
    title: "Build",
    description: "Engineer and deploy the system in focused, transparent sprints.",
  },
  {
    step: "04",
    title: "Optimize",
    description: "Test, refine edge cases, and support the system as you grow.",
  },
];

export function Process() {
  return (
    <section id="process" className="px-2 py-8 sm:px-4">
      <div className="mx-auto max-w-[1400px] rounded-[40px] bg-[#111111] px-4 py-20 text-white md:rounded-[52px] md:px-10 md:py-24">
        <div className="mx-auto max-w-[1086px]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[560px] text-center"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white/10 px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-white ring-1 ring-inset ring-white/15">
              How We Work
            </span>
            <h2 className="mt-4 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
              Four clear steps.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-dark rounded-[22px] p-6"
              >
                <span className="text-[11px] font-semibold tracking-[0.12em] text-white/45">
                  {item.step}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-white/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
