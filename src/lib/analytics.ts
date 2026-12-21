const CONSENT_KEY = "hariom-cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const getCookieConsent = (): "accepted" | "declined" | null => {
  if (typeof window === "undefined") return null;
  const val = window.localStorage.getItem(CONSENT_KEY);
  return val === "accepted" || val === "declined" ? val : null;
};

export const setCookieConsent = (status: "accepted" | "declined") => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_KEY, status);
  if (status === "accepted") {
    initAnalytics();
  }
};

export const initAnalytics = () => {
  if (typeof window === "undefined") return;
  if (getCookieConsent() !== "accepted") return;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  if (!gaId || document.getElementById("ga-gtag-script")) return;

  const script = document.createElement("script");
  script.id = "ga-gtag-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId);
};

export const trackPageView = (path: string) => {
  if (typeof window === "undefined" || getCookieConsent() !== "accepted") return;
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  if (window.gtag && gaId) {
    window.gtag("config", gaId, { page_path: path });
  }
};

export const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window === "undefined" || getCookieConsent() !== "accepted") return;
  if (window.gtag) {
    window.gtag("event", eventName, params);
  }
};
