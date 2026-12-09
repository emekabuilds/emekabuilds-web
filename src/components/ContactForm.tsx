"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const serviceOptions = [
  "AI Automation & Workflows",
  "AI Agents & Customer Support Automation",
  "Custom Website / Web Application",
  "SaaS Platform / MVP Development",
  "Payment & Business System Integration",
  "Sermon AI / AI Product Enquiry",
];

const SERVICE_PARAM_MAP: Record<string, string> = {
  "ai-automation": serviceOptions[0],
  software: serviceOptions[2],
  "ai-products": serviceOptions[5],
};

const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
];

const contactMethods = ["Email", "Video Call (Google Meet / Zoom)", "WhatsApp"];

export function ContactForm() {
  const searchParams = useSearchParams();
  const [startedAt] = useState(() => Date.now());
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: serviceOptions[0],
    description: "",
    budget: "",
    contactMethod: contactMethods[0],
    website: "", // Hidden honeypot
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [emailDelivered, setEmailDelivered] = useState(true);
  const [mailtoHref, setMailtoHref] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const param = searchParams.get("service");
    if (param && SERVICE_PARAM_MAP[param]) {
      setForm((prev) => ({ ...prev, service: SERVICE_PARAM_MAP[param] }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.description.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email, and project description.");
      return;
    }

    if (form.description.trim().length < 15) {
      setStatus("error");
      setErrorMsg("Please share a bit more detail about your project (at least 15 characters).");
      return;
    }

    setStatus("submitting");

    const subject = encodeURIComponent(`Project Enquiry: ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "N/A"}\nService: ${form.service}\nBudget: ${form.budget || "Not specified"}\nPreferred Contact: ${form.contactMethod}\n\nProject Description:\n${form.description}`
    );
    setMailtoHref(`mailto:emekabuilds3@gmail.com?subject=${subject}&body=${body}`);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        return;
      }
      setEmailDelivered(Boolean(data.delivered));
      setStatus("success");
      setForm({
        name: "",
        email: "",
        company: "",
        service: serviceOptions[0],
        description: "",
        budget: "",
        contactMethod: contactMethods[0],
        website: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or email emekabuilds3@gmail.com.");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card-light rounded-[26px] p-8 sm:p-10"
      >
        <span className="inline-flex rounded-full bg-black/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#121212]">
          Enquiry Submitted
        </span>
        <h2 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-[#121212]">
          Thank you for reaching out.
        </h2>
        <p className="mt-2.5 text-[15px] leading-[1.6] text-[#6F6F6F]">
          {emailDelivered
            ? "Your project details have been delivered to Emeka Builds. We will review your message and follow up via your preferred contact method."
            : "Your enquiry has been recorded. For the fastest direct reply, you can also send a pre-filled copy straight from your email app below."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {!emailDelivered && mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex h-[44px] items-center rounded-[10px] bg-[#202020] px-6 text-[14px] font-medium text-white shadow-framer transition-colors hover:bg-black"
            >
              Send Direct Email Copy
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex h-[44px] items-center rounded-[10px] border border-black/15 bg-white px-5 text-[13.5px] font-medium text-[#121212] transition-colors hover:bg-black/[0.03]"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-light space-y-5 rounded-[26px] p-7 sm:p-10"
      noValidate
    >
      {/* Quick Service Selector for Faster Conversion */}
      <div className="border-b border-black/[0.06] pb-5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6F6F6F]">
          What are you looking to start?
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            { label: "AI Automation Consultation", value: serviceOptions[0] },
            { label: "Custom Software Build", value: serviceOptions[2] },
            { label: "Sermon AI / Product", value: serviceOptions[5] },
          ].map((preset) => {
            const active = form.service === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, service: preset.value }))}
                className={`rounded-[10px] px-3.5 py-2.5 text-left text-[12.5px] font-medium transition-all ${
                  active
                    ? "bg-[#202020] text-white shadow-framer"
                    : "bg-black/[0.04] text-[#202020] hover:bg-black/[0.07]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hidden Honeypot for Spam Bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Name <span className="text-[#6F6F6F]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] placeholder:text-[#6F6F6F]/60 focus:border-[#202020] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Email <span className="text-[#6F6F6F]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] placeholder:text-[#6F6F6F]/60 focus:border-[#202020] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Company / Business Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Optional"
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] placeholder:text-[#6F6F6F]/60 focus:border-[#202020] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Service Required <span className="text-[#6F6F6F]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] focus:border-[#202020] focus:outline-none"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-[13px] font-medium text-[#121212]"
        >
          Project Description <span className="text-[#6F6F6F]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Describe the workflow you want to automate, the software you want to build, and any tools you currently use."
          className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] placeholder:text-[#6F6F6F]/60 focus:border-[#202020] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Budget Range <span className="text-[#6F6F6F]">(Optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] focus:border-[#202020] focus:outline-none"
          >
            <option value="">Select a range (optional)</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contactMethod"
            className="block text-[13px] font-medium text-[#121212]"
          >
            Preferred Contact Method
          </label>
          <select
            id="contactMethod"
            name="contactMethod"
            value={form.contactMethod}
            onChange={(e) => setForm({ ...form, contactMethod: e.target.value })}
            className="mt-2 w-full rounded-[10px] border border-black/12 bg-white px-3.5 py-2.5 text-[14px] text-[#121212] focus:border-[#202020] focus:outline-none"
          >
            {contactMethods.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="text-[13.5px] font-medium text-red-600">
          {errorMsg}
        </p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] bg-[#202020] px-7 text-[14px] font-medium text-white shadow-framer transition-all hover:bg-black disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending enquiry..." : "Submit Project Enquiry"}
        </button>
      </div>
    </form>
  );
}
