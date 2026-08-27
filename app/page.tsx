import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import TheProblem from "@/components/sections/TheProblem";
import TheSolution from "@/components/sections/TheSolution";
import FeatureGrid from "@/components/sections/FeatureGrid";
import WhyOneCardX from "@/components/sections/WhyOneCardX";
import TeamBenefits from "@/components/sections/TeamBenefits";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import WalletIntegration from "@/components/sections/WalletIntegration";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <TheProblem />
        <TheSolution />
        <FeatureGrid />
        <WhyOneCardX />
        <TeamBenefits />
        <JourneyTimeline />
        <WalletIntegration />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
