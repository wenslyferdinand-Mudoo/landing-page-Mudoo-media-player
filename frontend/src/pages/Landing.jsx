import React from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import CoreValue from "../components/CoreValue";
import Features from "../components/Features";
import AIIntelligence from "../components/AIIntelligence";
import AudioExperience from "../components/AudioExperience";
import UserExperience from "../components/UserExperience";
import SocialProof from "../components/SocialProof";
import DownloadSection from "../components/Download";
import Footer from "../components/Footer";

const Landing = () => {
  return (
    <main className="relative min-h-screen text-white overflow-x-clip" data-testid="landing-page">
      <Navigation />
      <Hero />
      <CoreValue />
      <Features />
      <AIIntelligence />
      <AudioExperience />
      <UserExperience />
      <SocialProof />
      <DownloadSection />
      <Footer />
    </main>
  );
};

export default Landing;
