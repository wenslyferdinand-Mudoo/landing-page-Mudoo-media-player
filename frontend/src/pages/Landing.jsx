import React from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import WhyMudoo from "../components/WhyMudoo";
import AboutMudoo from "../components/AboutMudoo";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import AIIntelligence from "../components/AIIntelligence";
import AudioExperience from "../components/AudioExperience";
import UserExperience from "../components/UserExperience";
import AppShowcase from "../components/AppShowcase";
import TrustSecurity from "../components/TrustSecurity";
import LatestRelease from "../components/LatestRelease";
import SocialProof from "../components/SocialProof";
import DownloadSection from "../components/Download";
import FAQ from "../components/FAQ";
import MeetTheFounder from "../components/MeetTheFounder";
import Footer from "../components/Footer";

const Landing = () => {
  return (
    <main className="relative min-h-screen text-white overflow-x-clip" data-testid="landing-page">
      <Navigation />
      <Hero />
      <WhyMudoo />
      <AboutMudoo />
      <HowItWorks />
      <Features />
      <AIIntelligence />
      <AudioExperience />
      <UserExperience />
      <AppShowcase />
      <TrustSecurity />
      <LatestRelease />
      <SocialProof />
      <DownloadSection />
      <FAQ />
      <MeetTheFounder />
      <Footer />
    </main>
  );
};

export default Landing;
