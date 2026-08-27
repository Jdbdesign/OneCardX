"use client";

import { UserPlus, IdCard, TrendingUp, Share2, ArrowLeftRight, UserX } from "lucide-react";
import { AnimateOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/AnimateOnScroll";

const steps = [
  {
    icon: UserPlus,
    label: "JOIN",
    description: "Create identity when employees join your team",
    ringColor: "border-[#E9D5FF]",
    bgColor: "bg-[#FAF5FF]",
    iconColor: "text-[#7C3AED]",
  },
  {
    icon: IdCard,
    label: "CONNECT",
    description: "Give digital ID + business card + QR profile",
    ringColor: "border-[#CCFBF1]",
    bgColor: "bg-[#F0FDFA]",
    iconColor: "text-[#14B8A6]",
  },
  {
    icon: TrendingUp,
    label: "GROW",
    description: "Update title, department, location and responsibilities.",
    ringColor: "border-[#FEF3C7]",
    bgColor: "bg-[#FFFBEB]",
    iconColor: "text-[#F59E0B]",
  },
  {
    icon: Share2,
    label: "SHARE",
    description: "Connect with customers, partners and colleagues",
    ringColor: "border-[#E9D5FF]",
    bgColor: "bg-[#FAF5FF]",
    iconColor: "text-[#7C3AED]",
  },
  {
    icon: ArrowLeftRight,
    label: "TRANSITION",
    description: "Move teams or departments without rebuilding identity",
    ringColor: "border-[#CCFBF1]",
    bgColor: "bg-[#F0FDFA]",
    iconColor: "text-[#14B8A6]",
  },
  {
    icon: UserX,
    label: "LEAVE",
    description: "Deactivate identity and protect company relationships",
    ringColor: "border-[#FFE4D6]",
    bgColor: "bg-[#FFF7ED]",
    iconColor: "text-[#F97316]",
  },
];

export default function JourneyTimeline() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      <AnimateOnScroll className="text-center mb-14">
        <h2 className="text-display-lg text-[var(--ink)] max-w-[650px] mx-auto">
          From Day One to Last Day, Your Identity Stays Connected.
        </h2>
      </AnimateOnScroll>

      {/* Desktop: horizontal timeline */}
      <StaggerGroup className="hidden lg:flex items-start justify-between relative">
        {steps.map(({ icon: Icon, label, description, ringColor, bgColor, iconColor }, idx) => (
          <StaggerItem key={label} className="flex flex-col items-center text-center relative flex-1">
            <div className={`w-16 h-16 rounded-full ${bgColor} border-2 ${ringColor} flex items-center justify-center mb-4`}>
              <Icon size={24} className={iconColor} strokeWidth={1.75} />
            </div>
            {idx < steps.length - 1 && (
              <div className="absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] flex items-center">
                <div className="flex-1 border-t-2 border-dashed border-[var(--mute)]" />
                <svg width="8" height="10" viewBox="0 0 8 10" className="text-[var(--mute)] shrink-0 -ml-px">
                  <path d="M1 1L6 5L1 9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
            <p className="text-[0.95rem] font-bold text-[var(--ink)] uppercase tracking-wide mb-2">
              {label}
            </p>
            <p className="text-[0.78rem] text-[var(--body)] leading-relaxed max-w-[150px]">
              {description}
            </p>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Mobile/Tablet: vertical timeline */}
      <StaggerGroup className="lg:hidden flex flex-col gap-8">
        {steps.map(({ icon: Icon, label, description, ringColor, bgColor, iconColor }, idx) => (
          <StaggerItem key={label} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-14 h-14 rounded-full ${bgColor} border-2 ${ringColor} flex items-center justify-center shrink-0`}>
                <Icon size={22} className={iconColor} strokeWidth={1.75} />
              </div>
              {idx < steps.length - 1 && (
                <div className="w-0.5 flex-1 min-h-[24px] border-l-2 border-dashed border-[var(--mute)] mt-2" />
              )}
            </div>
            <div className="pt-3">
              <p className="text-[0.95rem] font-bold text-[var(--ink)] uppercase tracking-wide mb-1">
                {label}
              </p>
              <p className="text-[0.82rem] text-[var(--body)] leading-relaxed">
                {description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
