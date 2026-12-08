"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "AI Automation", href: "/ai-automation" },
  { label: "Software", href: "/software-engineering" },
  { label: "AI Products", href: "/ai-products" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: [0.39, 0.575, 0.565, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4 md:pt-6"
    >
      <div className="mx-auto max-w-[960px] rounded-[12px] bg-white/75 px-4 backdrop-blur-md shadow-framer border border-black/[0.05]">
        <div className="flex h-[54px] items-center justify-between gap-4">
          {/* Left: Live-Motion Geometric Mark + Wordmark + Divider + Links */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 text-[#121212] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020] rounded-md"
            >
              <motion.svg
                width="22"
                height="22"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <motion.rect
                  x="2"
                  y="2"
                  width="7"
                  height="7"
                  rx="2"
                  fill="#202020"
                  animate={{ scale: [1, 0.82, 1], rx: [2, 3.5, 2] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "5.5px 5.5px" }}
                />
                <motion.rect
                  x="11"
                  y="2"
                  width="7"
                  height="7"
                  rx="2"
                  fill="#9dcad1"
                  animate={{ scale: [0.85, 1.05, 0.85], rx: [3.5, 2, 3.5] }}
                  transition={{
                    duration: 2.8,
                    delay: 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "14.5px 5.5px" }}
                />
                <motion.rect
                  x="2"
                  y="11"
                  width="7"
                  height="7"
                  rx="2"
                  fill="#dfb59d"
                  animate={{ scale: [0.85, 1.05, 0.85], rx: [3.5, 2, 3.5] }}
                  transition={{
                    duration: 2.8,
                    delay: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "5.5px 14.5px" }}
                />
                <motion.rect
                  x="11"
                  y="11"
                  width="7"
                  height="7"
                  rx="2"
                  fill="#202020"
                  animate={{ scale: [1, 0.82, 1], rx: [2, 3.5, 2] }}
                  transition={{
                    duration: 2.8,
                    delay: 2.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "14.5px 14.5px" }}
                />
              </motion.svg>
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#121212]">
                EMEKABUILDS
              </span>
            </Link>

            <span className="hidden h-4 w-px bg-black/10 lg:block" />

            <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-[8px] px-3 py-1.5 text-[13.5px] font-medium tracking-[-0.14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020] ${
                      active
                        ? "bg-black/[0.06] text-black"
                        : "text-[#202020]/75 hover:bg-black/[0.04] hover:text-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Crisp Ink CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/contact"
              className="inline-flex h-[34px] items-center justify-center rounded-[10px] bg-[#202020] px-4 text-[13.5px] font-medium tracking-[-0.14px] text-white shadow-framer transition-all hover:bg-black active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020]"
            >
              Discuss Your Project
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#202020] hover:bg-black/5 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-black/[0.06] py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-[8px] px-3 py-2 text-[14px] font-medium ${
                      active
                        ? "bg-black/[0.06] text-black"
                        : "text-[#202020] hover:bg-black/[0.04]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-[40px] items-center justify-center rounded-[10px] bg-[#202020] text-[14px] font-medium text-white"
              >
                Discuss Your Project
              </Link>
            </div>
          </nav>
        )}
      </div>
    </motion.header>
  );
}
