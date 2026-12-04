import { useState } from 'react';
import { FormSupport } from '../components/FormSupport';
import { captchaTokenFromForm, HcaptchaField, resetCaptcha } from '../components/HcaptchaField';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/logisticsData';
import { trackEvent } from '../services/analytics';
import { submitEnquiry } from '../services/enquiryService';

type Status = { type: 'idle' | 'loading' | 'success' | 'error'; message: string };

const inputClass = 'w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary';

export function CommercialTradePage() {
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === 'loading') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setStatus({ type: 'loading', message: 'Sending your commercial trade enquiry…' });

    const result = await submitEnquiry({
      type: 'commercial-trade',
      email: String(data.get('email') || ''),
      botcheck: data.get('botcheck') === 'on',
      captchaToken: captchaTokenFromForm(form),
      fields: {
        'Trade Type': String(data.get('tradeType') || ''),
        'Product or Commodity': String(data.get('product') || ''),
        'Product Description': String(data.get('productDescription') || ''),
        'Required Quantity': String(data.get('quantity') || ''),
        'Quantity Unit': String(data.get('quantityUnit') || ''),
        'Estimated Budget': String(data.get('budget') || 'Not provided'),
        Currency: String(data.get('currency') || 'Not provided'),
        'Country of Origin': String(data.get('originCountry') || ''),
        'Destination Country': String(data.get('destinationCountry') || ''),
        'Customer Name': String(data.get('customerName') || ''),
        'Company Name': String(data.get('companyName') || 'Not provided'),
        'Email Address': String(data.get('email') || ''),
        'International Telephone': String(data.get('telephone') || ''),
        'Additional Requirements': String(data.get('requirements') || 'None provided'),
      },
    });

    if (result.ok) {
      setStatus({ type: 'success', message: result.message });
      if (!result.duplicate) {
        trackEvent('commercial_trade_submit_success');
        form.reset();
        resetCaptcha();
      }
    } else {
      setStatus({ type: 'error', message: result.message });
    }
  };

  return (
    <section className="bg-light-surface pt-14 pb-section-md md:pt-20 md:pb-section-lg">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="max-w-3xl mb-12 animate-enter">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">
            International Sourcing <span className="text-brand-orange">and Commercial Trade</span>
          </h1>
          <p className="mt-4 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Tell us what your business needs to import, export, or source. Our team will review the commercial requirements and contact you to discuss availability and next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="overflow-hidden rounded-xl bg-charcoal">
              <ResilientImage src={IMAGES.importExport} alt="Commercial cargo containers at an international port" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6">
              <h2 className="font-headline text-title-lg text-light-on-surface">Supporting documents</h2>
              <p className="mt-3 font-body text-body-sm text-light-on-surface-variant">
                Send specifications by email or WhatsApp. Include the product name so the team can match them to your enquiry.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-light-outline-variant bg-light-surface p-6 shadow-xl sm:p-8">
            <form method="post" onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2" aria-describedby="commercial-trade-form-privacy commercial-trade-status" aria-busy={status.type === 'loading'}>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">Trade Type</span>
                <select name="tradeType" required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select trade type</option>
                  <option value="Import">Import</option><option value="Export">Export</option><option value="Product sourcing">Product sourcing</option><option value="Commercial procurement">Commercial procurement</option><option value="Other">Other</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">Product or Commodity</span>
                <input name="product" required className={inputClass} placeholder="Product name" />
              </label>
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md">Product Description</span>
                <textarea name="productDescription" required rows={3} className={inputClass} placeholder="Specifications, grade, packaging, or intended use" />
              </label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Required Quantity</span><input name="quantity" required inputMode="decimal" className={inputClass} placeholder="e.g. 500" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Quantity Unit</span><input name="quantityUnit" required className={inputClass} placeholder="e.g. tonnes, units, cartons" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Estimated Budget (optional)</span><input name="budget" inputMode="decimal" className={inputClass} placeholder="Amount" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Currency (optional)</span><input name="currency" className={inputClass} placeholder="e.g. USD, EUR, UGX" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Country of Origin</span><input name="originCountry" required className={inputClass} placeholder="Country" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Destination Country</span><input name="destinationCountry" required className={inputClass} placeholder="Country" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Customer Name</span><input name="customerName" autoComplete="name" required className={inputClass} placeholder="Your full name" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Company Name</span><input name="companyName" autoComplete="organization" className={inputClass} placeholder="Company or organisation" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Email Address</span><input name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@company.com" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">International Telephone</span><input name="telephone" type="tel" autoComplete="tel" required className={inputClass} placeholder="Include country code" /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Additional Requirements</span><textarea name="requirements" rows={4} className={inputClass} placeholder="Timeline, delivery terms, quality requirements, or other information" /></label>
              <HcaptchaField />
              <FormSupport formId="commercial-trade-form" />
              <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p id="commercial-trade-status" role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`font-body text-body-sm ${status.type === 'error' ? 'text-light-error' : 'text-light-primary'}`}>{status.message}</p>
                <button type="submit" disabled={status.type === 'loading'} className="sm:ml-auto inline-flex items-center justify-center rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-brand-orange hover:text-on-brand-orange disabled:cursor-not-allowed disabled:opacity-60">
                  {status.type === 'loading' ? 'Sending…' : 'Send Trade Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

