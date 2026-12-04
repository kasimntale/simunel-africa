import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { getAnalyticsConsent, initializeAnalytics, setAnalyticsConsent } from '../services/analytics';

export function AnalyticsConsent() {
  const [choice, setChoice] = useState<'granted' | 'denied' | null>(null);

  useEffect(() => setChoice(getAnalyticsConsent()), []);

  useEffect(() => {
    if (choice === 'granted') initializeAnalytics();
  }, [choice]);

  if (!SITE_CONFIG.googleAnalyticsId || choice) return null;

  const choose = (next: 'granted' | 'denied') => {
    setAnalyticsConsent(next);
    setChoice(next);
  };

  return (
    <aside className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-3xl rounded-xl border border-charcoal-border bg-charcoal p-5 text-on-charcoal shadow-2xl" aria-label="Analytics preferences">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-body text-body-sm text-charcoal-muted">
          We use optional Google Analytics only with your permission to understand website usage. Enquiry details are never sent to analytics.{' '}
          <a href="/privacy" className="text-brand-orange hover:underline">Privacy Policy</a>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => choose('denied')} className="rounded-full border border-charcoal-border px-4 py-2 font-label text-label-md hover:border-brand-orange">
            Decline
          </button>
          <button type="button" onClick={() => choose('granted')} className="rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary hover:bg-brand-orange hover:text-on-brand-orange">
            Accept analytics
          </button>
        </div>
      </div>
    </aside>
  );
}

