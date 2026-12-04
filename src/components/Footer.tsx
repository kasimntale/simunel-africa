import { BRANCH_LIST, COMPANY, MAIN_OFFICE, mailtoHref, whatsappHref } from '../config/company';
import { SERVICES } from '../data/logisticsData';
import { trackEvent } from '../services/analytics';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

interface FooterProps { onNavigate: (page: PageRoute, options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }) => void }

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (event: React.MouseEvent, page: PageRoute, options?: { hash?: string; serviceSlug?: ServiceSlug }) => { event.preventDefault(); onNavigate(page, options); };
  const socialLinks = Object.entries(COMPANY.social).filter(([, url]) => Boolean(url));

  return (
    <footer id="contact" className="rounded-t-2xl bg-charcoal text-on-charcoal pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-charcoal-border">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3"><svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect width="36" height="36" rx="8" fill="#222226" /><path d="M9 12H21L17 18H9V12Z" fill="#F5F5F7" /><path d="M15 18H27V24H15L19 18Z" fill="#F26522" /></svg><span className="font-headline text-title-lg">{COMPANY.name}</span></div>
            <p className="max-w-sm font-body text-body-sm text-charcoal-muted text-pretty">{COMPANY.description}</p>
            <a href={whatsappHref('Hello Simunel Africa Uganda Limited, I would like to discuss a business enquiry.')} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click')} className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-charcoal-border bg-charcoal-surface px-5 py-2.5 hover:border-brand-orange hover:text-brand-orange"><span className="material-symbols-outlined text-title-lg text-brand-orange" aria-hidden="true">chat</span><span className="font-label text-label-md">Chat on WhatsApp</span></a>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-3"><h3 className="font-label text-label-md">Navigation</h3><ul className="flex flex-col gap-2.5 font-body text-body-sm text-charcoal-muted">
            <li><a href="/" onClick={(e) => handleNav(e, 'home')} className="hover:text-on-charcoal">Home</a></li><li><a href="/about" onClick={(e) => handleNav(e, 'about')} className="hover:text-on-charcoal">About Us</a></li><li><a href="/services" onClick={(e) => handleNav(e, 'services')} className="hover:text-on-charcoal">Services</a></li><li><a href="/commercial-trade" onClick={(e) => handleNav(e, 'commercial-trade')} className="hover:text-on-charcoal">Commercial Trade</a></li><li><a href="/network" onClick={(e) => handleNav(e, 'network')} className="hover:text-on-charcoal">Global Network</a></li><li><a href="/quote" onClick={(e) => handleNav(e, 'quote')} className="hover:text-on-charcoal">Request a Quote</a></li>
          </ul></div>
          <div className="lg:col-span-3 flex flex-col gap-3"><h3 className="font-label text-label-md">Logistics Enquiries</h3><ul className="flex flex-col gap-2.5 font-body text-body-sm text-charcoal-muted">{SERVICES.map((service) => <li key={service.slug}><a href={`/services/${service.slug}`} onClick={(e) => handleNav(e, 'service-detail', { serviceSlug: service.slug })} className="hover:text-on-charcoal">{service.title}</a></li>)}</ul></div>
          <div className="lg:col-span-3 flex flex-col gap-3"><h3 className="font-label text-label-md">Contact Details</h3><ul className="flex flex-col gap-3 font-body text-body-sm text-charcoal-muted">
            <li className="flex items-start gap-2.5"><span className="material-symbols-outlined text-title-lg text-brand-orange" aria-hidden="true">location_on</span><span>{MAIN_OFFICE.locality}, {MAIN_OFFICE.country}<br />Branches: {BRANCH_LIST}</span></li>
            <li className="flex items-center gap-2.5"><span className="material-symbols-outlined text-title-lg text-brand-orange" aria-hidden="true">mail</span><a href={mailtoHref()} onClick={() => trackEvent('email_click')} className="break-all hover:text-on-charcoal">{COMPANY.email}</a></li>
            {COMPANY.phones.map((phone) => <li key={phone.href} className="flex items-center gap-2.5"><span className="material-symbols-outlined text-title-lg text-brand-orange" aria-hidden="true">call</span><a href={phone.href} onClick={() => trackEvent('telephone_click')} className="hover:text-on-charcoal">{phone.display}</a></li>)}
          </ul></div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-charcoal-muted"><p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p><div className="flex flex-wrap items-center justify-center gap-6"><a href="/privacy" onClick={(e) => handleNav(e, 'privacy')} className="hover:text-on-charcoal">Privacy Policy</a><a href="/contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-on-charcoal">Contact</a>{socialLinks.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="capitalize hover:text-on-charcoal">{name}</a>)}</div></div>
      </div>
    </footer>
  );
}
