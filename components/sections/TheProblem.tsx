"use client";

import Image from "next/image";
import { X, Check } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const oldWayItems = [
  "Printed ID cards",
  "Paper business cards",
  "Outdated email signatures",
  "Inaccurate directories",
  "Contacts trapped on devices",
  "Manual onboarding",
  "Difficult offboarding",
];

const oneCardXItems = [
  "Digital identities",
  "Connected experiences",
  "Always up to date",
  "Centralized directory",
  "Company relationships protected",
  "Digital onboarding",
  "Controlled offboarding",
];

export default function TheProblem() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-20">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-10">
        {/* Left: text content */}
        <AnimateOnScroll className="w-full lg:w-[28%] xl:w-[26%] shrink-0">
          <p className="text-caption font-semibold text-[var(--primary)] mb-4">
            THE PROBLEM
          </p>
          <h2 className="text-display-lg text-[var(--ink)] mb-6">
            Your Business Identity Is Scattered
          </h2>
          <p className="text-body-lg text-[var(--body)] mb-4 max-w-[420px]">
            Outdated tools, disconnected systems and manual processes create
            friction, inaccuracy and lost opportunities.
          </p>
          <p className="text-body-lg text-[var(--body)] max-w-[420px]">
            Your employees represent your company everywhere. Their identity
            shouldn&apos;t be managed everywhere.
          </p>
        </AnimateOnScroll>

        {/* Right: 4-column panel */}
        <AnimateOnScroll
          delay={0.2}
          className="w-full lg:w-[72%] xl:w-[74%] grid grid-cols-1 lg:grid-cols-[1fr_1.3fr_1.3fr_1fr] rounded-2xl overflow-hidden border border-[var(--hairline)] bg-[var(--canvas)]"
        >
          <div className="relative min-h-[280px] lg:min-h-0">
            <Image
              src="/problem-lanyard.jpg"
              alt="Physical ID badges and lanyards representing the old way of identity management"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 22vw"
            />
          </div>

          <div className="p-5 lg:p-6 border-t lg:border-t-0 lg:border-l border-[var(--hairline)]">
            <p className="text-caption font-semibold text-[#DC2626] mb-5">
              THE OLD WAY
            </p>
            <ul className="flex flex-col gap-3.5">
              {oldWayItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X size={16} className="text-[#DC2626] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-body-md text-[var(--ink)] whitespace-nowrap">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 lg:p-6 border-t lg:border-t-0 lg:border-l border-[var(--hairline)]">
            <p className="text-caption font-semibold text-[var(--primary)] mb-5">
              ONECARDX
            </p>
            <ul className="flex flex-col gap-3.5">
              {oneCardXItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={16} className="text-[#16A34A] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-body-md text-[var(--ink)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[280px] lg:min-h-0 border-t lg:border-t-0 lg:border-l border-[var(--hairline)]">
            <Image
              src="/problem-phone.png"
              alt="Hand holding phone showing OneCardX digital identity card"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 22vw"
            />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
