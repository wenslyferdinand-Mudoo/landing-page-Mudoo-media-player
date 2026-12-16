import React from "react";
import { MotionConfig } from "framer-motion";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider } from "./i18n/LanguageContext";
import Landing from "./pages/Landing";
import AboutPage from "./pages/AboutPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(10,10,14,0.92)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#f8fafc",
              backdropFilter: "blur(20px)",
            },
          }}
        />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
