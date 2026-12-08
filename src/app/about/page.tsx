import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Emeka Builds—a founder-led AI Automation & Software Studio serving Nigeria and international clients.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Clarity over hype",
    body: "We speak in plain business and engineering terms. If an automation or software build is not the right solution for your problem, we will say so upfront.",
  },
  {
    title: "Built to be owned",
    body: "We write clean, maintainable code and document how your workflows operate so you are never trapped in a black box.",
  },
  {
    title: "Founder-led accountability",
    body: "As a founder-led studio, every project receives direct technical attention from discovery through deployment—with plans to grow thoughtfully as client demand expands.",
  },
];

export default function AboutPage() {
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
              About Emeka Builds
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px]">
              <span className="block font-semibold">
                A founder-led studio,
              </span>
              <span className="block font-normal text-[#202020]">
                focused on intelligent systems and practical software.
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6F6F6F]">
                Our Story &amp; Direction
              </p>
              <h2 className="mt-3 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#121212]">
                Building intelligent systems. Automating business operations.
                Engineering digital products.
              </h2>
            </div>

            <div className="space-y-5 text-[16px] leading-[1.7] text-[#6F6F6F] lg:col-span-7">
              <p>
                Emeka Builds is an AI Automation &amp; Software Studio founded
                with a straightforward conviction: modern businesses should not
                waste valuable human time on repetitive manual workflows or
                struggle with fragile digital tools.
              </p>
              <p>
                Operating initially as a founder-led studio serving clients in
                Nigeria and internationally, we work closely with business
                owners, operators, and organizations to design practical AI
                automations and custom full-stack software.
              </p>
              <p>
                Alongside client work, we invest in developing our own
                proprietary AI-powered products—starting with Sermon AI—as we
                build toward a larger engineering team focused on dependable,
                high-utility technology.
              </p>
            </div>
          </div>

          {/* Operating Principles */}
          <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, idx) => (
              <div key={p.title} className="card-light rounded-[24px] p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.015em] text-[#121212]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6F6F6F]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
