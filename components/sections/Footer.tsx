"use client";

import { ChevronDown, Globe } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const columns = [
  {
    heading: "Product",
    links: [
      "Digital Employee ID",
      "Digital Business Card",
      "QR Identity",
      "Employee Directory",
      "Email Signature",
      "Contact Management",
      "Wallet Integration (Apple & Google)",
      "Mobile apps",
      "Analytics & Insights",
      "Admin management",
      "Security & compliance",
    ],
  },
  {
    heading: "Solutions",
    links: [
      "For HR Teams",
      "For IT Teams",
      "For Marketing Teams",
      "For Sales Teams",
      "For Leadership",
      "For Small Business",
      "For Enterprise",
      "Compare OneCardX",
    ],
  },
  {
    heading: "Resources",
    links: [
      "Help center",
      "Resource center",
      "Blog",
      "Customer stories",
      "Learning hub",
      "Developer docs",
      "API documentation",
      "Release notes",
    ],
  },
  {
    heading: "Company",
    links: [
      "About us",
      "Leadership",
      { label: "Careers", badge: "We're hiring" },
      "Newsroom",
      "Become a partner",
      "Contact us",
    ],
  },
  {
    heading: "Get Started",
    links: [
      "Pricing",
      "Sign up for free",
      "Get a demo",
      "Book a Demo",
      "Security overview",
    ],
  },
];

const legalLinks = [
  "Privacy Policy",
  "Legal",
  "Status",
  "Cookie Settings",
  "Your Privacy Choices",
];

export default function Footer() {
  return (
    <footer className="w-full bg-[var(--canvas)] border-t border-[var(--hairline)]">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 pt-14 pb-8">
        <AnimateOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 mb-14">
            {columns.map(({ heading, links }) => (
              <div key={heading}>
                <p className="text-[0.8rem] font-bold text-[var(--ink)] mb-4">
                  {heading}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => {
                    const isObj = typeof link === "object";
                    const label = isObj ? link.label : link;
                    const badge = isObj ? link.badge : null;

                    return (
                      <li key={label}>
                        <a
                          href="#"
                          className="text-[0.8rem] text-[var(--body)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-2"
                        >
                          {label}
                          {badge && (
                            <span className="text-[0.6rem] font-semibold text-[var(--primary)] bg-[var(--chip-bg)] rounded-full px-2 py-0.5">
                              {badge}
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </AnimateOnScroll>

        <div className="border-t border-[var(--hairline)] pt-6 flex flex-col md:flex-row items-center md:items-center justify-between gap-4">
          <button className="inline-flex items-center gap-1.5 text-[0.75rem] text-[var(--mute)] hover:text-[var(--ink)] transition-colors min-h-[44px]">
            <Globe size={14} />
            <span>English</span>
            <ChevronDown size={12} />
          </button>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[0.7rem] text-[var(--mute)] hover:text-[var(--ink)] transition-colors"
              >
                {link}
              </a>
            ))}
            <span className="text-[0.7rem] text-[var(--mute)]">
              © Copyright OneCardX 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
