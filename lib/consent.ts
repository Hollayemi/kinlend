/**
 * Cookie / analytics consent (NDPA). Essential cookies need no consent; analytics
 * does. The choice itself is stored in a first-party cookie, which the Privacy
 * Policy lists as an essential cookie.
 */
export type Consent = { analytics: boolean };

const COOKIE = "kinlend_consent";
const MAX_AGE = 60 * 60 * 24 * 180; // 6 months, then we ask again

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  if (!m) return null;
  try {
    const v = JSON.parse(decodeURIComponent(m[1]));
    return typeof v?.analytics === "boolean" ? { analytics: v.analytics } : null;
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify({ analytics }))}; max-age=${MAX_AGE}; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  window.dispatchEvent(new CustomEvent("kinlend:consent", { detail: { analytics } }));
}

export const hasAnalyticsConsent = () => readConsent()?.analytics === true;

/** Footer "Cookie settings" link calls this to reopen the banner. */
export const openCookieSettings = () => window.dispatchEvent(new Event("kinlend:open-cookie-settings"));
