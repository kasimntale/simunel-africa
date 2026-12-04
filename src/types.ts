export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'commercial-trade'
  | 'network'
  | 'contact'
  | 'quote'
  | 'privacy'
  | 'not-found';

export type ServiceSlug =
  | 'road-freight'
  | 'sea-freight'
  | 'air-freight'
  | 'customs-clearance'
  | 'import-export'
  | 'cargo-handling';

export interface ServiceScopeItem {
  icon: string;
  title: string;
  description: string;
}

export interface LogisticsService {
  slug: ServiceSlug;
  title: string;
  detailHeadline: string;
  detailHighlight: string;
  shortDesc: string;
  servicesPageDesc: string;
  detailHeroDesc: string;
  quoteOptionValue: string;
  image: string;
  imageAlt: string;
  highlights: { icon: string; text: string }[];
  includedItems: ServiceScopeItem[];
  relatedSlugs: [ServiceSlug, ServiceSlug];
}

export interface QuotePrefill {
  origin?: string;
  destination?: string;
  cargoMode?: string;
}
