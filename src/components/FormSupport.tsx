import { COMPANY, mailtoHref, whatsappHref } from '../config/company';
import { trackEvent } from '../services/analytics';

interface FormSupportProps {
  formId: string;
}

export function FormSupport({ formId }: FormSupportProps) {
  return (
    <div className="sm:col-span-2 space-y-2 font-body text-body-sm text-light-on-surface-variant">
      <p id={`${formId}-privacy`}>
        By submitting, you ask Simunel Africa Uganda Limited to use these details to respond to your enquiry. See our{' '}
        <a href="/privacy" className="text-light-primary hover:underline">Privacy Policy</a>.
      </p>
      <p>
        If the form is unavailable, email{' '}
        <a href={mailtoHref()} onClick={() => trackEvent('email_click')} className="text-light-primary hover:underline">{COMPANY.email}</a>{' '}
        or{' '}
        <a href={whatsappHref('Hello Simunel Africa Uganda Limited, I would like to make an enquiry.')} onClick={() => trackEvent('whatsapp_click')} target="_blank" rel="noreferrer" className="text-light-primary hover:underline">contact us on WhatsApp</a>.
      </p>
    </div>
  );
}

