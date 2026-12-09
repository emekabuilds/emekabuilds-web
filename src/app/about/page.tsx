import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Emeka Builds—a founder-led AI Automation & Software Studio serving Nigeria and international clients.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Practical AI over hype",
    body: "We focus on where AI and automation genuinely remove operational friction. If a simpler software solution works better than an AI model, we recommend the simpler path.",
  },
  {
    title: "Engineering you can own",
    body: "Every workflow and application is built with clean, maintainable code and clear documentation so your business owns its systems without black-box lock-in.",
  },
  {
    title: "Direct founder accountability",
    body: "As a founder-led studio, every engagement receives direct technical attention from discovery through launch—with a clear vision to grow a focused engineering team over time.",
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
                building intelligent systems and practical software.
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Founder Profile & Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Founder Portrait Frame & Verified Info */}
            <div className="lg:col-span-5">
              <div className="card-light overflow-hidden rounded-[28px] p-5">
                {/* Clean Portrait Placeholder Ready for Founder Photo */}
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[20px] border border-dashed border-black/15 bg-[#FAFAFA] p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#202020] text-[18px] font-semibold tracking-wider text-white">
                    EB
                  </div>
                  <p className="mt-4 text-[13px] font-semibold text-[#121212]">
                    Founder Portrait
                  </p>
                  <p className="mt-1 max-w-[220px] text-[12px] leading-relaxed text-[#6F6F6F]">
                    Add your verified portrait image to{" "}
                    <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[11px]">
                      public/founder.jpg
                    </code>{" "}
                    when ready.
                  </p>
                </div>

                <div className="mt-5 px-1">
                  <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#121212]">
                    Emeka
                  </h2>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#6F6F6F]">
                    Founder &amp; Principal Engineer · Emeka Builds
                  </p>
                  <p className="mt-2 text-[13px] text-[#6F6F6F]">
                    Serving clients in Nigeria (WAT) and internationally
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Founder Introduction, Why Emeka Builds Exists, Engineering Philosophy & Long-Term Vision */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6F6F6F]">
                  Founder Introduction
                </p>
                <h2 className="mt-2.5 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#121212] sm:text-[32px]">
                  Building intelligent systems. Automating business operations.
                  Engineering digital products.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#6F6F6F]">
                  Emeka Builds is a founder-led AI Automation &amp; Software
                  Studio serving businesses in Nigeria and internationally. Every
                  project is approached with direct technical ownership—from
                  understanding the operational bottleneck to shipping a clean,
                  dependable system.
                </p>
              </div>

              <div className="border-t border-black/[0.06] pt-6">
                <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#121212]">
                  Why Emeka Builds exists
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#6F6F6F]">
                  Too many capable businesses lose hours every week to repetitive
                  manual workflows—copying enquiries between tools, answering the
                  same routine questions, or working around disconnected websites
                  and spreadsheets. Emeka Builds exists to replace that friction
                  with practical AI automation and custom software.
                </p>
              </div>

              <div className="border-t border-black/[0.06] pt-6">
                <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#121212]">
                  Engineering philosophy
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#6F6F6F]">
                  We treat AI as an engineering tool, not a gimmick. That means
                  clear architecture, verified integrations, maintainable code,
                  and honest scoping—choosing the simplest reliable solution that
                  delivers real operational value.
                </p>
              </div>

              <div className="border-t border-black/[0.06] pt-6">
                <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#121212]">
                  Long-term vision
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#6F6F6F]">
                  While operating initially as a founder-led studio, our
                  long-term vision is to grow a focused engineering team serving
                  international clients across AI Automation and Software
                  Engineering, while expanding our proprietary AI Products
                  division—starting with{" "}
                  <Link
                    href="/ai-products"
                    className="font-semibold text-[#121212] underline underline-offset-4 hover:opacity-80"
                  >
                    Sermon AI
                  </Link>
                  .
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/contact?service=ai-automation"
                  className="group inline-flex h-[44px] items-center gap-2 rounded-[10px] bg-[#202020] px-6 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                >
                  Request an Automation Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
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

      <CtaBand href="/contact?service=ai-automation" />
    </main>
  );
}
