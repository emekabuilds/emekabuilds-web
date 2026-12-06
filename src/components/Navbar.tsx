"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: [0.39, 0.575, 0.565, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4 md:pt-6"
    >
      <div className="mx-auto max-w-[832px] rounded-[12px] bg-white/65 px-4 backdrop-blur-md shadow-framer border border-black/[0.05]">
        <div className="flex h-[54px] items-center justify-between">
          {/* Left: Minimal Wordmark + Hairline Divider + Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="flex items-center gap-2.5 text-[#121212] transition-opacity hover:opacity-80"
            >
              {/* Clean geometric monogram mark */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="7" height="7" rx="2" fill="#202020" />
                <rect x="11" y="2" width="7" height="7" rx="2" fill="#9dcad1" />
                <rect x="2" y="11" width="7" height="7" rx="2" fill="#dfb59d" />
                <rect x="11" y="11" width="7" height="7" rx="2" fill="#202020" />
              </svg>
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#121212]">
                EMEKABUILDS
              </span>
            </a>

            <span className="hidden h-4 w-px bg-black/10 md:block" />

            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-[8px] px-3 py-1.5 text-[14px] font-medium tracking-[-0.14px] text-[#202020]/80 transition-colors hover:bg-black/[0.04] hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Crisp Ink CTA */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#contact"
              className="inline-flex h-[32px] items-center justify-center rounded-[10px] bg-[#202020] px-5 text-[14px] font-medium tracking-[-0.14px] text-white shadow-framer transition-all hover:bg-black active:scale-[0.98]"
            >
              Book a call
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#202020] hover:bg-black/5 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-black/[0.06] py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[8px] px-3 py-2 text-[14px] font-medium text-[#202020] hover:bg-black/[0.04]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-[38px] items-center justify-center rounded-[10px] bg-[#202020] text-[14px] font-medium text-white"
              >
                Book a call
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}
