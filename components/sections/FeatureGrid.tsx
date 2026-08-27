"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const card1Checklist = [
  "Instant verification for every employee",
  "Automatically updates when roles or details change",
  "Works on any device — no app download required",
  "Fully branded with your company's logo and colors",
];

const card2Checklist = [
  "Share your details instantly with a tap or scan",
  "One tap saves your contact straight to their phone",
  "Update your info once — every shared card reflects it",
  "Fully branded with your company's logo and colors",
];

const card3Checklist = [
  "Search by name, employee ID, or role in seconds",
  "Always up to date as roles and details change",
  "One centralized directory for your whole organization",
  "Quickly connect with any team member's digital card",
];

const card4Checklist = [
  "Instantly share your identity with a single scan",
  "Add your card straight to Apple or Google Wallet",
  "Always current — no outdated printed codes",
  "Verify identity in seconds, online or in person",
];

const card5Checklist = [
  "Consistent, on-brand signatures for every employee",
  "Auto-updates when job titles or contact details change",
  "Includes a scannable QR code linking to your digital card",
  "Works with Gmail, Outlook, and any email client",
];

function ChecklistItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--primary)] shrink-0">
        <Check size={14} className="text-white" strokeWidth={2.5} />
      </span>
      <span className="text-body-md font-medium text-[var(--ink)]">{text}</span>
    </li>
  );
}

export default function FeatureGrid() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-16 lg:py-24">
      {/* Header block — centered */}
      <AnimateOnScroll className="text-center mb-14">
        <h2 className="text-display-lg text-[var(--ink)] mb-4 max-w-[650px] mx-auto">
          Everything Your Team Needs to Identify, Share and Connect.
        </h2>
        <p className="text-body-lg text-[var(--body)]">
          Powerful features. Seamless experience. One connected platform.
        </p>
      </AnimateOnScroll>

      {/* Card 1 — Digital Employee ID (text left, SVG right) */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6 mb-24 lg:mb-32 min-[1920px]:max-w-[1400px] min-[1920px]:mx-auto">
        <div className="w-full lg:w-[34%] shrink-0 flex flex-col items-start">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold text-[var(--ink)] mb-3">
            Digital Employee ID
          </h3>
          <p className="text-body-md text-[var(--body)] mb-6 max-w-[360px]">
            Give every employee a professional digital identity they can carry everywhere
          </p>
          <ul className="flex flex-col gap-3.5 mb-8">
            {card1Checklist.map((item) => (
              <ChecklistItem key={item} text={item} />
            ))}
          </ul>
          <a href="#" className="inline-flex items-center justify-center text-button-lg font-semibold text-white bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors">
            Create your first Digital Card
          </a>
        </div>
        <div className="w-full lg:w-[66%] flex items-center justify-center lg:justify-end">
          <Image
            src="/feature-employee-id-new.svg"
            alt="Digital Employee ID card showing Robert Fox, Founder & CEO at Snaarp with QR code and verification badge"
            width={800}
            height={520}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Card 2 — Digital Business Card (SVG left, text right — mirrored) */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-6 mb-24 lg:mb-32 min-[1920px]:max-w-[1400px] min-[1920px]:mx-auto">
        <div className="w-full lg:w-[66%] flex items-center justify-center lg:justify-start">
          <Image
            src="/feature-business-card-new.svg"
            alt="Digital Business Card showing Robert Fox's contact details panel and phone My Card view with Save Contact button"
            width={800}
            height={520}
            className="w-full h-auto"
          />
        </div>
        <div className="w-full lg:w-[34%] shrink-0 flex flex-col items-start">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold text-[var(--ink)] mb-3">
            Digital Business Card
          </h3>
          <p className="text-body-md text-[var(--body)] mb-6 max-w-[360px]">
            Give every employee a professional digital identity they can carry everywhere
          </p>
          <ul className="flex flex-col gap-3.5 mb-8">
            {card2Checklist.map((item) => (
              <ChecklistItem key={item} text={item} />
            ))}
          </ul>
          <a href="#" className="inline-flex items-center justify-center text-button-lg font-semibold text-white bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors">
            Create your first Business Card
          </a>
        </div>
      </div>

      {/* Card 3 — Employee Directory (text left, SVG right) */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6 mb-24 lg:mb-32 min-[1920px]:max-w-[1400px] min-[1920px]:mx-auto">
        <div className="w-full lg:w-[34%] shrink-0 flex flex-col items-start">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold text-[var(--ink)] mb-3">
            Employee Directory
          </h3>
          <p className="text-body-md text-[var(--body)] mb-6 max-w-[360px]">
            Find the right people quickly with a centralized, searchable directory
          </p>
          <ul className="flex flex-col gap-3.5 mb-8">
            {card3Checklist.map((item) => (
              <ChecklistItem key={item} text={item} />
            ))}
          </ul>
          <a href="#" className="inline-flex items-center justify-center text-button-lg font-semibold text-white bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors">
            Explore the Directory
          </a>
        </div>
        <div className="w-full lg:w-[66%] flex items-center justify-center lg:justify-end">
          <Image
            src="/feature-directory-new.svg"
            alt="Employee Directory with search bar and list showing Jenny Wilson, Jacob Jones, and Ronald Richards"
            width={800}
            height={520}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Card 4 — QR Identity (SVG left, text right — mirrored) */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-6 mb-24 lg:mb-32 min-[1920px]:max-w-[1400px] min-[1920px]:mx-auto">
        <div className="w-full lg:w-[60%] flex items-center justify-center lg:justify-start">
          <Image
            src="/feature-qr-identity-new.svg"
            alt="QR Identity showing Add to Wallet panel and QR profile with Robert Fox photo and Done button"
            width={700}
            height={450}
            className="w-full h-auto"
          />
        </div>
        <div className="w-full lg:w-[40%] shrink-0 flex flex-col items-start">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold text-[var(--ink)] mb-3">
            QR Identity
          </h3>
          <p className="text-body-md text-[var(--body)] mb-6 max-w-[360px]">
            One scan opens a professional, up-to-date profile instantly, Add payment to Apple or Google Wallet
          </p>
          <ul className="flex flex-col gap-3.5 mb-8">
            {card4Checklist.map((item) => (
              <ChecklistItem key={item} text={item} />
            ))}
          </ul>
          <a href="#" className="inline-flex items-center justify-center text-button-lg font-semibold text-white bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors">
            Create your first Digital Card
          </a>
        </div>
      </div>

      {/* Card 5 — Email Signature (text left, SVG right) */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6 min-[1920px]:max-w-[1400px] min-[1920px]:mx-auto">
        <div className="w-full lg:w-[34%] shrink-0 flex flex-col items-start">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-bold text-[var(--ink)] mb-3">
            Email Signature
          </h3>
          <p className="text-body-md text-[var(--body)] mb-6 max-w-[360px]">
            Company-branded email signatures that keep your brand consistent.
          </p>
          <ul className="flex flex-col gap-3.5 mb-8">
            {card5Checklist.map((item) => (
              <ChecklistItem key={item} text={item} />
            ))}
          </ul>
          <a href="#" className="inline-flex items-center justify-center text-button-lg font-semibold text-white bg-[var(--primary)] rounded-full px-7 py-3.5 min-h-[48px] hover:bg-[var(--primary-hover)] transition-colors">
            Create your first Digital Card
          </a>
        </div>
        <div className="w-full lg:w-[66%] flex items-center justify-center lg:justify-end">
          <Image
            src="/feature-email-sig-new.svg"
            alt="Email Signature showing New Message compose window with Sarah Johnson signature block and QR code"
            width={800}
            height={520}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
