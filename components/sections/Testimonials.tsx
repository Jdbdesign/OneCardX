"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { AnimateOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/AnimateOnScroll";

const testimonials = [
  {
    quote:
      "OneCardX transformed how we manage employee identities. It's secure, easy to use and our team loves it",
    name: "Jane C.,",
    title: "IT Director, HealthTech Ltd.",
    avatar: "/avatar-jane.svg",
  },
  {
    quote:
      "The real-time verification feature gives us confidence in every interaction—whether online or offline",
    name: "Esther H.,",
    title: "Head of People, TechNova",
    avatar: "/avatar-esther.svg",
  },
  {
    quote:
      "Our brand looks more professional across every touch point. OneCardX is now part of our daily workflow",
    name: "Grace I.,",
    title: "Marketing Director, Growthy",
    avatar: "/avatar-grace.svg",
  },
];

function StarRow() {
  return (
    <div className="flex items-center gap-0.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} className="text-[var(--primary)] fill-[var(--primary)]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      <AnimateOnScroll className="text-center mb-12">
        <h2 className="text-display-lg text-[var(--ink)]">
          Loved By Modern Teams
        </h2>
      </AnimateOnScroll>

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map(({ quote, name, title, avatar }) => (
          <StaggerItem key={name} className="bg-[#F7F7F7] rounded-2xl p-6 flex flex-col">
            <StarRow />
            <p className="text-body-md text-[var(--body)] mb-6 flex-1">{quote}</p>
            <div className="flex items-center gap-3">
              <Image src={avatar} alt={name} width={40} height={40} className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-body-md font-bold text-[var(--ink)]">{name}</p>
                <p className="text-[0.75rem] text-[var(--mute)]">{title}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
