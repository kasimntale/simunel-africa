import { useState } from 'react';
import { COMPANY } from '../config/company';
import { PageRoute, QuotePrefill, ServiceSlug } from '../types';

const [brandName, legalSuffix] = COMPANY.name.split(/ (?=Uganda Limited$)/);

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (
    page: PageRoute,
    options?: { hash?: string; serviceSlug?: ServiceSlug; prefill?: QuotePrefill }
  ) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent,
    page: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page, { hash });
  };

  const navItems: { label: string; page: PageRoute; activePages: PageRoute[] }[] = [
    { label: 'Home', page: 'home', activePages: ['home'] },
    { label: 'About Us', page: 'about', activePages: ['about'] },
    { label: 'Services', page: 'services', activePages: ['services', 'service-detail'] },
    { label: 'Commercial Trade', page: 'commercial-trade', activePages: ['commercial-trade'] },
    { label: 'Global Network', page: 'network', activePages: ['network'] },
    { label: 'Contact', page: 'contact', activePages: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant">
      <div className="mx-auto max-w-7xl px-page-margin">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="/"
            aria-label={COMPANY.name}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#161618" />
              <path d="M9 12H21L17 18H9V12Z" fill="#F5F5F7" />
              <path d="M15 18H27V24H15L19 18Z" fill="#F26522" />
            </svg>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg leading-none text-light-on-surface tracking-tight uppercase whitespace-nowrap">
                {brandName}{' '}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tracking-widest uppercase whitespace-nowrap">
                {legalSuffix}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = item.activePages.includes(currentPage);
              return (
                <a
                  key={item.page}
                  href={`/${item.page === 'home' ? '' : item.page}`}
                  onClick={(e) => handleLinkClick(e, item.page)}
                  className={`font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    isActive
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/quote"
              onClick={(e) => handleLinkClick(e, 'quote')}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-brand-orange hover:text-on-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-label text-label-lg">Request a Quote</span>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-light-outline-variant py-4">
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = item.activePages.includes(currentPage);
                return (
                  <a
                    key={item.page}
                    href={`/${item.page === 'home' ? '' : item.page}`}
                    onClick={(e) => handleLinkClick(e, item.page)}
                    className={`font-label text-label-lg py-2 ${
                      isActive ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/quote"
                onClick={(e) => handleLinkClick(e, 'quote')}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-light-primary px-6 py-3 text-light-on-primary"
              >
                <span className="font-label text-label-lg">Request a Quote</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
