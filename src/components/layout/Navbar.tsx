"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAVITEMS, ASKOFFER, BRANDNAME } from "@/common/navigation";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        {/* ── Logo ── */}
        <Link
          href={NAVITEMS[0].href}
          className="shrink-0 text-lg font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
        >
          {BRANDNAME}
        </Link>

        {/* ── Desktop Links ── */}
        <ul className="hidden items-center gap-8 md:flex" role="list">
          {NAVITEMS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[13px] font-medium uppercase tracking-wide text-white/85 transition-colors hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA + Mobile Toggle ── */}
        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden rounded-sm bg-white px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-white/90 md:inline-block"
          >
            {ASKOFFER}
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center text-white md:hidden"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      <div
        className={cn(
          "overflow-hidden border-t border-white/10 transition-[max-height] duration-300 ease-in-out md:hidden",
          isMobileOpen ? "max-h-72" : "max-h-0"
        )}
        aria-hidden={!isMobileOpen}
      >
        <ul className="flex flex-col gap-1 px-6 py-4" role="list">
          {NAVITEMS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="block rounded-sm px-3 py-2.5 text-[13px] font-medium uppercase tracking-wide text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                onClick={closeMobile}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link
              href="#contact"
              className="inline-block rounded-sm bg-white px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-white/90"
              onClick={closeMobile}
            >
              {ASKOFFER}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}