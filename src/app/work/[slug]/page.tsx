import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-white text-[#202020]">
      {/* Case Study Hero */}
      <section className="relative overflow-x-clip bg-white pb-16 pt-[140px] md:pb-24 md:pt-[168px]">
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
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#6F6F6F] transition-colors hover:text-[#121212]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all work
          </Link>

          <div className="mt-6 max-w-[780px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-[28px] items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121212] shadow-framer">
                {project.category}
              </span>
              <span className="inline-flex h-[28px] items-center rounded-full bg-black/[0.06] px-3.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#202020]">
                {project.engagementType}
              </span>
              <span className="text-[12.5px] font-medium text-[#6F6F6F]">
                {project.status}
              </span>
            </div>

            <h1 className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-black sm:text-[46px]">
              {project.name}
            </h1>

            <p className="mt-5 text-[16.5px] leading-[1.6] text-[#6F6F6F] sm:text-[18.5px]">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[42px] items-center gap-1.5 rounded-full bg-[#202020] px-6 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                >
                  Visit Live Project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : project.slug === "sermon-ai" ? (
                <Link
                  href="/contact?service=ai-products"
                  className="inline-flex h-[42px] items-center gap-1.5 rounded-full bg-[#202020] px-6 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
                >
                  Request Sermon AI Access
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[42px] items-center gap-1.5 rounded-full bg-white/85 px-5 text-[14px] font-medium text-[#202020] shadow-framer transition-colors hover:bg-white"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-light rounded-[26px] p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                01 · The Problem
              </p>
              <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                Operational challenge
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#6F6F6F]">
                {project.problem}
              </p>
            </div>

            <div className="card-light rounded-[26px] p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                02 · The Solution
              </p>
              <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#121212]">
                What we engineered
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#6F6F6F]">
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (Dark Editorial Band) */}
      <section className="px-2 py-6 sm:px-4">
        <div className="mx-auto max-w-[1400px] rounded-[40px] bg-[#111111] px-4 py-20 text-white md:rounded-[52px] md:px-10 md:py-24">
          <div className="mx-auto max-w-[1086px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
              03 · System Architecture
            </p>
            <h2 className="mt-3 text-[26px] font-semibold tracking-[-0.02em] text-white sm:text-[34px]">
              How it works
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {project.howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="card-dark rounded-[24px] p-7"
                >
                  <span className="text-[12px] font-semibold tracking-[0.1em] text-white/45">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 text-[18.5px] font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/65">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Verified Stack */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1086px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                04 · Capabilities Delivered
              </p>
              <h2 className="mt-2.5 text-[24px] font-semibold tracking-[-0.02em] text-[#121212]">
                Key features &amp; implementation
              </h2>
              <ul className="mt-5 space-y-3">
                {project.keyCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#202020]"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#202020]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="card-light rounded-[24px] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                  Verified Technologies
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-black/[0.045] px-3.5 py-1.5 text-[13px] font-medium text-[#121212]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-black/[0.06] pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6F6F6F]">
                    Next Case Study
                  </p>
                  <Link
                    href={`/work/${nextProject.slug}`}
                    className="group mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#121212] hover:underline"
                  >
                    {nextProject.name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want to build a similar system for your business?"
        subheading="Tell us about your workflow or software requirements and we will outline a clear, practical approach."
        ctaLabel="Discuss Your Project"
        href={
          project.category === "AI & Automation"
            ? "/contact?service=ai-automation"
            : project.category === "AI Product"
              ? "/contact?service=ai-products"
              : "/contact?service=software"
        }
      />
    </main>
  );
}
