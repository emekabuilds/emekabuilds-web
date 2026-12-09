import type { Metadata } from "next";
import Link from "next/link";
import { AutomationVectorVisual } from "@/components/DivisionVisuals";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "AI Automation",
  description:
    "Partner with EmekaBuilds to automate business workflows, customer support, lead qualification, social media publishing, browser tasks, and system integrations.",
  alternates: { canonical: "/ai-automation" },
};

const automationServices = [
  {
    number: "01",
    title: "Business Workflow Automation",
    problem: "Hours lost copying data between forms, spreadsheets, and tools.",
    solution: "Event-driven pipelines that move and process data automatically.",
    whoBenefits: "Operations teams, agencies, and founders.",
    deliverable: "Production workflow pipeline + documentation.",
  },
  {
    number: "02",
    title: "AI Agents & Assistants",
    problem: "Teams spend too much time searching docs and drafting routine replies.",
    solution: "Custom AI assistants grounded in your approved knowledge and tools.",
    whoBenefits: "Founders and customer-facing organizations.",
    deliverable: "Custom AI assistant integrated with your stack.",
  },
  {
    number: "03",
    title: "Customer Support Automation",
    problem: "Slow first responses and repetitive FAQ tickets overload staff.",
    solution: "Automated triage answers common questions and escalates complex cases.",
    whoBenefits: "E-commerce, SaaS, and service brands.",
    deliverable: "Automated support routing, replies, and alerts.",
  },
  {
    number: "04",
    title: "Lead Generation & Qualification",
    problem: "Inbound leads go cold when enquiries sit unread.",
    solution: "AI scores incoming enquiries, logs them in your CRM, and alerts sales.",
    whoBenefits: "B2B services, consulting firms, and agencies.",
    deliverable: "Automated lead intake, CRM sync, and instant alerts.",
  },
  {
    number: "05",
    title: "Marketing & Social Media Automation",
    problem: "Consistent daily publishing across platforms is hard to sustain manually.",
    solution: "Automated topic discovery, AI copy generation, and scheduled posting.",
    whoBenefits: "Brands, creators, and marketing teams.",
    deliverable: "End-to-end scheduled publishing workflow.",
  },
  {
    number: "06",
    title: "Browser & Task Automation",
    problem: "Platforms without APIs force repetitive manual clicking.",
    solution: "Controlled browser scripts and extensions that automate web tasks.",
    whoBenefits: "Digital operators and administrative teams.",
    deliverable: "Custom browser automation or Chrome extension.",
  },
  {
    number: "07",
    title: "Business System Integrations",
    problem: "Disconnected payments, CRMs, and messaging tools create blind spots.",
    solution: "Secure webhook and REST API integrations across your SaaS tools.",
    whoBenefits: "Growing businesses using multiple cloud tools.",
    deliverable: "Verified API & webhook integration layer.",
  },
  {
    number: "08",
    title: "Reporting & Administrative Automation",
    problem: "Compiling weekly summaries and checks manually delays decisions.",
    solution: "Scheduled pipelines pull metrics and deliver clean summaries to email or Slack.",
    whoBenefits: "Business owners and operations leads.",
    deliverable: "Automated scheduled reporting pipeline.",
  },
];

export default function AiAutomationPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero — Unified Cerulean/Coral Ambient Wash */}
      <section className="relative overflow-x-clip bg-white pb-16 pt-[148px] md:pb-24 md:pt-[176px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(95% 78% at -22% 84%, rgba(56, 189, 248, 0.28) 0%, rgba(14, 165, 233, 0.12) 48%, rgba(255, 255, 255, 0) 100%),
              radial-gradient(82% 72% at 114% 80%, rgba(249, 115, 22, 0.24) 0%, rgba(251, 146, 60, 0.12) 48%, rgba(255, 255, 255, 0) 100%)
            `,
          }}
        />
        <div className="relative mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex h-[28px] items-center rounded-full border border-black/[0.08] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
                Division 01 · Primary Focus
              </span>
              <h1 className="mt-5 text-[34px] leading-[1.1] tracking-[-0.025em] text-black sm:text-[50px]">
                <span className="block font-semibold">AI Automation</span>
                <span className="mt-1 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text font-medium text-transparent">
                  built for real operations.
                </span>
              </h1>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
                Eliminate repetitive manual work, connect your tools, and run
                dependable AI workflows behind the scenes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?service=ai-automation"
                  className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                >
                  Book an Automation Consultation
                </Link>
                <Link
                  href="/work"
                  className="inline-flex h-[44px] items-center justify-center rounded-full border border-black/[0.08] bg-white/85 px-6 text-[14px] font-medium text-[#202020] transition-colors hover:bg-white"
                >
                  See Automation Work
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] bg-[#111111] lg:col-span-5">
              <AutomationVectorVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 8 Automation Capabilities — Warm Stone Band with Flat Crisp Cards */}
      <section className="border-y border-black/[0.06] bg-[#F7F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[580px]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EA580C]">
              Capabilities
            </span>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              What we automate.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {automationServices.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-7"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0284C7]">
                    {service.number}
                  </span>
                  <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.02em] text-[#121212]">
                    {service.title}
                  </h3>

                  <dl className="mt-4 space-y-2.5 text-[14px] leading-[1.55]">
                    <div>
                      <dt className="inline font-semibold text-[#121212]">
                        Problem:{" "}
                      </dt>
                      <dd className="inline text-[#6F6F6F]">{service.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#121212]">
                        Solution:{" "}
                      </dt>
                      <dd className="inline text-[#6F6F6F]">{service.solution}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#121212]">
                        Best for:{" "}
                      </dt>
                      <dd className="inline text-[#6F6F6F]">{service.whoBenefits}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 border-t border-black/[0.06] pt-4">
                  <p className="text-[12.5px] font-medium text-[#121212]">
                    Deliverable: <span className="font-normal text-[#6F6F6F]">{service.deliverable}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to automate a bottleneck in your business?"
        subheading="Share the manual process slowing your team down and we'll map out the cleanest solution."
        ctaLabel="Discuss Your Automation"
        href="/contact?service=ai-automation"
      />
    </main>
  );
}
