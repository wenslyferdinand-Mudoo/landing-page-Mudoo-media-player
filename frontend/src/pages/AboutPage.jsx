import React from "react";
import LegalShell from "./LegalShell";
import { useI18n } from "../i18n/LanguageContext";

const AboutPage = () => {
  const { t } = useI18n();
  return (
    <LegalShell titleKey="about.heading">
      <p className="text-lg text-slate-200">{t("about.sub")}</p>
      <h2 className="text-xl font-semibold text-white mt-8">{t("about.p1_title")}</h2>
      <p>{t("about.p1_sub")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("about.p2_title")}</h2>
      <p>{t("about.p2_sub")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("about.p3_title")}</h2>
      <p>{t("about.p3_sub")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("about.p4_title")}</h2>
      <p>{t("about.p4_sub")}</p>
      <blockquote className="mt-10 pl-5 border-l-2 border-purple-400/50 italic text-slate-200">
        {t("about.statement")}
      </blockquote>
    </LegalShell>
  );
};

export default AboutPage;
