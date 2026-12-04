export const COMPANY = {
  name: 'Simunel Africa Uganda Limited',
  industry: 'Logistics and commercial trade',
  positioning: 'International Logistics and Commercial Trade',
  description:
    'Connecting businesses with international markets through coordinated logistics and commercial trade solutions.',
  email: 'simunelafrica@gmail.com',
  phones: [
    { display: '+256 701 869 351', href: 'tel:+256701869351' },
    { display: '+256 753 546 166', href: 'tel:+256753546166' },
    { display: '+256 757 611 729', href: 'tel:+256757611729' },
  ],
  whatsapp: [
    { display: '+256 701 869 351', href: 'https://wa.me/256701869351', primary: true },
    { display: '+256 753 546 166', href: 'https://wa.me/256753546166', primary: false },
  ],
  offices: [
    { name: 'Kampala Main Office', locality: 'Kampala', country: 'Uganda', kind: 'Main office' },
    { name: 'Kyotera Branch', locality: 'Kyotera', country: 'Uganda', kind: 'Branch' },
    { name: 'Mutukula Branch', locality: 'Mutukula', country: 'Uganda', kind: 'Branch' },
    { name: 'Masaka Branch', locality: 'Masaka', country: 'Uganda', kind: 'Branch' },
    { name: 'Malaba Branch', locality: 'Malaba', country: 'Uganda', kind: 'Branch' },
  ],
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    x: '',
  },
} as const;

export const PRIMARY_WHATSAPP = COMPANY.whatsapp.find((number) => number.primary)!;
export const MAIN_OFFICE = COMPANY.offices[0];
export const BRANCHES = COMPANY.offices.slice(1);
const branchNames = BRANCHES.map((office) => office.locality);
export const BRANCH_LIST = `${branchNames.slice(0, -1).join(', ')}, and ${branchNames.at(-1)}`;

export const mailtoHref = (subject?: string) =>
  `mailto:${COMPANY.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const whatsappHref = (message?: string, secondary = false) => {
  const number = secondary ? COMPANY.whatsapp[1] : PRIMARY_WHATSAPP;
  return `${number.href}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
};

