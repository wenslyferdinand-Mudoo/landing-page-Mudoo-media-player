import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";

const LegalShell = ({ titleKey, children }) => {
  const { t } = useI18n();
  return (
    <main className="relative min-h-screen text-white overflow-hidden" data-testid="legal-page">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-purple-600/10 blur-[140px]" />
      </div>
      <div className="relative max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <Link
          to="/"
          data-testid="legal-back-home"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("legal.back_home")}
        </Link>
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tighter mb-6">
          {t(titleKey)}
        </h1>
        <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-5 text-[15px] md:text-base">
          {children}
        </div>
        <p className="mt-12 text-xs text-slate-500">
          {t("legal.last_updated")}: 2026-02
        </p>
      </div>
    </main>
  );
};

export default LegalShell;
