"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export default function CTABanner() {
  return (
    <section className="w-full bg-[var(--primary)]">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left column — text + buttons */}
          <AnimateOnScroll className="w-full lg:w-[48%] xl:w-[45%] shrink-0 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-display-lg text-white font-bold mb-5">
              Give Your Company a Smarter Digital Identity.
            </h2>
            <p className="text-body-lg text-white/85 mb-8 max-w-[480px]">
              Give every employee one professional identity they can carry,
              share and use everywhere. Create digital employee IDs, business
              cards, QR profiles and connected identities from one platform
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-button-lg font-semibold text-[var(--primary)] bg-white rounded-full px-6 py-3.5 min-h-[48px] hover:bg-white/90 transition-colors"
              >
                Get Started Free
                <ArrowRight size={16} strokeWidth={2} />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-button-lg font-semibold text-white border-2 border-white rounded-full px-6 py-3.5 min-h-[48px] hover:bg-white/10 transition-colors"
              >
                Book a Demo
                <ArrowRight size={16} strokeWidth={2} />
              </a>
            </div>
            <p className="text-[0.8rem] text-white/70">
              Free to start, No credit card required, Start small. Scale as you grow.
            </p>
          </AnimateOnScroll>

          {/* Right column — device mockup SVG */}
          <AnimateOnScroll
            delay={0.2}
            direction="right"
            className="w-full lg:w-[52%] xl:w-[55%] flex items-center justify-center lg:justify-end"
          >
            <Image
              src="/cta-devices.svg"
              alt="Tablet and phone showing OneCardX digital identity platform"
              width={700}
              height={500}
              className="w-full h-auto max-w-none"
              priority
            />
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
