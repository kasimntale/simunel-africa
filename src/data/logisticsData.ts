import { LogisticsService, ServiceSlug } from '../types';

export const IMAGES = {
  heroContainer:
    'https://lh3.googleusercontent.com/aida/ALJJyrC2uvt6h4WjS3Wz8LjopDujLngk1d1NMuFqyzSin3ykgQoqMFpf5LspmzL9eDPfDKsaTE98LMqxcfwuza6GH6g0SK2fzLE2-qvTLAFEKDb7lcN2aESKP6WfWlzHgfj5tgLChCuAXujXOg0TSKTSwIMLzx1MRMx_RayU18Kam6jPOsHkbvAuWiELZm1f3SLOCH5dq7MxT7RGZNLLWFlz-_hgIFoITM2td8j_7n5jHsBGSGTp_QXKyyI2TcS9dQ',
  introContainers:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEWyH2775eLh8etKgCfSroMig-kfzWXwHBJ9ZdK2Hw7NdrGclAj8gMQP77TLbEX7JyE2_JKR4lwbj_QF56LKRqWLakSblCkOw2QVbDM2fYAeUtDXeFG-XBmihtfzS7IdFSUm8oQ0-22_ca0DShFTkZCBQP9KAJqPkuwH1SHoiWAmN_RLWkv_S-zlnZ6iMjpgpUVPee5GXTBZu1LWVIjV24A7-KcUos8Hi4vE1cqYWtKtYQR13OkZBy1AIO',
  whyChooseContainers:
    'https://lh3.googleusercontent.com/aida/ALJJyrA6psSfvvxZEuLmIcTmA7mDOyPyAItYIH4T9YFYYoR-ko6LYiqParkjm1dF18bwmzjTRsjUJZZUT_iDH-4KR86kGCwVai5e5taePYPAl161vDaUdzaeAGoHFFGy6Xg1cpYNcjeHs50BqZJNbf3xDCA1QdgFcRwC-_ZrwRI50TRvi_EfIvMitYDua7F_Gmo0PDJ9TVwQhBgZNK4CHF9qDtm7XFxxBFexdPhd0Vn7NbuIl0IOm0wm-GtvFTHGxy6ybH8',
  globalNetworkMap:
    'https://lh3.googleusercontent.com/aida/ALJJyrArYhUrrD6Ey-WtF9EydLzzfCy2g32qVeR2C8_-uf0kFDrpk2NGoFr4EpWTbATK_7aQeq841d4qLlmml6nQnQXS2GXarNCF9Xu-UpR0n3but1DDijG5pNjYA91fZQPMyLIkOqKuOZBxc8jenP2f-9JBnTCwC1jm_yb3sGZG5HnTr8b9elyW7quJ4UMaeLyAoIaWaVUsHnUd9Y5i4yMBBomOe4sgHCLkrCfCUd32fWJjMumuzHQ6i-P0ChxcaQ',
  quoteBannerPort:
    'https://lh3.googleusercontent.com/aida/ALJJyrCNLxUXk5cui-VpfGIaE_NyJ8o_GbMGKOYkxS8BUOw5G2B0_fMNQVk3dmUHTHISIcYfaQO1_13pSvtuhW_tJBzgMSVEuILFTVke8z8yPlGcliCJw9dQismibP1-fMe9rcAx2Ir72I-M7GC9ozaxMkADM9eMe9DxxxQAYYN-HdWyKWEI8PXAREXGk1Yf_ahvsJlc3YrqvsAMZclgUR7nEYqbs2YcxGrZFtxs8genudhdVIWyyvYwJ_hXjRdBGQ',
  roadFreight:
    'https://lh3.googleusercontent.com/aida/ALJJyrCfcQCdeuvhYXA7HQ8P-6vfEqUvxCj-60pVk6NzaTpWDc6DxQmRHpTqGcQElVMmUE4bA63-n4S7LH79Vb8sk8XekNSsXriEDUU4VuD3fF2bpGhM50ctw7XDNEVs3qXcLJtiT9S8TR-vM2TCbAfAMYJZ4ObCwpYx5cOD7yUJuTUd2Xoii4jZm1ApBLBqhQY_6Daqcj1VhQM_D53DO9JgmCIsxfHbZafU4e22gDlZhWCcqGbZkgGDZYC8CwSgZAxVUw',
  seaFreight:
    'https://lh3.googleusercontent.com/aida/ALJJyrDyljxQtoGEWeX6yccqWe5ra0woW2JowqIp6ePZUrlRAk1s-eC7mdESOLrWbfwh0VKweuVLTpZvVciiqdPromHqBHWtTootAntYNjN07gybhAKu53v6LohULHFpLiU_cy0NfKQDdOORZydGQ5PYWiFl6ygBNkIQqLADy3bwyO6pPZDXz_azsjkOjKkB-IzqLEd8l9IZBhKRq1-jchdbcsxocoZZ1iXU7swVaAsmoo9MVhfazk-T-33pMStmQ8m7',
  airFreight:
    'https://lh3.googleusercontent.com/aida/ALJJyrBf7tU02N7NP1L8kaXXvHalaGWKd87YdiqXkJQ885rlb_srp8RpiKtk64gb9bJhXzju4rdiY5LgCYMPBARCbhh7zOcYzhUiHi8O-YF9tcO4UOPl3Jjg43nkFwrpHg54dEshSmgQg28srp7mikhPfU2KKRuU6Uz4mXIQR1Wsowfnbil-PNEmZ3bbBL1X4QV14yaMV4KyxeIDcmH5QFYRe_a-EURgw4IJyHGF_h7TPmE81uJmWP_DakksOpz1Kf1e',
  customsClearance:
    'https://lh3.googleusercontent.com/aida/ALJJyrD4Q7lBpFU-LaMHPnA0SB1NqaOOENB40aCWJLKnq90XQkATsI8DQKFT5PHu3pmnOj3MlN0ohbk-j6IYnLf-f5l8sSam03RWLW4Y1qNzHUOfoaAmOpmpm7Gm5Qi5A-53lbo0Hg4Jk4KXPprsDAMLjP84m5Gb-f6sS7QqZvMCotk6mfEKEpMEL9Nj0T7YJ0pXHSTovopO00lMBj1xhgl_rN1ymqnAna7_PqpVwv8xdIm4X3XUt3DOgw0iOI3i-mQ7VPo2kGqB',
  importExport:
    'https://lh3.googleusercontent.com/aida/ALJJyrCpkSwY_KEX-xr4CpQYYVEfkCUy4qMJmTJbczj_0oWhipLuha3z-60uLUdX_ySlqF0yIO_HNxUgUvFmD4I3OW6ED-dUe6Mg2XuTeJQiTBr1xzIu9PDUmCfcjc3LnOMzuIzpJ4lkirKEQV7b_sq773ZF5Gz66c4Rz9WJ2IXIAQUR7QmSg7LjcGJBsPZuMHvFhULdlPEHbGwfOQX3FEhoZUlaOAGzn_r11xRYkNss1_tnIUEXwW8OGMbXykwHiPq2zyM',
  cargoHandling:
    'https://lh3.googleusercontent.com/aida/ALJJyrDiVwGV2ZznY-FNPP_dHHY1Tfk4rHs81Bd2TndhmHwEsQP-FHFwM4L5UCngKt6zc4KcGKP6tUjUa_Kp9MjlL2Gx5NQ466llIJ540Q-GfuTgFF2gcoZ7P95DvcQ31gLC0JOaubbXGkffQ7Or00S6Qk67nqDa9UTTq78Yt8Qrk27D3xAEu_lyH5fw7jIQEqlU4EigzGbcByCNXecNdirj_JeycT4DnRpqUS96-fxpGGsonQGrdF8d5F7GhFntbNTE_-5b',
};

export const SERVICES: LogisticsService[] = [
  {
    slug: 'road-freight',
    title: 'Road Freight',
    detailHeadline: 'Road Freight',
    detailHighlight: 'Overland Requirements',
    shortDesc: 'Road freight & overland transport enquiries',
    servicesPageDesc:
      'Ask about overland movement of containers and commercial cargo between origins, border points, and final destinations relevant to your business.',
    detailHeroDesc:
      'Share the route, cargo, weight, timing, and delivery requirements for a road freight availability review.',
    quoteOptionValue: 'road',
    image: IMAGES.roadFreight,
    imageAlt: 'Heavy-duty commercial freight truck hauling a shipping container',
    highlights: [
      { icon: 'local_shipping', text: 'Full-load or consolidated cargo requirements' },
      { icon: 'route', text: 'Origin, border, and destination coordination needs' },
      { icon: 'schedule', text: 'Preferred dispatch and delivery timelines' },
    ],
    includedItems: [
      {
        icon: 'local_shipping',
        title: 'FTL & Consolidated Road Cargo',
        description:
          'Provide the consignment volume, packaging, and vehicle requirements so the team can assess available options.',
      },
      {
        icon: 'route',
        title: 'Northern & Central Corridors',
        description:
          'Identify the required ports, border posts, inland locations, and delivery points for route review.',
      },
      {
        icon: 'schedule',
        title: 'Milestone & Transit Tracking',
        description:
          'Agree communication milestones and operational contacts as part of a confirmed quotation.',
      },
    ],
    relatedSlugs: ['sea-freight', 'customs-clearance'],
  },
  {
    slug: 'sea-freight',
    title: 'Sea Freight',
    detailHeadline: 'Sea Freight',
    detailHighlight: 'Sea Freight Requirements',
    shortDesc: 'FCL & LCL sea freight enquiries',
    servicesPageDesc:
      'Ask about sea freight requirements for commercial imports or exports, including container options, ports, documentation, and onward delivery.',
    detailHeroDesc:
      'Share your cargo volume, preferred ports, readiness date, and delivery requirements for a sea freight availability review.',
    quoteOptionValue: 'sea-fcl',
    image: IMAGES.seaFreight,
    imageAlt: 'Ocean container ship loaded with intermodal cargo',
    highlights: [
      { icon: 'directions_boat', text: 'FCL or LCL requirements' },
      { icon: 'anchor', text: 'Preferred origin and destination ports' },
      { icon: 'description', text: 'Shipping-document information for review' },
    ],
    includedItems: [
      {
        icon: 'directions_boat',
        title: 'FCL & LCL Container Options',
        description:
          'Provide cargo dimensions and volume to discuss full-container or consolidated shipment requirements.',
      },
      {
        icon: 'description',
        title: 'Maritime Documentation',
        description:
          'Identify the commercial and transport documents available for the team to review with your enquiry.',
      },
      {
        icon: 'local_shipping',
        title: 'Port-to-Inland Handoff',
        description:
          'Include any port release, inland transfer, or final-delivery needs when requesting a quotation.',
      },
    ],
    relatedSlugs: ['road-freight', 'customs-clearance'],
  },
  {
    slug: 'air-freight',
    title: 'Air Freight',
    detailHeadline: 'Air Freight',
    detailHighlight: 'Air Cargo Requirements',
    shortDesc: 'Time-sensitive air cargo enquiries',
    servicesPageDesc:
      'Ask about air cargo requirements for time-sensitive commercial shipments, including routing, handling, and delivery timing.',
    detailHeroDesc:
      'Share the airport route, cargo dimensions, weight, readiness date, and urgency for an air freight availability review.',
    quoteOptionValue: 'air',
    image: IMAGES.airFreight,
    imageAlt: 'Wide-body international cargo aircraft taking off',
    highlights: [
      { icon: 'flight_takeoff', text: 'Priority or standard timing requirements' },
      { icon: 'inventory_2', text: 'Airport collection and delivery requirements' },
      { icon: 'fact_check', text: 'Air waybill and clearance information for review' },
    ],
    includedItems: [
      {
        icon: 'flight_takeoff',
        title: 'Priority & Standard Uplift',
        description:
          'Provide origin, destination, weight, dimensions, and preferred timing to discuss available air cargo options.',
      },
      {
        icon: 'inventory_2',
        title: 'Airport-to-Door Transfer',
        description:
          'Identify airport collection, transfer, security, and final-delivery requirements in the quotation request.',
      },
      {
        icon: 'fact_check',
        title: 'Pre-Arrival Clearance',
        description:
          'Share available transport and customs documentation so the required support can be assessed.',
      },
    ],
    relatedSlugs: ['customs-clearance', 'import-export'],
  },
  {
    slug: 'customs-clearance',
    title: 'Customs Clearance',
    detailHeadline: 'Customs Clearance',
    detailHighlight: 'Customs Requirements',
    shortDesc: 'Customs documentation & clearance enquiries',
    servicesPageDesc:
      'Ask about customs documentation and border-processing requirements for a specific import or export consignment.',
    detailHeroDesc:
      'Share the commodity, route, origin, destination, and documents available so the team can assess the customs support required.',
    quoteOptionValue: 'customs',
    image: IMAGES.customsClearance,
    imageAlt: 'Customs and port logistics coordinator inspecting container seal',
    highlights: [
      { icon: 'assignment', text: 'Declaration and manifest requirements' },
      { icon: 'verified_user', text: 'Border and regulatory information for review' },
      { icon: 'receipt_long', text: 'Duty, tax, and permit questions' },
    ],
    includedItems: [
      {
        icon: 'assignment',
        title: 'Declarations & Manifest Review',
        description:
          'Provide commercial invoices, packing information, and commodity details for an initial requirements review.',
      },
      {
        icon: 'verified_user',
        title: 'Border & Agency Liaison',
        description:
          'Identify any known inspection, permit, or border-agency requirements for the consignment.',
      },
      {
        icon: 'receipt_long',
        title: 'Pre-Arrival Tax & Permit Filing',
        description:
          'Ask about the information needed to assess duties, taxes, permits, and pre-arrival steps.',
      },
    ],
    relatedSlugs: ['sea-freight', 'import-export'],
  },
  {
    slug: 'import-export',
    title: 'Import and Export',
    detailHeadline: 'Import & Export',
    detailHighlight: 'Trade Enquiries',
    shortDesc: 'Import, export & sourcing enquiries',
    servicesPageDesc:
      'Discuss import, export, procurement, or product-sourcing requirements between businesses in Uganda and international markets.',
    detailHeroDesc:
      'Share the product, countries involved, quantity, commercial objective, and timing for a trade enquiry review.',
    quoteOptionValue: 'import-export',
    image: IMAGES.importExport,
    imageAlt: 'International maritime port terminal with gantry cranes',
    highlights: [
      { icon: 'public', text: 'Import, export, or sourcing requirements' },
      { icon: 'handshake', text: 'Buyer, supplier, and logistics information' },
      { icon: 'folder_open', text: 'Commercial document requirements' },
    ],
    includedItems: [
      {
        icon: 'public',
        title: 'Trade Requirement Overview',
        description:
          'Explain the buyer, supplier, route, Incoterms, and delivery objective for an initial commercial review.',
      },
      {
        icon: 'handshake',
        title: 'Carrier & Supplier Alignment',
        description:
          'Provide supplier readiness, packaging, and target dates so coordination needs can be discussed.',
      },
      {
        icon: 'folder_open',
        title: 'Certificates & Trade Paperwork',
        description:
          'Identify certificates, permits, or commercial paperwork already available or still required.',
      },
    ],
    relatedSlugs: ['sea-freight', 'air-freight'],
  },
  {
    slug: 'cargo-handling',
    title: 'Cargo Handling',
    detailHeadline: 'Cargo Handling',
    detailHighlight: 'Handling Requirements',
    shortDesc: 'Cargo handling & staging enquiries',
    servicesPageDesc:
      'Ask about loading, offloading, consolidation, transloading, staging, or other cargo-handling requirements for a specific consignment.',
    detailHeroDesc:
      'Share cargo type, packaging, equipment needs, location, and timing for a cargo-handling availability review.',
    quoteOptionValue: 'cargo-handling',
    image: IMAGES.cargoHandling,
    imageAlt: 'Reach-stacker crane handling an intermodal container',
    highlights: [
      { icon: 'precision_manufacturing', text: 'Loading, offloading, or transloading needs' },
      { icon: 'warehouse', text: 'Consolidation or staging requirements' },
      { icon: 'shield', text: 'Inspection, lashing, and seal requirements' },
    ],
    includedItems: [
      {
        icon: 'precision_manufacturing',
        title: 'Stuffing & Transloading',
        description:
          'Describe the cargo, equipment, lifting, and transfer requirements for a practical availability review.',
      },
      {
        icon: 'warehouse',
        title: 'Consolidation & Staging',
        description:
          'State whether multiple suppliers, consolidation, or temporary staging is required before dispatch.',
      },
      {
        icon: 'shield',
        title: 'Lashing & Seal Verification',
        description:
          'Identify any inspection, condition-reporting, lashing, or seal requirements in the enquiry.',
      },
    ],
    relatedSlugs: ['road-freight', 'sea-freight'],
  },
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, LogisticsService> = SERVICES.reduce(
  (acc, svc) => {
    acc[svc.slug] = svc;
    return acc;
  },
  {} as Record<ServiceSlug, LogisticsService>
);

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'support_agent',
    title: 'Direct Enquiry Channels',
    description:
      'Contact the company by form, email, telephone, or two confirmed WhatsApp numbers.',
  },
  {
    icon: 'hub',
    title: 'Structured Requirements Review',
    description:
      'Share route, cargo, timing, documentation, and handling needs in one clear enquiry.',
  },
  {
    icon: 'local_shipping',
    title: 'Cross-Border Business Focus',
    description:
      'Discuss commercial cargo and trade requirements involving Uganda and other markets.',
  },
  {
    icon: 'public',
    title: 'International Trade Focus',
    description:
      'International enquiries are welcome from importers, exporters, suppliers, and commercial buyers.',
  },
];

export const OPERATING_PRINCIPLES = [
  {
    icon: 'visibility',
    title: 'Clear Communication',
    description:
      'Requirements, availability, and next steps should be explained before a customer commits.',
  },
  {
    icon: 'fact_check',
    title: 'Documentation Discipline',
    description:
      'Relevant invoices, manifests, permits, and transport documents should be identified early.',
  },
  {
    icon: 'handshake',
    title: 'Partner Alignment',
    description:
      'Any required carriers, suppliers, agents, or operators should be identified for the enquiry.',
  },
  {
    icon: 'schedule',
    title: 'Schedule Focus',
    description:
      'Preferred dates, delivery targets, and budget constraints form part of the requirements review.',
  },
];

