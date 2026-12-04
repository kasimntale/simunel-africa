import { useState } from 'react';
import { FormSupport } from '../components/FormSupport';
import { captchaTokenFromForm, HcaptchaField, resetCaptcha } from '../components/HcaptchaField';
import { BRANCH_LIST, COMPANY, MAIN_OFFICE, mailtoHref, whatsappHref } from '../config/company';
import { trackEvent } from '../services/analytics';
import { submitEnquiry } from '../services/enquiryService';

type Status = { type: 'idle' | 'loading' | 'success' | 'error'; message: string };
const inputClass = 'w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary';

export function ContactPage() {
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === 'loading') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setStatus({ type: 'loading', message: 'Sending your message…' });
    const result = await submitEnquiry({
      type: 'contact', email: String(data.get('email') || ''), botcheck: data.get('botcheck') === 'on', captchaToken: captchaTokenFromForm(form),
      fields: {
        'Full Name': String(data.get('fullName') || ''),
        'Company Name': String(data.get('companyName') || 'Not provided'),
        'Email Address': String(data.get('email') || ''),
        'International Telephone': String(data.get('telephone') || 'Not provided'),
        'Customer Subject': String(data.get('customerSubject') || ''),
        Message: String(data.get('message') || ''),
      },
    });
    if (result.ok) {
      setStatus({ type: 'success', message: result.message });
      if (!result.duplicate) { trackEvent('contact_submit_success'); form.reset(); resetCaptcha(); }
    } else setStatus({ type: 'error', message: result.message });
  };

  return (
    <section className="bg-light-surface pt-14 pb-section-md md:pt-20 md:pb-section-lg">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="max-w-3xl mb-12 animate-enter"><h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">Speak With Our <span className="text-brand-orange">Logistics Team</span></h1><p className="mt-4 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">Contact our Kampala main office for logistics, commercial trade, documentation, or general business enquiries.</p></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-xl bg-charcoal text-on-charcoal p-8">
              <h2 className="font-headline text-title-lg mb-6">Kampala Main Office</h2>
              <ul className="divide-y divide-charcoal-border font-body text-body-sm">
                <li className="py-4"><span className="block font-label text-label-sm text-charcoal-muted">Location</span><span>{MAIN_OFFICE.locality}, {MAIN_OFFICE.country}</span></li>
                <li className="py-4"><span className="block font-label text-label-sm text-charcoal-muted">Email</span><a href={mailtoHref()} onClick={() => trackEvent('email_click')} className="hover:text-brand-orange">{COMPANY.email}</a></li>
                <li className="py-4"><span className="block font-label text-label-sm text-charcoal-muted">Telephone</span><div className="mt-1 flex flex-col gap-1">{COMPANY.phones.map((phone) => <a key={phone.href} href={phone.href} onClick={() => trackEvent('telephone_click')} className="hover:text-brand-orange">{phone.display}</a>)}</div></li>
                <li className="py-4"><span className="block font-label text-label-sm text-charcoal-muted">Branches</span><span>{BRANCH_LIST}</span></li>
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {COMPANY.whatsapp.map((number, index) => <a key={number.href} href={whatsappHref('Hello Simunel Africa Uganda Limited, I would like to make an enquiry.', index === 1)} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')} className="inline-flex items-center justify-center rounded-full border border-charcoal-border bg-charcoal-surface px-4 py-3 font-label text-label-md hover:border-brand-orange hover:text-brand-orange">WhatsApp {number.display}</a>)}
              </div>
              <p className="mt-5 font-body text-body-sm text-charcoal-muted">Office operating hours and exact street addresses have not yet been confirmed.</p>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-xl bg-light-surface p-6 sm:p-8 shadow-xl border border-light-outline-variant">
            <form method="post" onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5" aria-describedby="contact-form-privacy contact-status" aria-busy={status.type === 'loading'}>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Full Name</span><input name="fullName" autoComplete="name" required className={inputClass} placeholder="Your full name" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Company Name</span><input name="companyName" autoComplete="organization" className={inputClass} placeholder="Company or organisation" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Email Address</span><input name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@company.com" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">International Telephone</span><input name="telephone" type="tel" autoComplete="tel" className={inputClass} placeholder="Include country code" /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Subject</span><input name="customerSubject" required className={inputClass} placeholder="How can our team help?" /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Message</span><textarea name="message" rows={5} required className={inputClass} placeholder="Share your enquiry details" /></label>
              <HcaptchaField />
              <FormSupport formId="contact-form" />
              <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><p id="contact-status" role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`font-body text-body-sm ${status.type === 'error' ? 'text-light-error' : 'text-light-primary'}`}>{status.message}</p><button type="submit" disabled={status.type === 'loading'} className="sm:ml-auto rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-brand-orange hover:text-on-brand-orange disabled:cursor-not-allowed disabled:opacity-60">{status.type === 'loading' ? 'Sending…' : 'Send Message'}</button></div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
