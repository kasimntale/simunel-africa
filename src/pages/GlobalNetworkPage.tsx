import { QuoteBannerSection } from '../components/QuoteBannerSection';
import { ResilientImage } from '../components/ResilientImage';
import { BRANCH_LIST, COMPANY, MAIN_OFFICE } from '../config/company';
import { IMAGES } from '../data/logisticsData';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface GlobalNetworkPageProps { onNavigate: (page: PageRoute, options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }) => void }

export function GlobalNetworkPage({ onNavigate }: GlobalNetworkPageProps) {
  return (
    <>
      <section className="bg-light-surface pt-14 pb-section-md md:pt-20 md:pb-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="mx-auto max-w-3xl text-center animate-enter mb-12">
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance">Regional Presence,<br /><span className="text-brand-orange">International Enquiries</span></h1>
            <p className="mx-auto mt-6 max-w-2xl font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">Our confirmed locations are in Uganda. From this local base, Simunel Africa Uganda Limited welcomes logistics and commercial trade enquiries from businesses in international markets.</p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-low"><ResilientImage src={IMAGES.globalNetworkMap} alt="World map representing international business connections from Uganda" className="w-full h-auto object-cover" darkSurface={false} /></div>
          <p className="mt-4 text-center font-body text-body-sm text-light-on-surface-variant italic">The map communicates international market ambitions. It does not represent offices, active routes, or service coverage outside Uganda.</p>
        </div>
      </section>

      <section className="rounded-t-2xl rounded-b-2xl bg-charcoal text-on-charcoal py-section-md md:py-section-lg">
        <div className="mx-auto max-w-7xl px-page-margin">
          <div className="max-w-2xl mb-12"><h2 className="font-display text-display-lg-mobile md:text-headline-lg text-on-charcoal text-balance">Confirmed <span className="text-brand-orange">Locations</span></h2><p className="mt-4 font-body text-body-md text-charcoal-muted">{MAIN_OFFICE.locality} is the main office. {BRANCH_LIST} are confirmed branches. Exact street addresses and operating hours are awaiting company confirmation.</p></div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.offices.map((office) => <article key={office.locality} className="rounded-xl border border-charcoal-border bg-charcoal-surface p-6"><span className="material-symbols-outlined text-headline-md text-brand-orange" aria-hidden="true">location_on</span><p className="mt-4 font-label text-label-sm uppercase tracking-widest text-charcoal-muted">{office.kind}</p><h3 className="mt-1 font-headline text-title-lg text-on-charcoal">{office.locality}</h3><p className="mt-1 font-body text-body-sm text-charcoal-muted">{office.country}</p></article>)}
          </div>
        </div>
      </section>
      <QuoteBannerSection headline="Discuss Your Route Requirements" description="Share the shipment origin, destination, cargo, and preferred date for a requirements review." onNavigate={onNavigate} />
    </>
  );
}
