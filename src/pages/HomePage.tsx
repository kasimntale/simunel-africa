import { useEffect, useState } from 'react';
import { FormSupport } from '../components/FormSupport';
import { captchaTokenFromForm, HcaptchaField, resetCaptcha } from '../components/HcaptchaField';
import { ResilientImage } from '../components/ResilientImage';
import { BRANCH_LIST, COMPANY, MAIN_OFFICE } from '../config/company';
import { IMAGES, SERVICES, WHY_CHOOSE_ITEMS } from '../data/logisticsData';
import { trackEvent } from '../services/analytics';
import { submitEnquiry } from '../services/enquiryService';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface HomePageProps {
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroOrigin, setHeroOrigin] = useState('');
  const [heroDestination, setHeroDestination] = useState('');

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [quoteOrigin, setQuoteOrigin] = useState('');
  const [quoteDestination, setQuoteDestination] = useState('');
  const [cargoType, setCargoType] = useState('');
  const [requirements, setRequirements] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteError, setQuoteError] = useState('');
  const [quoteLoading, setQuoteLoading] = useState(false);

  useEffect(() => {
    if (quoteSubmitted) {
      const timer = setTimeout(() => setQuoteSubmitted(false), 12000);
      return () => clearTimeout(timer);
    }
  }, [quoteSubmitted]);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('quote', { prefill: { origin: heroOrigin.trim(), destination: heroDestination.trim() } });
  };

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (quoteLoading) return;
    setQuoteError('');
    if (!fullName.trim() || !email.trim() || !quoteOrigin.trim() || !quoteDestination.trim()) {
      setQuoteError('Please complete your name, email address, origin, and destination.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setQuoteError('Please enter a valid email address.');
      return;
    }
    setQuoteLoading(true);
    const form = e.currentTarget;
    const result = await submitEnquiry({
      type: 'logistics',
      email,
      botcheck: new FormData(form).get('botcheck') === 'on',
      captchaToken: captchaTokenFromForm(form),
      fields: {
        'Full Name': fullName,
        'Company Name': company || 'Not provided',
        'Email Address': email,
        'Shipment Origin': quoteOrigin,
        'Shipment Destination': quoteDestination,
        'Required Logistics Service': cargoType || 'Advice required',
        'Cargo Description and Additional Requirements': requirements || 'Not provided',
        'Submission Source': 'Homepage quick quotation form',
      },
    });
    setQuoteLoading(false);
    if (result.ok) {
      setQuoteSubmitted(true);
      setQuoteError('');
      if (!result.duplicate) { trackEvent('quotation_submit_success'); resetCaptcha(); }
    } else {
      setQuoteSubmitted(false);
      setQuoteError(result.message);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-x-clip bg-light-surface pt-12 md:pt-20">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-4xl text-center animate-enter">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">
              International Logistics
              <br />
              <span className="inline-flex items-center justify-center gap-3 text-brand-orange">
                <span
                  className="material-symbols-outlined text-headline-lg md:text-display-lg align-middle"
                  aria-hidden="true"
                >
                  language
                </span>
                <span>and Commercial Trade</span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Discuss freight, product sourcing and import or export requirements for your business.
            </p>

            {/* Compact Shipment Enquiry Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="mx-auto mt-8 flex max-w-2xl flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-xl sm:rounded-full border border-light-outline-variant bg-light-surface p-2 shadow-sm"
            >
              <label className="flex flex-1 items-center gap-2.5 rounded-full px-4 py-2.5 focus-within:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-title-lg text-light-outline shrink-0" aria-hidden="true">
                  location_on
                </span>
                <input
                  type="text"
                  name="heroOrigin"
                  value={heroOrigin}
                  onChange={(e) => setHeroOrigin(e.target.value)}
                  placeholder="Enter shipment origin"
                  aria-label="Enter origin"
                  className="w-full border-0 bg-transparent p-0 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
                />
              </label>

              <div className="hidden sm:block h-6 w-px bg-light-outline-variant" aria-hidden="true" />

              <label className="flex flex-1 items-center gap-2.5 rounded-full px-4 py-2.5 focus-within:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-title-lg text-light-outline shrink-0" aria-hidden="true">
                  public
                </span>
                <input
                  type="text"
                  name="heroDestination"
                  value={heroDestination}
                  onChange={(e) => setHeroDestination(e.target.value)}
                  placeholder="Enter destination port or city"
                  aria-label="Enter destination port or city"
                  className="w-full border-0 bg-transparent p-0 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-0"
                />
              </label>

              <button
                type="submit"
                aria-label="Enquire shipment route"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-on-charcoal whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  search
                </span>
                <span className="font-label text-label-md sm:hidden">Get Quote</span>
              </button>
            </form>
          </div>

          {/* 3D Hero Shipping Container Overlapping Dark Section */}
          <div className="relative mx-auto mt-8 md:mt-10 max-w-5xl z-20 -mb-20 sm:-mb-28 md:-mb-40">
            <svg
              viewBox="0 0 1000 420"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M40 310 C 120 190, 260 120, 420 150"
                stroke="#F26522"
                strokeWidth="1.75"
                strokeDasharray="6 6"
                opacity="0.75"
              />
              <path
                d="M640 95 C 770 45, 890 105, 960 220"
                stroke="#F26522"
                strokeWidth="1.75"
                opacity="0.85"
              />
              <circle cx="40" cy="310" r="6" fill="#FFFFFF" stroke="#F26522" strokeWidth="2.5" />
              <circle cx="960" cy="220" r="6" fill="#FFFFFF" stroke="#F26522" strokeWidth="2.5" />
              <path d="M790 68 L806 60 L802 78 Z" fill="#F26522" />
            </svg>

            <ResilientImage
              src={IMAGES.heroContainer}
              alt="Charcoal shipping container with company lettering"
              className="relative z-10 mx-auto w-full max-w-4xl object-contain drop-shadow-2xl"
              darkSurface={false}
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Company Introduction (Dark Charcoal Section with Rounded Upper Corners) */}
      <section
        id="about"
        className="relative z-10 rounded-t-2xl bg-charcoal text-on-charcoal pt-28 sm:pt-36 md:pt-48 pb-section-md md:pb-section-lg"
      >
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-charcoal-surface">
                <ResilientImage
                  src={IMAGES.introContainers}
                  alt="Stacked cargo shipping containers illuminated by warm sunset light"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-charcoal text-balance">
                Coordinated Logistics for <span className="text-brand-orange">International Business</span>
              </h2>

              <p className="max-w-prose font-body text-body-md md:text-body-lg text-charcoal-muted text-pretty">
                Simunel Africa Uganda Limited is a logistics and commercial trade company headquartered in Kampala, Uganda. We help importers, exporters, manufacturers, distributors, and suppliers discuss practical cargo and cross-border business requirements.
              </p>

              <p className="max-w-prose font-body text-body-sm text-charcoal-muted/80 italic">
                Service availability, route coverage, and commercial terms are confirmed for each enquiry.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#quote"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-brand-orange hover:text-on-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                >
                  <span className="font-label text-label-lg">Request a Quote</span>
                </a>

                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal-border bg-transparent px-6 py-3 text-on-charcoal whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-charcoal-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-charcoal"
                >
                  <span className="font-label text-label-lg">Learn More</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logistics Services Section */}
      <section id="services" className="bg-light-surface py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Logistics Enquiries
            </h2>
            <p className="mt-4 font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Explore common logistics enquiry categories, then tell us what your business needs. Availability and scope are confirmed for each request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`/services/${service.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('service-detail', { serviceSlug: service.slug });
                }}
                className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-headline text-title-lg text-on-charcoal">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-charcoal/90 mt-1">
                      {service.shortDesc}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-surface text-light-on-surface transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-brand-orange group-hover:text-on-brand-orange">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      arrow_outward
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Company overview (Two-Column Editorial Layout) */}
      <section className="bg-light-surface-container-low py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Why Work With {COMPANY.name}
              </h2>
              <p className="mt-4 max-w-prose font-body text-body-md text-light-on-surface-variant text-pretty">
                A direct Uganda-based contact for businesses discussing logistics and commercial trade requirements.
              </p>

              <div className="mt-8 divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.title} className="flex items-start gap-4 py-5">
                    <span
                      className="material-symbols-outlined text-headline-md text-brand-orange shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-charcoal">
                <ResilientImage
                  src={IMAGES.whyChooseContainers}
                  alt="Warm orange-lit shipping containers stacked in a modern logistics terminal"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Network Section */}
      <section id="network" className="bg-light-surface py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Uganda Offices, International Outlook
            </h2>
            <p className="mt-4 font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Based in {MAIN_OFFICE.locality} with branches in {BRANCH_LIST}, and ready to discuss cross-border business requirements.
            </p>
          </div>

          <a
            href="/network"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('network');
            }}
            className="block relative overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <ResilientImage
              src={IMAGES.globalNetworkMap}
              alt="World map representing international business opportunities connected with Uganda"
              className="w-full h-auto object-cover"
              darkSurface={false}
            />
          </a>
        </div>
      </section>

      {/* Quotation Section (Cinematic Full-Width Banner + Overlaid White Form) */}
      <section id="quote" className="bg-light-surface pb-section-md md:pb-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="relative overflow-hidden rounded-2xl bg-charcoal">
            <ResilientImage
              src={IMAGES.quoteBannerPort}
              alt="International container port terminal at twilight"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal/75" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 p-6 sm:p-10 md:p-14">
              <div className="lg:col-span-5 text-on-charcoal">
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-charcoal text-balance">
                  Request a Shipment Quotation
                </h2>
                <p className="mt-4 max-w-md font-body text-body-md md:text-body-lg text-charcoal-muted text-pretty">
                  Share your origin, destination, and cargo details. Our Kampala team will review the request and contact you about available options.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl bg-light-surface p-6 sm:p-8 shadow-xl">
                  <form method="post" onSubmit={handleQuoteSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate aria-describedby="home-quote-form-privacy" aria-busy={quoteLoading}>
                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Full Name</span>
                      <input
                        type="text"
                        name="fullName"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Company</span>
                      <input
                        type="text"
                        name="companyName"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or organisation"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-light-on-surface">Email Address</span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Shipment Origin</span>
                      <input
                        id="quote-origin"
                        name="origin"
                        type="text"
                        required
                        value={quoteOrigin}
                        onChange={(e) => setQuoteOrigin(e.target.value)}
                        placeholder="e.g. Kampala, Uganda"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Destination</span>
                      <input
                        id="quote-destination"
                        name="destination"
                        type="text"
                        required
                        value={quoteDestination}
                        onChange={(e) => setQuoteDestination(e.target.value)}
                        placeholder="e.g. Dubai, UAE"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-light-on-surface">Cargo Type</span>
                      <select
                        name="service"
                        value={cargoType}
                        onChange={(e) => setCargoType(e.target.value)}
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      >
                        <option value="">Select cargo or freight mode</option>
                        <option value="sea-fcl">Sea Freight (FCL / LCL)</option>
                        <option value="air">Air Freight</option>
                        <option value="road">Cross-Border Road Freight</option>
                        <option value="customs">Customs Clearance &amp; Trade Advisory</option>
                        <option value="general">General Commercial Cargo</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5 sm:col-span-2">
                      <span className="font-label text-label-md text-light-on-surface">Additional Requirements</span>
                      <textarea
                        name="requirements"
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Estimated weight, dimensions, container size, or target timeline"
                        className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:bg-light-surface focus:outline-none focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <HcaptchaField />
                    <FormSupport formId="home-quote-form" />

                    <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {quoteError && (
                        <p className="font-body text-body-sm text-light-error" role="alert">
                          {quoteError}
                        </p>
                      )}
                      {quoteSubmitted && !quoteError && (
                        <p className="font-body text-body-sm text-light-primary" role="status">
                          Your quotation request has been sent to our team.
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={quoteLoading}
                        className="sm:ml-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-brand-orange hover:text-on-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span className="font-label text-label-lg">{quoteLoading ? 'Sending…' : 'Request Quotation'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
