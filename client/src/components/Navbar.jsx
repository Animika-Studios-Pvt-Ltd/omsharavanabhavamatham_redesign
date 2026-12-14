import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'ABOUT US', href: '#about' },
  { label: 'SRI SHARAVANA BABA', href: '#babaji' },
  { label: 'MATHAM', href: '#matham' },
  { label: 'ASHRAMS & CENTRES TEMPLES', href: '#ashrams' },
  { label: 'SOCIAL IMPACT', href: '#social-impact' },
  { label: 'ACTIVITIES', href: '#activities' },
  { label: 'YOUTH WING', href: '#youth-wing' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-8 sm:px-14 lg:px-20">
      <div className="pointer-events-auto flex w-full max-w-[1140px] items-center justify-between rounded-b-[24px] bg-white px-5 py-2 shadow-sm sm:rounded-b-[28px] sm:px-8 sm:py-2.5">
        {/* Circular Foundation Logo overlapping into hero */}
        <a
          href="#"
          className="relative z-30 -mb-12 flex-shrink-0 transition-transform duration-200 hover:scale-105 sm:-mb-16"
          aria-label="Shree Sharavana Baba Foundation Home"
        >
          <img
            src="/images/sbf-logo.webp"
            alt="Shree Sharavana Baba Foundation"
            className="h-20 w-20 rounded-full bg-white object-contain shadow-md ring-2 ring-white sm:h-24 sm:w-24"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-[11px] font-medium tracking-wide text-[#6b2121] transition-colors hover:text-[#1aa8b0] xl:text-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#6b2121] hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="pointer-events-auto absolute inset-x-8 top-full mt-1 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-lg sm:inset-x-14 lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-xs font-medium tracking-wide text-[#6b2121] transition-colors hover:text-[#1aa8b0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
