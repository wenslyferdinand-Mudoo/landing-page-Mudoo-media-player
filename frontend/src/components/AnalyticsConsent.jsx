import React, { useEffect, useState } from "react";
import { useI18n } from "../i18n/LanguageContext";

const CONSENT_KEY = "mudoo_analytics_consent_v1";
const GA_ID = "G-2KMQJBTQBZ";
const POSTHOG_KEY = "phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs";
const POSTHOG_HOST = "https://us.i.posthog.com";

const loadGoogleAnalytics = () => {
  if (window.__mudooGoogleAnalyticsLoaded) return;
  window.__mudooGoogleAnalyticsLoaded = true;
  window["ga-disable-" + GA_ID] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(script);
};

const loadPostHog = () => {
  if (window.posthog && window.posthog.__SV) return;

  (function (documentRef, posthogRef) {
    let methods;
    let index;
    let script;
    let firstScript;

    if (posthogRef.__SV) return;

    window.posthog = posthogRef;
    posthogRef._i = [];
    posthogRef.init = function init(key, options, instanceName) {
      const target = instanceName ? (posthogRef[instanceName] = []) : posthogRef;
      target.people = target.people || [];
      target.toString = function () {
        return instanceName ? "posthog." + instanceName : "posthog";
      };
      target.people.toString = function () {
        return target.toString() + ".people";
      };

      methods = "capture identify alias people.set people.set_once people.unset people.increment people.append people.remove people.group reset register register_once unregister get_distinct_id get_session_id get_session_replay_url opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing on".split(" ");
      for (index = 0; index < methods.length; index += 1) {
        const method = methods[index];
        target[method] = function () {
          target.push([method].concat(Array.prototype.slice.call(arguments)));
        };
      }

      posthogRef._i.push([key, options, instanceName]);
      script = documentRef.createElement("script");
      script.type = "text/javascript";
      script.crossOrigin = "anonymous";
      script.async = true;
      script.src = options.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js";
      firstScript = documentRef.getElementsByTagName("script")[0];
      if (firstScript && firstScript.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      } else {
        documentRef.head.appendChild(script);
      }
    };
    posthogRef.__SV = 1;
  })(document, window.posthog || []);

  window.posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "identified_only",
    session_recording: {
      recordCrossOriginIframes: true,
      capturePerformance: false,
    },
  });
};

const enableAnalytics = () => {
  window["ga-disable-" + GA_ID] = false;
  loadGoogleAnalytics();
  loadPostHog();
  if (window.posthog && typeof window.posthog.opt_in_capturing === "function") {
    window.posthog.opt_in_capturing();
  }
};

const disableAnalytics = () => {
  window["ga-disable-" + GA_ID] = true;
  if (window.posthog && typeof window.posthog.opt_out_capturing === "function") {
    window.posthog.opt_out_capturing();
  }
};

const readConsent = () => {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "rejected" ? value : "pending";
  } catch {
    return "pending";
  }
};

const AnalyticsConsent = () => {
  const { t } = useI18n();
  const [choice, setChoice] = useState(readConsent);

  useEffect(() => {
    if (choice === "accepted") enableAnalytics();
    else disableAnalytics();
  }, [choice]);

  useEffect(() => {
    const openPreferences = () => setChoice("pending");
    window.addEventListener("mudoo:open-consent", openPreferences);
    return () => window.removeEventListener("mudoo:open-consent", openPreferences);
  }, []);

  const saveChoice = (value) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // The choice still applies for this page session if storage is unavailable.
    }
    setChoice(value);
  };

  if (choice !== "pending") return null;

  return (
    <aside
      role="region"
      aria-label={t("consent.title")}
      data-testid="analytics-consent-banner"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-5xl rounded-2xl border border-white/15 bg-[#09090f]/95 p-5 text-white shadow-2xl backdrop-blur-2xl md:inset-x-6 md:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-base font-semibold">{t("consent.title")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {t("consent.description")}{" "}
            <a
              href="/privacy"
              className="font-medium text-teal-300 underline underline-offset-4 hover:text-teal-200"
            >
              {t("consent.privacy")}
            </a>
          </p>
        </div>
        <div className="flex shrink-0 flex-col-reverse gap-2 sm:flex-row">
          <button
            type="button"
            data-testid="analytics-consent-reject"
            onClick={() => saveChoice("rejected")}
            className="rounded-xl border border-white/20 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            {t("consent.reject")}
          </button>
          <button
            type="button"
            data-testid="analytics-consent-accept"
            onClick={() => saveChoice("accepted")}
            className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            {t("consent.accept")}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AnalyticsConsent;
