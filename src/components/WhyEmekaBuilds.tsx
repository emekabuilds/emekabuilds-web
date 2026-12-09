"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Practical problem-solving",
    description:
      "We start with the operational bottleneck—not the latest hype. Every workflow or application is designed around a real business need.",
  },
  {
    number: "02",
    title: "AI-assisted engineering",
    description:
      "We combine disciplined full-stack software engineering with modern AI models so systems are structured, testable, and dependable.",
  },
  {
    number: "03",
    title: "Custom solutions over templates",
    description:
      "Your business workflows are specific. We build tailored automations and software that fit your existing tools rather than forcing one-size-fits-all workarounds.",
  },
  {
    number: "04",
    title: "Focus on measurable business value",
    description:
      "Whether reducing manual administrative hours, speeding up customer responses, or launching a digital platform, every deliverable targets clear operational utility.",
  },
  {
    number: "05",
    title: "Professional delivery & ongoing support",
    description:
      "Clear communication, structured milestones, clean documentation, and post-launch optimization so your systems keep working as your business grows.",
  },
];

export function WhyEmekaBuilds() {
  return (
    <section className="border-y border-black/[0.06] bg-[#F7F7F5] py-24 md:py-32">
      <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Intro + Studio Visual */}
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
            <h2 className="mt-5 text-[28px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[36px]">
              <span className="block font-semibold">
                Engineering discipline,
              </span>
              <span className="block font-normal text-[#202020]">
                applied to practical AI.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#6F6F6F]">
              Built for founders and teams in Nigeria and internationally who
              want reliable technical execution—without agency bloat or empty AI
              buzzwords.
            </p>

            {/* Framed Editorial Studio Visual */}
            <div className="mt-8 overflow-hidden rounded-[22px] border border-black/[0.07] bg-white p-2 shadow-framer-soft">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                <Image
                  src="/images/studio-automation.jpg"
                  alt="Emeka Builds modular system engineering visual"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Elevated White Pillar Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="card-light rounded-[20px] p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[11px] font-semibold text-[#121212]">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#121212]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
