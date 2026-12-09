import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Discuss your AI automation project, custom software build, or AI product enquiry with EmekaBuilds.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Page Hero */}
      <section className="relative overflow-x-clip bg-white pb-12 pt-[148px] md:pb-16 md:pt-[176px]">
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
          <div className="max-w-[680px]">
            <span className="inline-flex h-[28px] items-center rounded-full border border-black/[0.08] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
              Start a Conversation
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.1] tracking-[-0.025em] text-black sm:text-[50px]">
              <span className="block font-semibold">Discuss your project,</span>
              <span className="mt-1 block bg-gradient-to-r from-[#121212] via-[#0284C7] to-[#EA580C] bg-clip-text font-medium text-transparent">
                with clear next steps.
              </span>
            </h1>
            <p className="mt-4 text-[16px] leading-[1.55] text-[#6F6F6F] sm:text-[18px]">
              Share the process you want to automate or the software you want to
              build.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Direct Contact Info */}
      <section className="border-t border-black/[0.06] bg-[#F7F7F5] py-16 pb-24 md:py-20 md:pb-32">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="card-light h-[480px] rounded-[26px] p-10 text-[14px] text-[#6F6F6F]">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="card-light rounded-[24px] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  Direct Contact
                </p>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-[12px] text-[#6F6F6F]">Email</p>
                    <a
                      href="mailto:emekabuilds3@gmail.com"
                      className="mt-0.5 block text-[15px] font-semibold text-[#121212] hover:underline"
                    >
                      emekabuilds3@gmail.com
                    </a>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#6F6F6F]">GitHub</p>
                    <a
                      href="https://github.com/emekabuilds"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-[15px] font-semibold text-[#121212] hover:underline"
                    >
                      github.com/emekabuilds
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#6F6F6F]">Availability</p>
                    <p className="mt-0.5 text-[14px] text-[#202020]">
                      Serving clients in Nigeria (WAT) and internationally.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#111111] p-7 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/50">
                  What happens next
                </p>
                <ol className="mt-4 space-y-3 text-[13.5px] leading-[1.55] text-white/80">
                  <li>1. We review your enquiry and operational context.</li>
                  <li>
                    2. We reply via your preferred channel to schedule a focused
                    discovery discussion.
                  </li>
                  <li>
                    3. You receive a clear technical recommendation and scope.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
