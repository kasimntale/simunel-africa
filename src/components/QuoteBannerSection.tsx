import { IMAGES } from '../data/logisticsData';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';
import { ResilientImage } from './ResilientImage';

interface QuoteBannerSectionProps {
  headline: string;
  description: string;
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

export function QuoteBannerSection({
  headline,
  description,
  onNavigate,
}: QuoteBannerSectionProps) {
  return (
    <section className="bg-light-surface py-section-md md:py-section-lg">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="relative overflow-hidden rounded-2xl bg-charcoal">
          <ResilientImage
            src={IMAGES.quoteBannerPort}
            alt="International container port terminal at twilight"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/75" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-8 sm:p-12 md:p-16">
            <div className="max-w-2xl text-on-charcoal">
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-charcoal text-balance">
                {headline}
              </h2>
              <p className="mt-4 font-body text-body-md md:text-body-lg text-charcoal-muted text-pretty">
                {description}
              </p>
            </div>

            <div className="shrink-0">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
