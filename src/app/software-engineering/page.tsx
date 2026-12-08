import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Software Engineering",
  description:
    "Custom business websites, full-stack web applications, SaaS platforms, e-commerce systems, admin dashboards, APIs, and MVP development by Emeka Builds.",
  alternates: { canonical: "/software-engineering" },
};

const capabilities = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Fast, conversion-focused websites built with clean architecture, clear messaging, and strong SEO foundations for Nigerian and international brands.",
    outcome: "Credible digital presence built for conversion and speed",
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Custom full-stack web applications tailored to your operational workflows, customer portals, booking systems, and event platforms.",
    outcome: "Reliable software designed around how your business actually works",
  },
  {
    number: "03",
    title: "SaaS Platforms",
    description:
      "Multi-user software products engineered with authentication, role-based access, database architecture, and subscription-ready billing foundations.",
    outcome: "Scalable product architecture ready for real users",
  },
  {
    number: "04",
    title: "E-Commerce Systems",
    description:
      "Custom online ordering storefronts, corporate catering checkout flows, and digital ticketing systems with automated order notifications.",
    outcome: "Smooth purchasing flows with dependable payment handling",
  },
  {
    number: "05",
    title: "Admin Dashboards",
    description:
      "Clean internal control panels for managing orders, customers, inventory, staff operations, and reporting without wrestling with spreadsheets.",
    outcome: "Clear operational visibility for your team",
  },
  {
    number: "06",
    title: "Backend Systems & APIs",
    description:
      "Structured server-side APIs, PostgreSQL/Prisma data models, webhook handlers, and background workflows engineered for maintainability.",
    outcome: "Clean, documented backend infrastructure",
  },
  {
    number: "07",
    title: "Payment & Third-Party Integrations",
    description:
      "Secure integrations with Paystack, Square, Stripe, email providers, CRMs, and external SaaS platforms—verified end to end.",
    outcome: "Connected systems with fewer manual handoffs",
  },
  {
    number: "08",
    title: "MVP Development",
    description:
      "Focused engineering for founders turning a validated idea into a working first version—prioritizing core functionality and clean code you can build on.",
    outcome: "A real, deployable product without bloated timelines",
  },
];

export default function SoftwareEngineeringPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip rounded-b-[40px] bg-white pb-16 pt-[148px] md:rounded-b-[48px] md:pb-24 md:pt-[172px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(103% 82% at -30% 84%, rgba(157, 202, 209, 0.6) 0%, rgba(218, 246, 247, 0.28) 55%, rgba(255, 255, 255, 0) 100%),
              radial-gradient(82% 72% at 115% 82%, rgba(223, 181, 157, 0.65) 0%, rgba(236, 205, 186, 0.32) 52%, rgba(255, 255, 255, 0) 100%)
            `,
          }}
        />
        <div className="relative mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[740px]">
            <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
              Division 02 · Software Engineering
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px]">
              <span className="block font-semibold">Custom software,</span>
              <span className="block font-normal text-[#202020]">
                engineered for reliability and growth.
              </span>
            </h1>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              We build web platforms, internal applications, and backend systems
              using modern TypeScript, Next.js, and cloud databases—prioritizing
              clarity, performance, and long-term maintainability.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
              >
                Discuss Your Software Project
              </Link>
              <Link
                href="/work"
                className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-white/80 px-6 text-[14px] font-medium text-[#202020] shadow-framer transition-colors hover:bg-white"
              >
                Explore Shipped Platforms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[620px]">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              Engineering capabilities
            </h2>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#6F6F6F]">
              Clean codebases, structured data models, and thoughtful user
              interfaces designed to hold up in production.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((cap) => (
              <article
                key={cap.number}
                className="card-light flex flex-col justify-between rounded-[24px] p-7 sm:p-8"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                    {cap.number}
                  </span>
                  <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#121212]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-black/[0.06] pt-4">
                  <p className="text-[13px] font-medium text-[#202020]">
                    {cap.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Planning a custom website, platform, or MVP?"
        subheading="Tell us what you need to build and we will outline a clear architecture, timeline, and engineering approach."
        ctaLabel="Start a Conversation"
      />
    </main>
  );
}
