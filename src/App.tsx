import { useCallback, useEffect, useState } from 'react';
import { AnalyticsConsent } from './components/AnalyticsConsent';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SeoManager } from './components/SeoManager';
import { SERVICE_BY_SLUG } from './data/logisticsData';
import { AboutPage } from './pages/AboutPage';
import { CommercialTradePage } from './pages/CommercialTradePage';
import { ContactPage } from './pages/ContactPage';
import { GlobalNetworkPage } from './pages/GlobalNetworkPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { QuotePage } from './pages/QuotePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { PageRoute, QuotePrefill, ServiceSlug } from './types';

export function parseLocation(pathname: string): { page: PageRoute; serviceSlug: ServiceSlug } {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/about') return { page: 'about', serviceSlug: 'sea-freight' };
  if (path === '/services') return { page: 'services', serviceSlug: 'sea-freight' };
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '') as ServiceSlug;
    return Object.hasOwn(SERVICE_BY_SLUG, slug)
      ? { page: 'service-detail', serviceSlug: slug }
      : { page: 'not-found', serviceSlug: 'sea-freight' };
  }
  if (path === '/commercial-trade') return { page: 'commercial-trade', serviceSlug: 'sea-freight' };
  if (path === '/network') return { page: 'network', serviceSlug: 'sea-freight' };
  if (path === '/contact') return { page: 'contact', serviceSlug: 'sea-freight' };
  if (path === '/quote') return { page: 'quote', serviceSlug: 'sea-freight' };
  if (path === '/privacy') return { page: 'privacy', serviceSlug: 'sea-freight' };
  if (path === '/') return { page: 'home', serviceSlug: 'sea-freight' };
  return { page: 'not-found', serviceSlug: 'sea-freight' };
}

function pathFor(page: PageRoute, serviceSlug: ServiceSlug) {
  const paths: Partial<Record<PageRoute, string>> = {
    home: '/', about: '/about', services: '/services', 'commercial-trade': '/commercial-trade',
    network: '/network', contact: '/contact', quote: '/quote', privacy: '/privacy',
  };
  return page === 'service-detail' ? `/services/${serviceSlug}` : paths[page] || '/';
}

export default function App({ pathname }: { pathname?: string }) {
  const initial = parseLocation(pathname ?? window.location.pathname);
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [activeServiceSlug, setActiveServiceSlug] = useState<ServiceSlug>(initial.serviceSlug);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>();

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation(window.location.pathname);
      setCurrentPage(next.page);
      setActiveServiceSlug(next.serviceSlug);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: PageRoute, options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }) => {
    const nextSlug = options?.serviceSlug || activeServiceSlug;
    const nextPath = pathFor(page, nextSlug);
    if (options?.prefill) setQuotePrefill(options.prefill);
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath);
    setCurrentPage(page);
    if (options?.serviceSlug) setActiveServiceSlug(options.serviceSlug);
    if (options?.hash) {
      window.setTimeout(() => document.getElementById(options.hash!)?.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeServiceSlug]);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-light-surface focus:px-5 focus:py-3 focus:font-label focus:text-light-on-surface focus:shadow-lg">Skip to main content</a>
      <SeoManager page={currentPage} serviceSlug={activeServiceSlug} />
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main id="top" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}
        {currentPage === 'service-detail' && <ServiceDetailPage serviceSlug={activeServiceSlug} onNavigate={navigate} />}
        {currentPage === 'commercial-trade' && <CommercialTradePage />}
        {currentPage === 'network' && <GlobalNetworkPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'quote' && <QuotePage prefill={quotePrefill} />}
        {currentPage === 'privacy' && <PrivacyPolicyPage />}
        {currentPage === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
      <AnalyticsConsent />
    </div>
  );
}
