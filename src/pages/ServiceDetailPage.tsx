import { ResilientImage } from '../components/ResilientImage';
import { SERVICE_BY_SLUG } from '../data/logisticsData';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface ServiceDetailPageProps {
  serviceSlug: ServiceSlug;
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

export function ServiceDetailPage({ serviceSlug, onNavigate }: ServiceDetailPageProps) {
  const service = SERVICE_BY_SLUG[serviceSlug] || SERVICE_BY_SLUG['sea-freight'];
  const relatedServices = service.relatedSlugs.map((slug) => SERVICE_BY_SLUG[slug]);

  return (
    <>
      {/* Service Detail Hero */}
      <section className="bg-light-surface pt-10 pb-section-md md:pt-14 md:pb-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <nav aria-label="Breadcrumb" className="mb-8 font-label text-label-md text-light-on-surface-variant">
            <ol className="flex flex-wrap items-center gap-2">
              <li><a href="/" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} className="hover:text-light-primary">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/services" onClick={(e) => { e.preventDefault(); onNavigate('services'); }} className="hover:text-light-primary">Services</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-light-on-surface">{service.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16 animate-enter">
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <h1 className="font-display text-display-xl-mobile md:text-display-lg text-light-on-surface text-balance">
                {service.detailHeadline}
                <br />
                <span className="text-brand-orange">{service.detailHighlight}</span>
              </h1>

              <p className="max-w-prose font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
                {service.detailHeroDesc}
              </p>

              <p className="font-body text-body-sm text-light-on-surface-variant italic">
                Availability, route coverage, licences, equipment, and service scope are confirmed for each request.
              </p>

              <a
                href="/quote"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('quote', { prefill: { cargoMode: service.quoteOptionValue } });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-brand-orange hover:text-on-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="font-label text-label-lg">Request a Quote</span>
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-charcoal">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope & Coordination Process (Dark Charcoal Block) */}
      <section className="rounded-t-2xl rounded-b-2xl bg-charcoal text-on-charcoal py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-charcoal text-balance">
                What to <span className="text-brand-orange">Include</span>
              </h2>
              <p className="mt-4 font-body text-body-md text-charcoal-muted text-pretty">
                Use the checklist to provide the information needed for a clear requirements review and quotation discussion.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-charcoal-border border-y border-charcoal-border">
              {service.includedItems.map((item) => (
                <div key={item.title} className="py-5 flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-headline-md text-brand-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-headline text-title-lg text-on-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-body text-body-sm text-charcoal-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-light-surface py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-8">
            Related Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedServices.map((rel) => (
              <a
                key={rel.slug}
                href={`/services/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('service-detail', { serviceSlug: rel.slug });
                }}
                className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <ResilientImage
                  src={rel.image}
                  alt={rel.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-headline text-title-lg text-on-charcoal">
                      {rel.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-charcoal/90 mt-1">
                      {rel.shortDesc}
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
    </>
  );
}
