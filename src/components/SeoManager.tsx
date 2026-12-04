import { useEffect } from 'react';
import { BRANCH_LIST, COMPANY, MAIN_OFFICE } from '../config/company';
import { absoluteUrl, SITE_CONFIG } from '../config/site';
import { SERVICE_BY_SLUG } from '../data/logisticsData';
import { PageRoute, ServiceSlug } from '../types';

interface SeoManagerProps {
  page: PageRoute;
  serviceSlug: ServiceSlug;
}

const PAGE_SEO: Record<Exclude<PageRoute, 'service-detail'>, { title: string; description: string; path: string; label: string }> = {
  home: {
    title: 'Simunel Africa Uganda Limited | International Logistics & Commercial Trade',
    description: 'Connect with Simunel Africa Uganda Limited in Kampala for coordinated logistics, freight enquiries, commercial sourcing, and cross-border trade support.',
    path: '/',
    label: 'Home',
  },
  about: {
    title: 'About Simunel Africa Uganda Limited | Kampala, Uganda',
    description: `Learn about Simunel Africa Uganda Limited, a ${MAIN_OFFICE.locality}-based logistics and commercial trade company serving importers, exporters, suppliers, and commercial businesses.`,
    path: '/about',
    label: 'About Us',
  },
  services: {
    title: `Logistics Enquiries & Freight Coordination | ${COMPANY.name}`,
    description: 'Discuss cargo transportation, freight coordination, customs support, and import-export requirements with Simunel Africa Uganda Limited.',
    path: '/services',
    label: 'Logistics Services',
  },
  'commercial-trade': {
    title: 'Commercial Trade Enquiries | Simunel Africa Uganda Limited',
    description: 'Submit an import, export, procurement, or product sourcing enquiry to Simunel Africa Uganda Limited for review by its commercial trade team.',
    path: '/commercial-trade',
    label: 'Commercial Trade',
  },
  network: {
    title: 'Uganda Office Network | Simunel Africa Uganda Limited',
    description: `Find Simunel Africa Uganda Limited in ${MAIN_OFFICE.locality}, with branches in ${BRANCH_LIST}, and discuss international logistics and commercial trade requirements.`,
    path: '/network',
    label: 'Office Network',
  },
  contact: {
    title: 'Contact Simunel Africa Uganda Limited | Email, Phone & WhatsApp',
    description: `Contact Simunel Africa Uganda Limited in ${MAIN_OFFICE.locality} by email, telephone, WhatsApp, or the website enquiry form.`,
    path: '/contact',
    label: 'Contact',
  },
  quote: {
    title: 'Request a Logistics Quote | Simunel Africa Uganda Limited',
    description: 'Request a logistics quotation for commercial cargo by sharing your origin, destination, service requirement, cargo details, and preferred shipping date.',
    path: '/quote',
    label: 'Request a Quote',
  },
  privacy: {
    title: 'Privacy Policy | Simunel Africa Uganda Limited',
    description: 'Read how Simunel Africa Uganda Limited handles information submitted through logistics, commercial trade, and contact enquiry forms.',
    path: '/privacy',
    label: 'Privacy Policy',
  },
  'not-found': {
    title: 'Page Not Found | Simunel Africa Uganda Limited',
    description: 'The requested page could not be found.',
    path: '/404',
    label: 'Page Not Found',
  },
};

export function getSeo({ page, serviceSlug }: SeoManagerProps) {
    const service = SERVICE_BY_SLUG[serviceSlug];
    const seo = page === 'service-detail'
      ? {
          title: `${service.title} Enquiries | Simunel Africa Uganda Limited`,
          description: service.servicesPageDesc,
          path: `/services/${service.slug}`,
          label: service.title,
        }
      : PAGE_SEO[page];

    const canonicalUrl = page === 'not-found' ? '' : absoluteUrl(seo.path);
    const indexable = Boolean(canonicalUrl && SITE_CONFIG.indexingEnabled && page !== 'service-detail');
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': SITE_CONFIG.baseUrl ? `${SITE_CONFIG.baseUrl}/#organization` : undefined,
        name: COMPANY.name,
        description: COMPANY.description,
        url: SITE_CONFIG.baseUrl || undefined,
        email: COMPANY.email,
        telephone: COMPANY.phones[0].display,
        address: { '@type': 'PostalAddress', addressLocality: MAIN_OFFICE.locality, addressCountry: 'UG' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer enquiries',
          telephone: COMPANY.phones[0].display,
          email: COMPANY.email,
          availableLanguage: ['English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_CONFIG.baseUrl ? `${SITE_CONFIG.baseUrl}/#website` : undefined,
        name: COMPANY.name,
        url: SITE_CONFIG.baseUrl || undefined,
        publisher: SITE_CONFIG.baseUrl ? { '@id': `${SITE_CONFIG.baseUrl}/#organization` } : { '@type': 'Organization', name: COMPANY.name },
      },
    ];

    if (page === 'services' || page === 'commercial-trade') {
      graph.push({
        '@type': 'Service',
        name: page === 'commercial-trade' ? 'Commercial Trade Enquiry Services' : 'Logistics Coordination Enquiries',
        provider: SITE_CONFIG.baseUrl ? { '@id': `${SITE_CONFIG.baseUrl}/#organization` } : { '@type': 'Organization', name: COMPANY.name },
        url: canonicalUrl || undefined,
        description: seo.description,
      });
    }

    if (page !== 'home' && page !== 'not-found' && SITE_CONFIG.baseUrl) {
      const items = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      ];
      if (page === 'service-detail') {
        items.push({ '@type': 'ListItem', position: 2, name: 'Logistics Services', item: absoluteUrl('/services') });
        items.push({ '@type': 'ListItem', position: 3, name: seo.label, item: canonicalUrl });
      } else {
        items.push({ '@type': 'ListItem', position: 2, name: seo.label, item: canonicalUrl });
      }
      graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
    }

    const meta = {
      description: seo.description,
      robots: indexable ? 'index, follow' : 'noindex, follow',
      'og:title': seo.title,
      'og:description': seo.description,
      'og:type': 'website',
      'og:site_name': COMPANY.name,
      'og:url': canonicalUrl,
      'og:image': SITE_CONFIG.socialImageUrl,
      'twitter:card': SITE_CONFIG.socialImageUrl ? 'summary_large_image' : 'summary',
      'twitter:title': seo.title,
      'twitter:description': seo.description,
      'twitter:image': SITE_CONFIG.socialImageUrl,
      'google-site-verification': SITE_CONFIG.googleSiteVerification,
    };
    return { ...seo, canonicalUrl, indexable, meta, jsonLd: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) };
}

export function SeoManager({ page, serviceSlug }: SeoManagerProps) {
  useEffect(() => {
    const seo = getSeo({ page, serviceSlug });
    document.title = seo.title;
    for (const [key, value] of Object.entries(seo.meta)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!value) {
        existing?.remove();
        continue;
      }
      const element = existing ?? document.createElement('meta');
      element.setAttribute(attr, key);
      element.content = value;
      if (!existing) document.head.append(element);
    }
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (seo.canonicalUrl) {
      const canonical = existing ?? document.createElement('link');
      canonical.rel = 'canonical';
      canonical.setAttribute('href', seo.canonicalUrl);
      if (!existing) document.head.append(canonical);
    } else existing?.remove();

    const script = document.getElementById('simunel-structured-data') ?? document.createElement('script');
    script.id = 'simunel-structured-data';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = seo.jsonLd;
    if (!script.isConnected) document.head.append(script);
  }, [page, serviceSlug]);
  return null;
}

