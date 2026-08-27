"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const checklist = ["Create once", "Manage centrally", "Share everywhere"];

export default function TheSolution() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        {/* Left column — hub-and-spoke SVG diagram */}
        <AnimateOnScroll
          direction="left"
          className="w-full lg:w-[55%] xl:w-[58%] flex items-center justify-center"
        >
          <Image
            src="/solution-diagram.svg"
            alt="Hub-and-spoke diagram showing Jane Cooper's identity connected to Digital Employee ID, QR Profile, Business Card, Email Signature, Contacts, Employee Directory, Wallet, and Temporary Identity"
            width={700}
            height={500}
            className="w-full h-auto max-w-none"
            priority
          />
        </AnimateOnScroll>

        {/* Right column — text content */}
        <AnimateOnScroll
          delay={0.15}
          className="w-full lg:w-[45%] xl:w-[42%] flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <p className="text-caption font-semibold text-[var(--primary)] mb-4">
            THE SOLUTION
          </p>
          <h2 className="text-display-lg text-[var(--ink)] mb-6">
            One Identity Powers Everything
          </h2>
          <p className="text-body-lg text-[var(--body)] mb-8 max-w-[440px]">
            Create one authoritative employee identity and use it everywhere
            your business connects with people
          </p>
          <ul className="flex flex-col gap-4">
            {checklist.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check size={18} className="text-[#16A34A] shrink-0" strokeWidth={2.5} />
                <span className="text-body-md font-medium text-[var(--ink)]">{item}</span>
              </li>
            ))}
          </ul>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
