import { QuoteBannerSection } from '../components/QuoteBannerSection';
import { ResilientImage } from '../components/ResilientImage';
import { BRANCH_LIST, COMPANY, MAIN_OFFICE } from '../config/company';
import { IMAGES, OPERATING_PRINCIPLES } from '../data/logisticsData';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface AboutPageProps {
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-light-surface pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-3xl text-center animate-enter">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">
              International Logistics
              <br />
              <span className="text-brand-orange">and Trade</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Simunel Africa Uganda Limited is a logistics and commercial trade company headquartered in {MAIN_OFFICE.locality}, with branches in {BRANCH_LIST}.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story (Dark Charcoal Block with Rounded Corners) */}
      <section className="rounded-t-2xl rounded-b-2xl bg-charcoal text-on-charcoal py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-charcoal-surface">
                <ResilientImage
                  src={IMAGES.introContainers}
                  alt="Stacked cargo shipping containers in warm sunset light"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-on-charcoal text-balance">
                Connecting Requirements With <span className="text-brand-orange">Practical Next Steps</span>
              </h2>

              <p className="max-w-prose font-body text-body-md md:text-body-lg text-charcoal-muted text-pretty">
                Importers, exporters, manufacturers, distributors, and suppliers need clear information before committing cargo or commercial funds. Our enquiry process begins with the route, product, quantity, timing, and documentation available.
              </p>

              <p className="max-w-prose font-body text-body-md text-charcoal-muted text-pretty">
                Tell us where the goods need to move, when they are ready and what support your business requires.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/quote"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('quote');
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
                  <span className="font-label text-label-lg">Explore Services</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles (Two-Column Editorial Layout) */}
      <section className="bg-light-surface py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                How We Work
              </h2>
              <p className="mt-4 max-w-prose font-body text-body-md text-light-on-surface-variant text-pretty">
                Each enquiry is reviewed against the customer's stated route, cargo, timing, documentation, and commercial objective before options are discussed.
              </p>

              <div className="mt-8 divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {OPERATING_PRINCIPLES.map((item) => (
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
                  alt="Geometric stacked shipping containers in warm evening light"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operations & Leadership Placeholder Section */}
      <section className="bg-light-surface-container-low py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-charcoal">
                <ResilientImage
                  src={IMAGES.customsClearance}
                  alt="Logistics operations specialist inspecting container seals at port terminal"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <h2 className="font-display text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Kampala Main Office, Four Branches
              </h2>
              <p className="max-w-prose font-body text-body-md text-light-on-surface-variant text-pretty">
                Simunel Africa Uganda Limited's confirmed office network includes {MAIN_OFFICE.locality} and branches in {BRANCH_LIST}. These locations support the company's Ugandan presence while the website welcomes enquiries from businesses in any country.
              </p>
              <p className="max-w-prose font-body text-body-sm text-light-on-surface-variant italic">
                Contact the main office to arrange a visit or reach the appropriate branch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <QuoteBannerSection
        headline={`Partner With ${COMPANY.name}`}
        description="Tell us about your shipment or trade requirement so the team can review it and discuss available next steps."
        onNavigate={onNavigate}
      />
    </>
  );
}
