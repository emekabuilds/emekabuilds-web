import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="mx-auto max-w-[1086px] px-4 py-16 sm:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#121212]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em]">
                EMEKABUILDS
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#6F6F6F]">
              Building intelligent systems. Automating business operations.
              Engineering digital products.
            </p>
            <p className="mt-4 text-[13px] font-medium text-[#202020]">
              AI Automation &amp; Software Studio · Nigeria &amp; International
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold text-[#121212]">
              Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6F6F6F]">
              <li>
                <Link
                  href="/ai-automation"
                  className="transition-colors hover:text-[#121212]"
                >
                  AI Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/software-engineering"
                  className="transition-colors hover:text-[#121212]"
                >
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-products"
                  className="transition-colors hover:text-[#121212]"
                >
                  AI Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio */}
          <div className="md:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#121212]">Studio</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6F6F6F]">
              <li>
                <Link
                  href="/work"
                  className="transition-colors hover:text-[#121212]"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#121212]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#121212]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#121212]">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#6F6F6F]">
              <li>
                <a
                  href="mailto:emekabuilds3@gmail.com"
                  className="transition-colors hover:text-[#121212]"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/emekabuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#121212]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 text-[12.5px] text-[#6F6F6F] sm:flex-row sm:items-center">
          <p>© 2026 Emeka Builds. All rights reserved.</p>
          <p>emekabuilds3@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
