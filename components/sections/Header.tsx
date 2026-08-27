"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Product", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
  { label: "Pricing", hasDropdown: false },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--canvas)] border-b border-[var(--hairline)]">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 flex items-center justify-between py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0" aria-label="OneCardX home">
          <Image
            src="/logo.svg"
            alt="OneCardX logo"
            width={32}
            height={32}
            className="h-7 w-7"
            priority
          />
          <span className="text-body-md font-semibold text-[var(--ink)] hidden sm:inline">
            OneCard<span className="text-[var(--primary)]">X</span>
          </span>
        </a>

        {/* Desktop Nav Links — visible at bp-laptop (1024px+) */}
        <nav className="hidden lg:flex items-center gap-8 ml-10" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-1 text-body-md font-medium text-[var(--ink)] hover:text-[var(--primary)] transition-colors min-h-[44px] cursor-pointer"
            >
              {link.label}
              {link.hasDropdown && (
                <ChevronDown size={16} strokeWidth={1.75} className="text-[var(--mute)]" />
              )}
            </button>
          ))}
        </nav>

        {/* Spacer to push CTAs right */}
        <div className="hidden lg:block flex-1" />

        {/* Desktop CTAs — visible at bp-laptop (1024px+) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--ink)] border border-[var(--hairline)] rounded-full px-5 py-2.5 min-h-[44px] hover:border-[var(--mute)] transition-colors"
          >
            Log In
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--on-primary)] bg-[var(--primary)] rounded-full px-5 py-2.5 min-h-[44px] hover:bg-[var(--primary-hover)] transition-colors"
          >
            Get started for free
          </a>
        </div>

        {/* Mobile Hamburger — visible below bp-laptop */}
        <button
          className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={24} className="text-[var(--ink)]" />
          ) : (
            <Menu size={24} className="text-[var(--ink)]" />
          )}
        </button>
      </div>

      {/* Mobile Menu — slide-down panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--hairline)] bg-[var(--canvas)]">
          <nav className="w-full px-5 sm:px-8 py-6 flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <button
                key={link.label}
                className="flex items-center justify-between text-body-md font-medium text-[var(--ink)] py-3 px-2 rounded-lg hover:bg-[var(--canvas-soft)] transition-colors min-h-[44px] w-full text-left"
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown size={16} strokeWidth={1.75} className="text-[var(--mute)]" />
                )}
              </button>
            ))}

            {/* Mobile CTAs */}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[var(--hairline)]">
              <a
                href="#"
                className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--ink)] border border-[var(--hairline)] rounded-full px-5 py-3 min-h-[44px] hover:border-[var(--mute)] transition-colors"
              >
                Log In
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--on-primary)] bg-[var(--primary)] rounded-full px-5 py-3 min-h-[44px] hover:bg-[var(--primary-hover)] transition-colors"
              >
                Get started for free
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
