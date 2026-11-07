import React from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import LogoCloudSection from "@/components/landing/LogoCloudSection";
import ProblemSection from "@/components/landing/ProblemSection";
import AgentFlowSection from "@/components/landing/AgentFlowSection";
import ServicesSection from "@/components/landing/ServicesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import RoiCalculatorSection from "@/components/landing/RoiCalculatorSection";
import ProductsSection from "@/components/landing/ProductsSection";
import PlansSection from "@/components/landing/PlansSection";
import TrustSection from "@/components/landing/TrustSection";
import TeamSection from "@/components/landing/TeamSection";
import TechDeepDive from "@/components/landing/TechDeepDive";
import ProductTiersSection from "@/components/landing/ProductTiersSection";
import ArchAISection from "@/components/landing/ArchAISection";
import AITechSection from "@/components/landing/AITechSection";
import OuroborosSection from "@/components/landing/OuroborosSection";
import TechStackSection from "@/components/landing/TechStackSection";
import BlogSection from "@/components/landing/BlogSection";
import LeadMagnetSection from "@/components/landing/LeadMagnetSection";
import FAQSection from "@/components/landing/FAQSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import MobileStickyCta from "@/components/landing/MobileStickyCta";
import { ScrollProgress } from "@/components/landing/motion";
import { SITE } from "@/config/site";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#050a18] min-h-screen overflow-x-hidden">
        <ScrollProgress />
        <Navbar />
        <HeroSection />
        <LogoCloudSection />
        <ProblemSection />
        <AgentFlowSection />
        <ProductsSection />
        <div id="servicios">
          <ServicesSection />
        </div>
        <HowItWorksSection />
        <TestimonialsSection />
        <RoiCalculatorSection />
        <PlansSection />
        <div id="seguridad">
          <TrustSection />
        </div>
        <TeamSection />
        <TechDeepDive>
          <ProductTiersSection />
          <ArchAISection />
          <AITechSection />
          <div id="protocolo">
            <OuroborosSection />
          </div>
          <div id="stack">
            <TechStackSection />
          </div>
        </TechDeepDive>
        <LeadMagnetSection />
        {SITE.showBlog && <BlogSection />}
        <FAQSection />
        <CTASection />
        <Footer />
        <MobileStickyCta />
      </div>
    </MotionConfig>
  );
}
