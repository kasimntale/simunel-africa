import { useEffect, useState } from 'react';
import { FormSupport } from '../components/FormSupport';
import { captchaTokenFromForm, HcaptchaField, resetCaptcha } from '../components/HcaptchaField';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/logisticsData';
import { trackEvent } from '../services/analytics';
import { submitEnquiry } from '../services/enquiryService';
import { QuotePrefill } from '../types';

interface QuotePageProps { prefill?: QuotePrefill }
type Status = { type: 'idle' | 'loading' | 'success' | 'error'; message: string };
const inputClass = 'w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary';

export function QuotePage({ prefill }: QuotePageProps) {
  const [origin, setOrigin] = useState(prefill?.origin || '');
  const [destination, setDestination] = useState(prefill?.destination || '');
  const [service, setService] = useState(prefill?.cargoMode || '');
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });

  useEffect(() => {
    if (prefill?.origin !== undefined) setOrigin(prefill.origin);
    if (prefill?.destination !== undefined) setDestination(prefill.destination);
    if (prefill?.cargoMode !== undefined) setService(prefill.cargoMode);
  }, [prefill]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === 'loading') return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setStatus({ type: 'loading', message: 'Sending your quotation request…' });
    const result = await submitEnquiry({
      type: 'logistics',
      email: String(data.get('email') || ''),
      botcheck: data.get('botcheck') === 'on',
      captchaToken: captchaTokenFromForm(form),
      fields: {
        'Full Name': String(data.get('fullName') || ''),
        'Company Name': String(data.get('companyName') || 'Not provided'),
        'Email Address': String(data.get('email') || ''),
        'Telephone Number': String(data.get('telephone') || ''),
        'Shipment Origin': origin,
        'Shipment Destination': destination,
        'Required Logistics Service': service,
        'Cargo Description': String(data.get('cargoDescription') || ''),
        'Weight or Quantity': String(data.get('weightQuantity') || ''),
        Dimensions: String(data.get('dimensions') || 'Not provided'),
        'Preferred Shipping Date': String(data.get('shippingDate') || ''),
        'Additional Requirements': String(data.get('requirements') || 'None provided'),
      },
    });
    if (result.ok) {
      setStatus({ type: 'success', message: result.message });
      if (!result.duplicate) {
        trackEvent('quotation_submit_success');
        form.reset(); setOrigin(''); setDestination(''); setService(''); resetCaptcha();
      }
    } else setStatus({ type: 'error', message: result.message });
  };

  return (
    <section className="bg-light-surface pt-14 pb-section-md md:pt-20 md:pb-section-lg">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="max-w-3xl mb-12 animate-enter">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">Request a <span className="text-brand-orange">Freight Quotation</span></h1>
          <p className="mt-4 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">Share your cargo, route, and timing requirements. Our team will review the information and contact you to discuss available logistics options.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="overflow-hidden rounded-xl bg-charcoal"><ResilientImage src={IMAGES.quoteBannerPort} alt="International container port terminal at twilight" className="aspect-[4/3] w-full object-cover" /></div>
            <div className="rounded-xl bg-light-surface-container-low p-6 border border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-light-on-surface mb-4">Helpful details to include</h2>
              <ul className="divide-y divide-light-outline-variant font-body text-body-sm text-light-on-surface-variant">
                <li className="py-3">Pickup city or port and final delivery destination</li><li className="py-3">Commodity, gross weight, package count, and dimensions</li><li className="py-3">Cargo readiness date and any handling constraints</li>
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7 rounded-xl bg-light-surface p-6 sm:p-8 shadow-xl border border-light-outline-variant">
            <form method="post" onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5" aria-describedby="quote-form-privacy quote-status" aria-busy={status.type === 'loading'}>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Full Name</span><input name="fullName" autoComplete="name" required className={inputClass} placeholder="Your full name" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Company Name</span><input name="companyName" autoComplete="organization" className={inputClass} placeholder="Company or organisation" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Email Address</span><input name="email" type="email" autoComplete="email" required className={inputClass} placeholder="you@company.com" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">International Telephone</span><input name="telephone" type="tel" autoComplete="tel" required className={inputClass} placeholder="Include country code" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Shipment Origin</span><input name="origin" required value={origin} onChange={(event) => setOrigin(event.target.value)} className={inputClass} placeholder="City, country, or port" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Shipment Destination</span><input name="destination" required value={destination} onChange={(event) => setDestination(event.target.value)} className={inputClass} placeholder="City, country, or port" /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Required Logistics Service</span><select name="service" required value={service} onChange={(event) => setService(event.target.value)} className={inputClass}><option value="" disabled>Select a service requirement</option><option value="road">Road freight</option><option value="sea-fcl">Sea freight</option><option value="air">Air freight</option><option value="customs">Customs clearance support</option><option value="import-export">Import or export coordination</option><option value="cargo-handling">Cargo handling</option><option value="other">Other / advice required</option></select></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Cargo Description</span><textarea name="cargoDescription" rows={3} required className={inputClass} placeholder="Commodity, packaging, special handling, or dangerous-goods status" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Weight or Quantity</span><input name="weightQuantity" required className={inputClass} placeholder="e.g. 2,500 kg or 12 pallets" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Dimensions (where applicable)</span><input name="dimensions" className={inputClass} placeholder="L × W × H and unit" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Preferred Shipping Date</span><input name="shippingDate" type="date" required className={inputClass} /></label>
              <label className="flex flex-col gap-1.5 sm:col-span-2"><span className="font-label text-label-md">Additional Requirements</span><textarea name="requirements" rows={4} className={inputClass} placeholder="Incoterms, delivery deadline, documentation, or other requirements" /></label>
              <HcaptchaField />
              <FormSupport formId="quote-form" />
              <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><p id="quote-status" role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`font-body text-body-sm ${status.type === 'error' ? 'text-light-error' : 'text-light-primary'}`}>{status.message}</p><button type="submit" disabled={status.type === 'loading'} className="sm:ml-auto inline-flex items-center justify-center rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-brand-orange hover:text-on-brand-orange disabled:cursor-not-allowed disabled:opacity-60">{status.type === 'loading' ? 'Sending…' : 'Request Quotation'}</button></div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
