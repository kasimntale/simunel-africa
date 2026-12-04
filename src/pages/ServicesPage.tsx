import { QuoteBannerSection } from '../components/QuoteBannerSection';
import { ResilientImage } from '../components/ResilientImage';
import { SERVICES } from '../data/logisticsData';
import { LogisticsService, PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface ServicesPageProps {
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

function ServiceArticle({
  service,
  reverseOnDesktop,
  darkBand,
  onNavigate,
}: {
  service: LogisticsService;
  reverseOnDesktop: boolean;
  darkBand: boolean;
  onNavigate: ServicesPageProps['onNavigate'];
}) {
  return (
    <article
      id={service.slug}
      className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16"
    >
      <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-2' : ''}`}>
        <div className="overflow-hidden rounded-xl bg-charcoal">
          <ResilientImage
            src={service.image}
            alt={service.imageAlt}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>

      <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-1' : ''} flex flex-col items-start gap-5`}>
        <h2
          className={`font-display text-headline-lg-mobile md:text-headline-lg text-balance ${
            darkBand ? 'text-on-charcoal' : 'text-light-on-surface'
          }`}
        >
          {service.title}
        </h2>
        <p
          className={`max-w-prose font-body text-body-md text-pretty ${
            darkBand ? 'text-charcoal-muted' : 'text-light-on-surface-variant'
          }`}
        >
          {service.servicesPageDesc}
        </p>

        <ul
          className={`w-full divide-y border-y ${
            darkBand
              ? 'divide-charcoal-border border-charcoal-border'
              : 'divide-light-outline-variant border-light-outline-variant'
          }`}
        >
          {service.highlights.map((item) => (
            <li
              key={item.text}
              className={`flex items-center gap-3 py-3.5 font-body text-body-sm ${
                darkBand ? 'text-on-charcoal' : 'text-light-on-surface'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-lg text-brand-orange shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-1 flex flex-wrap items-center gap-4">
          <a
            href="/quote"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('quote', { prefill: { cargoMode: service.quoteOptionValue } });
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-brand-orange hover:text-on-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              darkBand ? 'focus-visible:outline-brand-orange' : 'focus-visible:outline-light-primary'
            }`}
          >
            <span className="font-label text-label-lg">Request a Quote</span>
          </a>

          <a
            href={`/services/${service.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('service-detail', { serviceSlug: service.slug });
            }}
            className={`inline-flex items-center gap-1.5 font-label text-label-md whitespace-nowrap transition-colors ${
              darkBand
                ? 'text-charcoal-muted hover:text-on-charcoal'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span>Service Specifications</span>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [road, sea, air, customs, importExport, cargoHandling] = SERVICES;

  const jumpToService = (slug: ServiceSlug) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="bg-light-surface pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-3xl text-center animate-enter">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">
              Freight &amp; Logistics
              <br />
              <span className="text-brand-orange">for Business</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Choose the category closest to your requirement and send the route, cargo, quantity, and timing details. Service availability and scope are confirmed in response to each enquiry.
            </p>

            {/* Quick Service Jump Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {SERVICES.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => jumpToService(svc.slug)}
                  className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-2 font-label text-label-md text-light-on-surface whitespace-nowrap transition-colors duration-state-change hover:border-light-primary hover:text-light-primary cursor-pointer"
                >
                  {svc.title === 'Import and Export' ? 'Import & Export' : svc.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Group 1: Road Freight & Sea Freight (Light Surface) */}
      <section className="bg-light-surface pb-section-md md:pb-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin flex flex-col gap-16 md:gap-24">
          <ServiceArticle service={road} reverseOnDesktop={false} darkBand={false} onNavigate={onNavigate} />
          <ServiceArticle service={sea} reverseOnDesktop={true} darkBand={false} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Group 2: Air Freight & Customs Clearance (Dark Charcoal Architectural Band) */}
      <section className="rounded-t-2xl rounded-b-2xl bg-charcoal text-on-charcoal py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin flex flex-col gap-16 md:gap-24">
          <ServiceArticle service={air} reverseOnDesktop={false} darkBand={true} onNavigate={onNavigate} />
          <ServiceArticle service={customs} reverseOnDesktop={true} darkBand={true} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Group 3: Import & Export and Cargo Handling (Light Surface) */}
      <section className="bg-light-surface py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin flex flex-col gap-16 md:gap-24">
          <ServiceArticle service={importExport} reverseOnDesktop={false} darkBand={false} onNavigate={onNavigate} />
          <ServiceArticle service={cargoHandling} reverseOnDesktop={true} darkBand={false} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Cinematic Quotation CTA Banner */}
      <QuoteBannerSection
        headline="Plan Your Next Shipment"
        description="Share your origin, destination, and cargo requirements with our Kampala desk for a tailored routing and freight quotation."
        onNavigate={onNavigate}
      />
    </>
  );
}
