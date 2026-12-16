import React from "react";
import LegalShell from "./LegalShell";
import { useI18n } from "../i18n/LanguageContext";

const PrivacyPage = () => {
  const { t } = useI18n();
  return (
    <LegalShell titleKey="legal.privacy_heading">
      <p className="text-lg text-slate-200">{t("legal.privacy_intro")}</p>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("mudoo:open-consent"))}
        data-testid="manage-analytics-consent"
        className="mt-5 inline-flex items-center rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-teal-300 transition-colors hover:border-teal-300/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
      >
        {t("consent.manage")}
      </button>
      <h2 className="text-xl font-semibold text-white mt-8">{t("legal.privacy_s1_title")}</h2>
      <p>{t("legal.privacy_s1_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.privacy_s2_title")}</h2>
      <p>{t("legal.privacy_s2_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.privacy_s3_title")}</h2>
      <p>{t("legal.privacy_s3_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.privacy_s4_title")}</h2>
      <p>{t("legal.privacy_s4_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.contact_title")}</h2>
      <p>
        {t("legal.contact_body")}{" "}
        <a
          href="mailto:mudooplayer.feedback@gmail.com"
          className="text-teal-300 hover:text-teal-200 underline underline-offset-2"
        >
          mudooplayer.feedback@gmail.com
        </a>
      </p>
    </LegalShell>
  );
};

export default PrivacyPage;
