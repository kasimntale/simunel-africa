import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent =
  | 'quotation_submit_success'
  | 'commercial_trade_submit_success'
  | 'contact_submit_success'
  | 'whatsapp_click'
  | 'telephone_click'
  | 'email_click';

const CONSENT_KEY = 'simunel_analytics_consent';

export const getAnalyticsConsent = () => {
  try {
    return window.localStorage.getItem(CONSENT_KEY) as 'granted' | 'denied' | null;
  } catch {
    return null;
  }
};

export const setAnalyticsConsent = (choice: 'granted' | 'denied') => {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Analytics remains disabled if the browser blocks storage.
  }
  if (choice === 'granted') initializeAnalytics();
};

export const initializeAnalytics = () => {
  const id = SITE_CONFIG.googleAnalyticsId;
  if (!id || getAnalyticsConsent() !== 'granted' || document.getElementById('simunel-ga')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.id = 'simunel-ga';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
};

export const trackEvent = (event: ConversionEvent) => {
  if (getAnalyticsConsent() === 'granted') {
    window.gtag?.('event', event, { event_category: 'engagement' });
  }
};

