"use client";

import Image from "next/image";
import { Shield, Clock, FileCheck } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const trustItems = [
  { icon: Shield, label: "No credit card required" },
  { icon: Clock, label: "Setup in minutes" },
  { icon: FileCheck, label: "Built to scale" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-6">
          {/* Left column — text content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-[45%] xl:w-[42%] lg:pt-2 lg:shrink-0">
            <AnimateOnScroll delay={0} amount={0}>
              <span className="inline-flex items-center text-caption text-[var(--primary)] bg-[var(--chip-bg)] rounded-full px-3.5 py-1.5 mb-6">
                DIGITAL IDENTITY PLATFORM FOR MODERN TEAMS
              </span>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.1} amount={0}>
              <h1 className="text-display-xl text-[var(--ink)]">
                One Identity.
                <br />
                One Card.
                <br />
                <span className="text-[var(--primary)]">Every Connection.</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2} amount={0}>
              <p className="text-body-lg text-[var(--body)] mt-6 max-w-[520px]">
                OneCardX gives every employee a powerful digital identity—combining
                digital employee IDs, business cards, QR profiles, contact sharing
                and company branding in one connected platform.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.3} amount={0}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-8">
                <a
                  href="#"
                  className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--on-primary)] bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors"
                >
                  Get Started Free
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center text-button-lg font-medium text-[var(--ink)] border border-[var(--hairline)] rounded-full px-7 py-3.5 min-h-[48px] hover:border-[var(--mute)] transition-colors"
                >
                  Book a Demo
                </a>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.4} amount={0}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 mt-8">
                {trustItems.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--chip-bg)]">
                      <Icon size={18} className="text-[var(--primary)]" strokeWidth={1.75} />
                    </span>
                    <span className="text-body-md text-[var(--body)]">{label}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right column — hero mockup */}
          <AnimateOnScroll
            delay={0.3}
            amount={0}
            className="w-full lg:w-[55%] xl:w-[58%] flex items-start justify-center lg:justify-end"
          >
            <Image
              src="/hero-mockup.svg"
              alt="OneCardX dashboard showing digital ID cards and phone mockup"
              width={714}
              height={528}
              className="w-full h-auto max-w-none"
              priority
            />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
