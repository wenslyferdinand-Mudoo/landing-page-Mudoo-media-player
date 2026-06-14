import React from "react";
import LegalShell from "./LegalShell";
import { useI18n } from "../i18n/LanguageContext";

const PrivacyPage = () => {
  const { t } = useI18n();
  return (
    <LegalShell titleKey="legal.privacy_heading">
      <p className="text-lg text-slate-200">{t("legal.privacy_intro")}</p>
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
