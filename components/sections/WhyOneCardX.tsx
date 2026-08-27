"use client";

import Image from "next/image";
import { Building2, Users, ShieldCheck } from "lucide-react";
import { AnimateOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/AnimateOnScroll";

const stats = [
  { icon: Building2, figure: "10K+", label: "Organizations" },
  { icon: Users, figure: "1M+", label: "Identities Created" },
  { icon: ShieldCheck, figure: "99.9%", label: "Up-time & Reliability" },
];

export default function WhyOneCardX() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
        {/* Left column — text + stats */}
        <div className="w-full lg:w-[38%] xl:w-[36%] shrink-0 flex flex-col items-start">
          <AnimateOnScroll>
            <p className="text-caption font-semibold text-[var(--primary)] mb-4">
              WHY ONECARDX
            </p>
            <h2 className="text-display-lg text-[var(--ink)] mb-6">
              Your digital identity platform built for modern organizations
            </h2>
            <p className="text-body-lg text-[var(--body)] mb-10 max-w-[420px]">
              Create, manage and share employee identities across your entire
              organization. Update once, reflect everywhere.
            </p>
          </AnimateOnScroll>

          <StaggerGroup className="flex flex-col gap-6 mb-8">
            {stats.map(({ icon: Icon, figure, label }) => (
              <StaggerItem key={label} className="flex items-center gap-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--chip-bg)] shrink-0">
                  <Icon size={18} className="text-[var(--primary)]" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[clamp(1.5rem,1.2rem+1.5vw,2.25rem)] font-bold text-[var(--primary)] leading-tight">
                    {figure}
                  </p>
                  <p className="text-body-md text-[var(--ink)]">{label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <AnimateOnScroll delay={0.4}>
            <a
              href="#"
              className="text-[0.85rem] font-semibold text-[var(--primary)] inline-flex items-center gap-1.5 hover:underline"
            >
              Explore All Features <span>→</span>
            </a>
          </AnimateOnScroll>
        </div>

        {/* Right column — dashboard SVG */}
        <AnimateOnScroll
          delay={0.2}
          direction="right"
          className="w-full lg:w-[62%] xl:w-[64%] flex items-start justify-end"
        >
          <Image
            src="/dashboard-analytics.svg"
            alt="OneCardX Analytics Dashboard showing views over time, device breakdown, shares by channel, and engagement heatmap"
            width={900}
            height={600}
            className="w-full h-auto max-w-none"
            priority
          />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
