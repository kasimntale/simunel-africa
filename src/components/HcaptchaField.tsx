import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window { hcaptcha?: { reset: () => void } }
}

export function HcaptchaField() {
  useEffect(() => {
    if (!SITE_CONFIG.hCaptchaEnabled) return;
    const script = document.createElement('script');
    script.src = 'https://web3forms.com/client/script.js';
    script.async = true;
    script.defer = true;
    script.dataset.simunelCaptcha = 'true';
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  if (!SITE_CONFIG.hCaptchaEnabled) return null;

  return (
    <div className="sm:col-span-2">
      <div
        className="h-captcha"
        data-captcha="true"
        data-sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
        aria-label="Spam protection challenge"
      />
    </div>
  );
}

export const captchaTokenFromForm = (form: HTMLFormElement) =>
  form.querySelector<HTMLTextAreaElement>('textarea[name="h-captcha-response"]')?.value || '';

export const resetCaptcha = () => window.hcaptcha?.reset();

