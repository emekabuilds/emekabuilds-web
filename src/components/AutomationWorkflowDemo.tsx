"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const workflowSteps = [
  {
    step: "01",
    label: "Customer Enquiry",
    detail:
      "A prospective client submits an enquiry through your website form, email, or messaging channel.",
    output: "Captured as structured payload",
  },
  {
    step: "02",
    label: "AI Analysis",
    detail:
      "An AI workflow reads the request, identifies intent, extracts contact and service requirements, and checks priority.",
    output: "Intent & requirements classified",
  },
  {
    step: "03",
    label: "CRM Record",
    detail:
      "Customer details, service interest, and enquiry summary are automatically logged in your CRM or database with zero copy-pasting.",
    output: "CRM contact & deal created",
  },
  {
    step: "04",
    label: "Tailored Response",
    detail:
      "A clear, relevant acknowledgement or next-step message is sent to the customer promptly based on their request.",
    output: "Customer reply dispatched",
  },
  {
    step: "05",
    label: "Team Notification",
    detail:
      "Your sales or operations team receives a clean summary alert in Slack, email, or WhatsApp with the full context ready for follow-up.",
    output: "Sales team alerted",
  },
];

export function AutomationWorkflowDemo() {
  const [active, setActive] = useState(0);
  const current = workflowSteps[active];

  return (
    <div className="rounded-[28px] bg-[#111111] p-6 text-white sm:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
            Practical Business Example
          </p>
          <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-white sm:text-[26px]">
            Inbound Enquiry to CRM &amp; Sales Alert
          </h2>
        </div>
        <p className="text-[13px] text-white/60">
          Click any stage to inspect how the workflow runs
        </p>
      </div>

      {/* Step Selector */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {workflowSteps.map((s, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-[14px] px-3.5 py-3 text-left transition-all ${
                isActive
                  ? "bg-white text-[#121212]"
                  : "bg-white/[0.06] text-white/75 hover:bg-white/[0.1] hover:text-white"
              }`}
            >
              <span
                className={`block text-[11px] font-semibold ${
                  isActive ? "text-[#6F6F6F]" : "text-white/45"
                }`}
              >
                STEP {s.step}
              </span>
              <span className="mt-1 block text-[13px] font-semibold leading-snug">
                {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-[20px] border border-white/10 bg-white/[0.04] p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">
                Stage {current.step} · {current.label}
              </p>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-white/90">
                {current.detail}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-white/10 px-4 py-1.5 text-[12px] font-medium text-white">
              {current.output}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
