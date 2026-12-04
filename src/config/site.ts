const normalizeBaseUrl = (value: string | undefined): string => {
  if (!value) return '';
  try {
    const url = new URL(value);
    const allowedProtocol = url.protocol === 'https:' || url.hostname === 'localhost';
    return allowedProtocol && url.pathname === '/' && !url.search && !url.hash ? url.origin : '';
  } catch {
    return '';
  }
};

const normalizeHttpsUrl = (value: string | undefined): string => {
  if (!value) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.hostname === 'localhost' ? url.toString() : '';
  } catch {
    return '';
  }
};

export const SITE_CONFIG = {
  baseUrl: normalizeBaseUrl(import.meta.env.VITE_SITE_URL),
  indexingEnabled: import.meta.env.PROD && import.meta.env.VITE_ALLOW_INDEXING === 'true',
  web3FormsAccessKey: (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim(),
  hCaptchaEnabled: import.meta.env.VITE_WEB3FORMS_HCAPTCHA_ENABLED === 'true',
  googleSiteVerification: (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim(),
  googleAnalyticsId: /^G-[A-Z0-9]+$/.test((import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim())
    ? (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim()
    : '',
  socialImageUrl: normalizeHttpsUrl(import.meta.env.VITE_OG_IMAGE_URL),
} as const;

export const absoluteUrl = (path = '/') => {
  if (!SITE_CONFIG.baseUrl) return '';
  return `${SITE_CONFIG.baseUrl}${path === '/' ? '' : path}`;
};

