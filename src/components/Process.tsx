"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand the business problem, map current workflows, and identify where automation or custom software creates the clearest operational value.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "Identify the best technical solution—selecting the right architecture, AI models, and integrations without unnecessary complexity.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Engineer and implement the solution cleanly in focused iterations with transparent progress and verifiable deliverables.",
  },
  {
    step: "04",
    title: "Optimize",
    description:
      "Test in real-world conditions, refine reliability and edge cases, and provide ongoing support as your operations evolve.",
  },
];

export function Process() {
  return (
    <section id="process" className="px-2 py-8 sm:px-4">
      <div className="mx-auto max-w-[1400px] rounded-[40px] bg-[#111111] px-4 py-24 text-white md:rounded-[56px] md:px-10 md:py-28">
        <div className="mx-auto max-w-[1086px]">
          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)", y: 14 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[620px] text-center"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white/10 px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-white ring-1 ring-inset ring-white/15">
              How We Work
            </span>
            <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
              <span className="block font-semibold">
                A clear, disciplined process,
              </span>
              <span className="block font-normal text-white/75">
                from problem discovery to ongoing support.
              </span>
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, filter: "blur(6px)", y: 18 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-dark flex flex-col justify-between rounded-[24px] p-7"
              >
                <div>
                  <span className="text-[12px] font-semibold tracking-[0.12em] text-white/45">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-white/65">
                    {item.description}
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
