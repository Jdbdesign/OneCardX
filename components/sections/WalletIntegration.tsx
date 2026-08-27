"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export default function WalletIntegration() {
  return (
    <section className="w-full bg-[#F9F8FC] overflow-hidden">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-0">
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-12">
          {/* Left column — text + wallet buttons, vertically centered */}
          <AnimateOnScroll
            direction="left"
            className="w-full lg:w-[35%] xl:w-[32%] shrink-0 flex flex-col items-center lg:items-start text-center lg:text-left justify-center lg:py-20"
          >
            <h2 className="text-display-lg text-[var(--ink)] mb-6">
              Your Identity.
              <br />
              Everywhere
            </h2>
            <p className="text-body-lg text-[var(--body)] mb-8 max-w-[380px]">
              Add your OneCardX identity to Apple Wallet and Google Wallet for
              quick access anytime, anywhere. Updated in real-time.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 bg-[#1C1C1C] text-white rounded-full px-5 py-3 min-h-[44px] hover:bg-[#333] transition-colors"
              >
                <Image src="/icon-apple-wallet.svg" alt="" width={24} height={24} className="w-6 h-6" />
                <span className="text-button-lg font-semibold whitespace-nowrap">Add to Apple Wallet</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2.5 bg-[#1C1C1C] text-white rounded-full px-5 py-3 min-h-[44px] hover:bg-[#333] transition-colors"
              >
                <Image src="/icon-google-wallet.svg" alt="" width={24} height={24} className="w-6 h-6" />
                <span className="text-button-lg font-semibold whitespace-nowrap">Add to Google Wallet</span>
              </a>
            </div>
          </AnimateOnScroll>

          {/* Right column — devices mockup SVG, bottom-aligned */}
          <AnimateOnScroll
            delay={0.2}
            direction="right"
            className="w-full lg:w-[65%] xl:w-[68%] flex items-end justify-center lg:justify-end pt-16 lg:pt-20"
          >
            <Image
              src="/devices-mockup.svg"
              alt="Phone with Apple Wallet card, physical business card, and smartwatch showing OneCardX identity"
              width={900}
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
