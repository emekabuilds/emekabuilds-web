"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discover",
    tagline: "Map the bottleneck",
    description:
      "We examine your current workflow, pinpoint where time or revenue is leaking, and confirm whether automation or custom software is the right move.",
    output: "Clear problem scope & workflow map",
  },
  {
    step: "02",
    title: "Strategize",
    tagline: "Design the right system",
    description:
      "We choose the cleanest technical architecture—selecting the right AI models, APIs, and stack without bloated tools or lock-in.",
    output: "Technical blueprint & fixed milestones",
  },
  {
    step: "03",
    title: "Build",
    tagline: "Ship in focused sprints",
    description:
      "We engineer, integrate, and test your automation or web platform transparently so you see working progress early.",
    output: "Production-ready deployment",
  },
  {
    step: "04",
    title: "Optimize",
    tagline: "Refine & support",
    description:
      "We monitor real-world edge cases, tighten reliability, and hand over clear documentation with ongoing support as your business grows.",
    output: "Handoff docs & continuous care",
  },
];

export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = steps[active];
  const progressPercent = (active / (steps.length - 1)) * 100;

  return (
    <section id="process" className="px-2 py-8 sm:px-4">
      <div className="mx-auto max-w-[1400px] rounded-[40px] bg-[#111111] px-4 py-20 text-white md:rounded-[52px] md:px-10 md:py-24">
        <div className="mx-auto max-w-[960px]">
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

          {/* Interactive Connected Progress Track (Visible & Animated on Mobile + Desktop) */}
          <div className="relative mt-12 sm:mt-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[19px] right-[12.5%] left-[12.5%] h-[2px] bg-white/15 sm:top-[22px]"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#38BDF8] to-[#FB923C]"
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* 4 Step Nodes in a Single Row Across Mobile & Desktop */}
            <div className="relative grid grid-cols-4 gap-2 sm:gap-4">
              {steps.map((item, idx) => {
                const isActive = idx === active;
                const isCompleted = idx <= active;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActive(idx);
                    }}
                    className="group flex flex-col items-center text-center focus-visible:outline-none"
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-[11px] font-semibold transition-all duration-300 sm:h-11 sm:w-11 sm:text-[12px] ${
                        isActive
                          ? "bg-white text-[#111111] scale-110 shadow-[0_0_24px_rgba(255,255,255,0.28)]"
                          : isCompleted
                            ? "bg-white/20 text-white ring-1 ring-white/30"
                            : "bg-[#1c1c20] text-white/50 ring-1 ring-white/10 group-hover:bg-white/15 group-hover:text-white"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`mt-2.5 text-[12.5px] font-semibold transition-colors sm:mt-3 sm:text-[15px] ${
                        isActive ? "text-white" : "text-white/60 group-hover:text-white/90"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-0.5 hidden text-[12px] text-white/40 sm:block">
                      {item.tagline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="card-dark mt-8 rounded-[24px] p-6 sm:mt-10 sm:rounded-[26px] sm:p-9"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7DD3FC]">
                    Step {current.step} · {current.title}
                  </span>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-white/90 sm:text-[17px]">
                    {current.description}
                  </p>
                </div>

                <div className="shrink-0 rounded-[18px] border border-white/10 bg-white/[0.04] px-5 py-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white/45">
                    What you get
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-white">
                    {current.output}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
