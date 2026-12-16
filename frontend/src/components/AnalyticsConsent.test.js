import React, { act } from "react";
import { createRoot } from "react-dom/client";
import AnalyticsConsent from "./AnalyticsConsent";

jest.mock("../i18n/LanguageContext", () => ({
  useI18n: () => ({ t: (key) => key }),
}));

const CONSENT_KEY = "mudoo_analytics_consent_v1";
const GA_DISABLE_KEY = "ga-disable-G-2KMQJBTQBZ";

describe("AnalyticsConsent", () => {
  let container;
  let root;

  const click = async (element) => {
    await act(async () => {
      element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  };

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    localStorage.clear();
    delete window.__mudooGoogleAnalyticsLoaded;
    delete window.posthog;
    delete window.dataLayer;
    delete window.gtag;
    delete window[GA_DISABLE_KEY];

    document
      .querySelectorAll(
        'script[src*="googletagmanager.com"], script[src*="posthog.com"]'
      )
      .forEach((script) => script.remove());

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
  });

  it("does not load analytics before an explicit choice", async () => {
    await act(async () => {
      root.render(<AnalyticsConsent />);
    });

    expect(
      container.querySelector('[data-testid="analytics-consent-banner"]')
    ).not.toBeNull();
    expect(
      document.querySelector('script[src*="googletagmanager.com"]')
    ).toBeNull();
    expect(
      document.querySelector('script[src*="posthog.com"]')
    ).toBeNull();
    expect(window.posthog).toBeUndefined();
    expect(window[GA_DISABLE_KEY]).toBe(true);
  });

  it("persists rejection and keeps analytics disabled", async () => {
    await act(async () => {
      root.render(<AnalyticsConsent />);
    });

    await click(
      container.querySelector('[data-testid="analytics-consent-reject"]')
    );

    expect(localStorage.getItem(CONSENT_KEY)).toBe("rejected");
    expect(window[GA_DISABLE_KEY]).toBe(true);
    expect(
      document.querySelector('script[src*="googletagmanager.com"]')
    ).toBeNull();
    expect(document.querySelector('script[src*="posthog.com"]')).toBeNull();
    expect(
      container.querySelector('[data-testid="analytics-consent-banner"]')
    ).toBeNull();
  });

  it("loads analytics only after acceptance and persists the choice", async () => {
    await act(async () => {
      root.render(<AnalyticsConsent />);
    });

    await click(
      container.querySelector('[data-testid="analytics-consent-accept"]')
    );

    expect(localStorage.getItem(CONSENT_KEY)).toBe("accepted");
    expect(window[GA_DISABLE_KEY]).toBe(false);
    expect(
      document.querySelector('script[src*="googletagmanager.com"]')
    ).not.toBeNull();
    expect(
      document.querySelector('script[src*="posthog.com"]')
    ).not.toBeNull();
    expect(
      window.posthog.some((entry) => entry[0] === "opt_in_capturing")
    ).toBe(true);
  });

  it("allows a visitor to reopen preferences and withdraw consent", async () => {
    localStorage.setItem(CONSENT_KEY, "accepted");

    await act(async () => {
      root.render(<AnalyticsConsent />);
    });

    expect(window[GA_DISABLE_KEY]).toBe(false);

    await act(async () => {
      window.dispatchEvent(new Event("mudoo:open-consent"));
    });

    await click(
      container.querySelector('[data-testid="analytics-consent-reject"]')
    );

    expect(localStorage.getItem(CONSENT_KEY)).toBe("rejected");
    expect(window[GA_DISABLE_KEY]).toBe(true);
    expect(
      window.posthog.some((entry) => entry[0] === "opt_out_capturing")
    ).toBe(true);
  });
});
