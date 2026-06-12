import React from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import CoreValue from "../components/CoreValue";
import Features from "../components/Features";
import AIIntelligence from "../components/AIIntelligence";
import AudioExperience from "../components/AudioExperience";
import UserExperience from "../components/UserExperience";
import AppShowcase from "../components/AppShowcase";
import SocialProof from "../components/SocialProof";
import LatestRelease from "../components/LatestRelease";
import DownloadSection from "../components/Download";
import Footer from "../components/Footer";

const Landing = () => {
  return (
    <main className="relative min-h-screen text-white overflow-x-clip" data-testid="landing-page">
      <Navigation />
      <Hero />
      <HowItWorks />
      <CoreValue />
      <Features />
      <AIIntelligence />
      <AudioExperience />
      <UserExperience />
      <AppShowcase />
      <SocialProof />
      <LatestRelease />
      <DownloadSection />
      <Footer />
    </main>
  );
};

export default Landing;
