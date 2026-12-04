import { COMPANY } from '../config/company';
import { SITE_CONFIG } from '../config/site';

export type EnquiryType = 'logistics' | 'commercial-trade' | 'contact';

export interface EnquirySubmission {
  type: EnquiryType;
  email: string;
  fields: Record<string, string>;
  captchaToken?: string;
  botcheck?: boolean;
}

export type EnquiryResult =
  | { ok: true; duplicate?: boolean; message: string }
  | { ok: false; code: 'configuration' | 'validation' | 'network' | 'provider'; message: string };

const SUBJECTS: Record<EnquiryType, string> = {
  logistics: `New Logistics Quotation Request — ${COMPANY.name}`,
  'commercial-trade': `New Commercial Trade Enquiry — ${COMPANY.name}`,
  contact: `New Website Contact Enquiry — ${COMPANY.name}`,
};

const recentSuccessfulSubmissions = new Map<string, number>();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const fingerprint = (submission: EnquirySubmission) => {
  const input = JSON.stringify([submission.type, submission.email, submission.fields]);
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
};

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export async function submitEnquiry(submission: EnquirySubmission): Promise<EnquiryResult> {
  if (!isValidEmail(submission.email)) {
    return { ok: false, code: 'validation', message: 'Please enter a valid email address.' };
  }

  if (submission.botcheck) {
    return { ok: false, code: 'validation', message: 'The enquiry could not be submitted.' };
  }

  if (SITE_CONFIG.hCaptchaEnabled && !submission.captchaToken) {
    return { ok: false, code: 'validation', message: 'Please complete the spam protection check.' };
  }

  if (!SITE_CONFIG.web3FormsAccessKey) {
    return {
      ok: false,
      code: 'configuration',
      message: 'Online enquiries are awaiting final activation. Please contact us by email, telephone, or WhatsApp.',
    };
  }

  const key = fingerprint(submission);
  const now = Date.now();
  for (const [storedKey, storedAt] of recentSuccessfulSubmissions) {
    if (now - storedAt >= DUPLICATE_WINDOW_MS) recentSuccessfulSubmissions.delete(storedKey);
  }
  const previousSuccess = recentSuccessfulSubmissions.get(key);
  if (previousSuccess && now - previousSuccess < DUPLICATE_WINDOW_MS) {
    return { ok: true, duplicate: true, message: 'This enquiry was already sent. Please allow our team time to respond.' };
  }

  const payload: Record<string, string | boolean> = {
    access_key: SITE_CONFIG.web3FormsAccessKey,
    subject: SUBJECTS[submission.type],
    from_name: `${COMPANY.name} Website`,
    email: submission.email.trim(),
    replyto: submission.email.trim(),
    botcheck: false,
    'Enquiry Type': submission.type === 'commercial-trade' ? 'Commercial Trade' : submission.type === 'logistics' ? 'Logistics Quotation' : 'General Contact',
    ...submission.fields,
  };

  if (submission.captchaToken) {
    payload['h-captcha-response'] = submission.captchaToken;
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        code: 'provider',
        message: data?.message || 'The enquiry service is temporarily unavailable. Please use email or WhatsApp instead.',
      };
    }

    recentSuccessfulSubmissions.set(key, now);
    return { ok: true, message: 'Thank you. Your enquiry has been sent to Simunel Africa Uganda Limited.' };
  } catch {
    return {
      ok: false,
      code: 'network',
      message: 'We could not send your enquiry. Check your connection or contact us by email or WhatsApp.',
    };
  }
}

