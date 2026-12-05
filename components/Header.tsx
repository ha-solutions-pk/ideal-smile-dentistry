"use client";

import Link from "next/link";
import { useState } from "react";
import { Bars3Icon, XMarkIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { clinic } from "@/lib/content";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "The Doctor", href: "#doctor-heading" },
  { label: "Smile Design", href: "#smile-design" },
  { label: "FAQ", href: "#faq" },
  { label: "Visit", href: "#visit" },
];

/**
 * Monogram mark: a serif "IS" on a sharp espresso square with a gold
 * ring — editorial, premium, no decoration. Drawn, not a photo — the
 * clinic has no logo of its own. The wordmark uses the short name; the
 * full name is in the footer, hero and page title.
 */
function ToothMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="6" className="fill-navy-800" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="5" className="stroke-gold" strokeWidth="1.5" />
      <text
        x="16"
        y="21.5"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontSize="13"
        fontWeight="600"
        className="fill-gold"
      >
        IS
      </text>
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur">
      <div className="container-responsive flex h-14 items-center justify-between md:h-16">
        <Link
          href="#top"
          className="flex min-h-11 items-center gap-2 text-[1.05rem] font-extrabold leading-none tracking-tight text-navy-800 md:text-xl"
          onClick={() => setMobileOpen(false)}
          aria-label={`${clinic.name} — back to top`}
        >
          <ToothMark className="h-8 w-8 shrink-0 md:h-9 md:w-9" />
          <span className="whitespace-nowrap">{clinic.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-2 text-[0.95rem] font-medium text-slate-700 transition-colors hover:text-navy-800"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#book"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-navy-900 sm:inline-flex"
          >
            Book a visit
          </a>
          <a
            href={`tel:${clinic.phoneTel}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white transition-colors hover:bg-navy-900 sm:hidden"
            aria-label={`Call ${clinic.name} at ${clinic.phoneDisplay}`}
          >
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-800 lg:hidden"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-slate-200 bg-white transition-[max-height,opacity] duration-200 ease-out lg:hidden ${
          mobileOpen ? "max-h-[480px] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="container-responsive grid gap-1 py-3"
          aria-label="Primary mobile"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block min-h-11 rounded-md px-3 py-2.5 font-medium text-slate-700 transition-colors hover:bg-navy-50 hover:text-navy-800"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-800 px-5 py-3 font-bold text-white transition-colors hover:bg-navy-900"
          >
            Book a visit — {clinic.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
