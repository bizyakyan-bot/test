// Cookie consent (GDPR). Optional tools load only after the visitor allows them.
// To add Google Analytics later, set VITE_GA4_ID at build time: the banner then asks for
// consent automatically and GA4 loads in Consent Mode v2 only after "Accept".

export type Consent = { analytics: boolean };

const KEY = 'socavalley_cookie_consent';
export const OPEN_EVENT = 'open-cookie-settings';

export const GA4_ID: string = import.meta.env.VITE_GA4_ID || '';
/** True when the site uses anything that needs consent. */
export const hasOptionalTools = Boolean(GA4_ID);

export function readConsent(): Consent | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    return raw ? { analytics: Boolean(raw.analytics) } : null;
  } catch {
    return null;
  }
}

let gaLoaded = false;

function loadGA() {
  if (!GA4_ID || gaLoaded) return;
  gaLoaded = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag expects the arguments object
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  w.gtag('js', new Date());
  w.gtag('config', GA4_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.append(s);
}

export function applyConsent(c: Consent | null) {
  if (c?.analytics) loadGA();
}

export function saveConsent(c: Consent) {
  const prev = readConsent();
  try {
    localStorage.setItem(KEY, JSON.stringify({ necessary: true, ...c, timestamp: new Date().toISOString() }));
  } catch {
    /* storage blocked */
  }
  // Withdrawing consent after analytics loaded: reload so its script is gone.
  if (prev?.analytics && !c.analytics && gaLoaded) window.location.reload();
  else applyConsent(c);
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
