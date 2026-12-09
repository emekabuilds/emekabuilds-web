"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Practical problem-solving",
    description: "Built around real bottlenecks, not AI hype.",
  },
  {
    number: "02",
    title: "AI-assisted engineering",
    description: "Modern AI paired with disciplined full-stack code.",
  },
  {
    number: "03",
    title: "Custom over one-size-fits-all",
    description: "Tailored directly to your existing tools and workflow.",
  },
  {
    number: "04",
    title: "Measurable business value",
    description: "Focused on speed, reliability, and operational clarity.",
  },
  {
    number: "05",
    title: "Clean delivery & support",
    description: "Clear milestones, documentation, and ongoing care.",
  },
];

export function WhyEmekaBuilds() {
  return (
    <section className="border-y border-black/[0.06] bg-[#F7F7F5] py-20 md:py-28">
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
              Why Emeka Builds
            </span>
            <h2 className="mt-4 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
              <span className="block font-semibold">
                Engineering discipline,
              </span>
              <span className="block font-normal text-[#202020]">
                applied to practical AI.
              </span>
            </h2>
          </motion.div>

          <div className="space-y-3 lg:col-span-7">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-light flex items-center gap-4 rounded-[18px] px-5 py-4"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[11px] font-semibold text-[#121212]">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#121212]">
                    {pillar.title}
                  </h3>
                  <p className="text-[13.5px] text-[#6F6F6F]">
                    {pillar.description}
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
