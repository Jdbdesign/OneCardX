"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const logos = [
  { name: "A.O. Smith Corporation", src: "/logos/doordash.svg" },
  { name: "AbbVie Inc.", src: "/logos/lyft.svg" },
  { name: "AFLAC Incorporated", src: "/logos/compass.svg" },
  { name: "Align Technology", src: "/logos/loreal.svg" },
  { name: "Alliant Energy", src: "/logos/zendesk.svg" },
  { name: "Amgen Inc.", src: "/logos/dropbox.svg" },
  { name: "Campbell Soup Company", src: "/logos/gong.svg" },
];

export default function TrustedBy() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-12 lg:py-16">
      <AnimateOnScroll>
        <p className="text-body-md font-medium text-[var(--mute)] text-center mb-10">
          Trusted by more than{" "}
          <span className="text-[var(--ink)] font-bold">100,000</span>{" "}
          of the world&apos;s leading organizations
        </p>
      </AnimateOnScroll>

      <AnimateOnScroll delay={0.15}>
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-8 lg:gap-10">
          {logos.map(({ name, src }) => (
            <div key={name} className="flex items-center justify-center h-7 shrink-0">
              <Image
                src={src}
                alt={name}
                width={120}
                height={28}
                className="h-6 lg:h-7 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
}
