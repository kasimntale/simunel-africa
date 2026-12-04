import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface NotFoundPageProps {
  onNavigate: (page: PageRoute, options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="bg-light-surface py-section-lg">
      <div className="mx-auto max-w-3xl px-page-margin text-center animate-enter">
        <p className="font-display text-display-lg text-brand-orange">404</p>
        <h1 className="mt-3 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl font-body text-body-md text-light-on-surface-variant">The page may have moved or the address may be incorrect. Continue to the homepage or contact our team.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="/" onClick={(event) => { event.preventDefault(); onNavigate('home'); }} className="rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary">Go to Homepage</a>
          <a href="/contact" onClick={(event) => { event.preventDefault(); onNavigate('contact'); }} className="rounded-full border border-light-outline-variant px-6 py-3 font-label text-label-lg text-light-on-surface">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
