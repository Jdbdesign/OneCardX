"use client";

import { Users, Monitor, Megaphone, Handshake, Crown } from "lucide-react";
import { AnimateOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/AnimateOnScroll";

const teams = [
  {
    icon: Users,
    title: "HR",
    subtitle: "Simplify Employee Identity",
    description: "Create identities when people join, update them when roles change and deactivate them when they leave",
    chipBg: "bg-[#F3E8FF]",
    iconColor: "text-[#7C3AED]",
  },
  {
    icon: Monitor,
    title: "IT",
    subtitle: "Centralize Identity Management",
    description: "Bring employee identity into a more connected, secure and manageable system",
    chipBg: "bg-[#EDE9FE]",
    iconColor: "text-[#7C3AED]",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    subtitle: "Keep Your Brand Consistent",
    description: "Control digital profiles, email signatures and employee-facing identity experiences.",
    chipBg: "bg-[#FFF7ED]",
    iconColor: "text-[#F59E0B]",
  },
  {
    icon: Handshake,
    title: "Sales",
    subtitle: "Make Every Introduction Count",
    description: "Share digital business cards, capture contacts and build stronger relationships",
    chipBg: "bg-[#ECFDF5]",
    iconColor: "text-[#16A34A]",
  },
  {
    icon: Crown,
    title: "Leadership",
    subtitle: "Build a More Connected Organisation",
    description: "Give employees a consistent professional identity while maintaining company control.",
    chipBg: "bg-[#F3E8FF]",
    iconColor: "text-[#7C3AED]",
  },
];

export default function TeamBenefits() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-display-lg text-[var(--ink)] max-w-[600px] mx-auto">
          One Platform. Every Team Benefits.
        </h2>
      </AnimateOnScroll>

      <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {teams.map(({ icon: Icon, title, subtitle, description, chipBg, iconColor }) => (
          <StaggerItem
            key={title}
            className="bg-[var(--canvas)] border border-[var(--hairline)] rounded-2xl p-5 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className={`flex items-center justify-center w-9 h-9 rounded-lg ${chipBg} shrink-0`}>
                <Icon size={18} className={iconColor} strokeWidth={1.75} />
              </span>
              <p className="text-[0.95rem] font-bold text-[var(--ink)]">{title}</p>
            </div>
            <p className="text-[0.8rem] font-medium text-[var(--ink)] mb-2">{subtitle}</p>
            <p className="text-[0.8rem] text-[var(--body)] leading-relaxed">{description}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
