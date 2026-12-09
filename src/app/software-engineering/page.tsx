import type { Metadata } from "next";
import Link from "next/link";
import { SoftwareVectorVisual } from "@/components/DivisionVisuals";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Software Engineering",
  description:
    "Custom business websites, full-stack web applications, SaaS platforms, e-commerce systems, admin dashboards, APIs, and MVP development by EmekaBuilds.",
  alternates: { canonical: "/software-engineering" },
};

const capabilities = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Fast, conversion-focused websites built with clean architecture and strong SEO foundations.",
    outcome: "Credible digital presence built for speed",
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Custom full-stack portals, booking systems, and event platforms built around your operations.",
    outcome: "Tailored software engineered for daily use",
  },
  {
    number: "03",
    title: "SaaS Platforms",
    description:
      "Multi-user products with authentication, role access, databases, and billing foundations.",
    outcome: "Scalable architecture ready for growth",
  },
  {
    number: "04",
    title: "E-Commerce Systems",
    description:
      "Custom ordering storefronts and ticketing platforms with automated payment confirmations.",
    outcome: "Smooth checkout & dependable order sync",
  },
  {
    number: "05",
    title: "Admin Dashboards",
    description:
      "Clean internal panels to manage orders, customers, staff, and reporting in one place.",
    outcome: "Clear operational visibility",
  },
  {
    number: "06",
    title: "Backend Systems & APIs",
    description:
      "Structured server APIs, PostgreSQL/Prisma data models, and reliable webhook handlers.",
    outcome: "Maintainable, well-documented infrastructure",
  },
  {
    number: "07",
    title: "Payment & API Integrations",
    description:
      "Verified integrations with Paystack, Square, Stripe, CRMs, and email providers.",
    outcome: "Connected systems with zero manual handoffs",
  },
  {
    number: "08",
    title: "MVP Development",
    description:
      "Focused engineering for founders turning a validated idea into a live first version.",
    outcome: "Clean, deployable product you own completely",
  },
];

export default function SoftwareEngineeringPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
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
                Division 02 · Software Engineering
              </span>
              <h1 className="mt-5 text-[34px] leading-[1.1] tracking-[-0.025em] text-black sm:text-[50px]">
                <span className="block font-semibold">Custom software,</span>
                <span className="mt-1 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text font-medium text-transparent">
                  engineered for reliability.
                </span>
              </h1>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
                Full-stack Next.js platforms, APIs, and internal tools built for
                speed, clarity, and long-term ownership.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?service=software"
                  className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                >
                  Discuss Your Software Project
                </Link>
                <Link
                  href="/work"
                  className="inline-flex h-[44px] items-center justify-center rounded-full border border-black/[0.08] bg-white/85 px-6 text-[14px] font-medium text-[#202020] transition-colors hover:bg-white"
                >
                  Explore Shipped Platforms
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-black/[0.08] bg-white/90 py-4 lg:col-span-5">
              <SoftwareVectorVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid — Warm Stone Band */}
      <section className="border-y border-black/[0.06] bg-[#F7F7F5] py-20 md:py-28">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="max-w-[580px]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
              Engineering Capabilities
            </span>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-black sm:text-[34px]">
              Built to hold up in production.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {capabilities.map((cap) => (
              <article
                key={cap.number}
                className="flex flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-7"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0284C7]">
                    {cap.number}
                  </span>
                  <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.02em] text-[#121212]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                    {cap.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-black/[0.06] pt-4">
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
        subheading="Share what you need to build and we'll map out a clean architecture and timeline."
        ctaLabel="Start a Conversation"
        href="/contact?service=software"
      />
    </main>
  );
}
