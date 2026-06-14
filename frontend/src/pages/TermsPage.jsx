import React from "react";
import LegalShell from "./LegalShell";
import { useI18n } from "../i18n/LanguageContext";

const TermsPage = () => {
  const { t } = useI18n();
  return (
    <LegalShell titleKey="legal.terms_heading">
      <p className="text-lg text-slate-200">{t("legal.terms_intro")}</p>
      <h2 className="text-xl font-semibold text-white mt-8">{t("legal.terms_s1_title")}</h2>
      <p>{t("legal.terms_s1_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.terms_s2_title")}</h2>
      <p>{t("legal.terms_s2_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.terms_s3_title")}</h2>
      <p>{t("legal.terms_s3_body")}</p>
      <h2 className="text-xl font-semibold text-white mt-6">{t("legal.terms_s4_title")}</h2>
      <p>{t("legal.terms_s4_body")}</p>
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

export default TermsPage;
