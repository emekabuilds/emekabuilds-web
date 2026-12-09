import type { Metadata } from "next";
import Link from "next/link";
import { AutomationWorkflowDemo } from "@/components/AutomationWorkflowDemo";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "AI Automation",
  description:
    "Partner with Emeka Builds to automate business workflows, customer support, lead qualification, social media publishing, browser tasks, and system integrations.",
  alternates: { canonical: "/ai-automation" },
};

const automationServices = [
  {
    number: "01",
    title: "Business Workflow Automation",
    problem:
      "Teams lose hours every week copying data between forms, spreadsheets, emails, and internal tools.",
    solution:
      "We map your operational steps and build reliable event-driven pipelines that move and transform data automatically.",
    whoBenefits: "Operations teams, agencies, service businesses, and founders.",
    deliverable:
      "Production workflow pipeline, error handling, and clear operational documentation.",
  },
  {
    number: "02",
    title: "AI Agents & Assistants",
    problem:
      "Internal teams spend significant time searching documents, drafting routine responses, and triaging requests.",
    solution:
      "We build purpose-built AI assistants connected to your approved knowledge base and business tools with human-in-the-loop controls where needed.",
    whoBenefits: "Founders, knowledge-heavy teams, and customer-facing organizations.",
    deliverable:
      "Custom AI assistant interface or backend agent integrated with your tools.",
  },
  {
    number: "03",
    title: "Customer Support Automation",
    problem:
      "Slow first responses and repetitive FAQ tickets overload support staff and frustrate customers.",
    solution:
      "Automated triage classifies incoming enquiries, answers common questions accurately from approved documentation, and escalates complex cases with context.",
    whoBenefits: "E-commerce stores, SaaS platforms, and hospitality/service brands.",
    deliverable:
      "Automated support routing, response drafts or replies, and escalation alerts.",
  },
  {
    number: "04",
    title: "Lead Generation & Qualification",
    problem:
      "Inbound leads go cold when enquiries sit unread or when sales teams cannot tell which prospects fit best.",
    solution:
      "Incoming enquiries are analyzed by AI, scored against your criteria, logged into your CRM, and routed to the right person immediately.",
    whoBenefits: "B2B services, consulting firms, real estate, and agencies.",
    deliverable:
      "Automated lead intake, qualification logic, CRM sync, and instant team alerts.",
  },
  {
    number: "05",
    title: "Marketing & Social Media Automation",
    problem:
      "Maintaining consistent publishing across multiple platforms manually is time-consuming and easy to fall behind on.",
    solution:
      "Structured content pipelines prepare, format, schedule, and publish posts across social channels with consistent brand rules.",
    whoBenefits: "Brands, creators, media teams, and marketing departments.",
    deliverable:
      "End-to-end publishing automation workflow with scheduling and status tracking.",
  },
  {
    number: "06",
    title: "Browser & Task Automation",
    problem:
      "Some platforms lack official APIs, forcing teams to repeat tedious browser clicks, exports, or account management tasks manually.",
    solution:
      "We engineer controlled browser automations and extensions that execute repetitive web tasks reliably and cleanly.",
    whoBenefits: "Digital operators, content managers, and administrative teams.",
    deliverable:
      "Custom browser automation script or extension with clear controls and logs.",
  },
  {
    number: "07",
    title: "Business System Integrations",
    problem:
      "Disconnected payment processors, CRMs, booking tools, and messaging apps create blind spots and manual reconciliation.",
    solution:
      "We connect your tools via webhooks and REST APIs—such as Square, Paystack, Stripe, CRMs, and email—so systems stay synchronized.",
    whoBenefits: "Growing businesses operating across multiple SaaS platforms.",
    deliverable:
      "Secure API and webhook integration layer with verified event handling.",
  },
  {
    number: "08",
    title: "Reporting & Administrative Automation",
    problem:
      "Compiling weekly summaries, invoice checks, and operational updates manually delays decision-making.",
    solution:
      "Scheduled automations gather data from your sources, summarize key activity, and deliver clean reports to email or Slack.",
    whoBenefits: "Business owners, finance/admin leads, and operations managers.",
    deliverable:
      "Automated scheduled reporting pipeline with formatted summaries.",
  },
];

export default function AiAutomationPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip rounded-b-[40px] bg-white pb-16 pt-[148px] md:rounded-b-[48px] md:pb-24 md:pt-[172px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.65) 0%, rgba(218, 246, 247, 0.3) 55%, rgba(255, 255, 255, 0) 100%),
              radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.7) 0%, rgba(236, 205, 186, 0.35) 52%, rgba(255, 255, 255, 0) 100%)
            `,
          }}
        />
        <div className="relative mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[740px]">
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
              Division 01 · Primary Focus
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px]">
              <span className="block font-semibold">AI Automation</span>
              <span className="block font-normal text-[#202020]">
                built around your real business operations.
              </span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              We partner with businesses in Nigeria and internationally to
              eliminate repetitive manual work, connect disconnected tools, and
              deploy practical AI workflows that run reliably behind the scenes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact?service=ai-automation"
                className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
              >
                Book an Automation Consultation
              </Link>
              <Link
                href="/work"
                className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-white/80 px-6 text-[14px] font-medium text-[#202020] shadow-framer transition-colors hover:bg-white"
              >
                See Automation Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Workflow Example */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <AutomationWorkflowDemo />
        </div>
      </section>

      {/* 8 Automation Capabilities */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[640px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              What we automate
            </h2>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#6F6F6F]">
              Every engagement starts with your actual process and ends with a
              documented, maintainable system your team can rely on.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {automationServices.map((service) => (
              <article
                key={service.number}
                className="card-light flex flex-col justify-between rounded-[24px] p-7 sm:p-8"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                    {service.number}
                  </span>
                  <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#121212]">
                    {service.title}
                  </h3>

                  <dl className="mt-5 space-y-3.5 text-[14px] leading-[1.55]">
                    <div>
                      <dt className="font-semibold text-[#121212]">
                        The problem it solves
                      </dt>
                      <dd className="mt-0.5 text-[#6F6F6F]">
                        {service.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#121212]">
                        How it works
                      </dt>
                      <dd className="mt-0.5 text-[#6F6F6F]">
                        {service.solution}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#121212]">
                        Who benefits
                      </dt>
                      <dd className="mt-0.5 text-[#6F6F6F]">
                        {service.whoBenefits}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-black/[0.06] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
                    What you receive
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#202020]">
                    {service.deliverable}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to automate a bottleneck in your business?"
        subheading="Share the manual process slowing your team down. We will assess whether AI automation is the right fit and map out a practical implementation plan."
        ctaLabel="Discuss Your Automation"
        href="/contact?service=ai-automation"
      />
    </main>
  );
}
