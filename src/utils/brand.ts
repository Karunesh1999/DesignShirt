export const BRAND_INFO = {
  name: 'Design A Print Now',
  legalName: 'Design A Print Inc.',
  tagline: 'You Design It. We Print It!',
  phone: '(843) 324-3803',
  phoneHref: 'tel:+18433243803',
  email: '4shirts@bellsouth.net',
  emailHref: 'mailto:4shirts@bellsouth.net',
  location: 'Charleston, South Carolina',
  hours: 'Mon – Fri: 10am – 5pm ET (Closed Sat – Sun)',
  about:
    'We offer top of the line, national name brand products, serving thousands of satisfied customers in all 50 states.',
  website: 'https://www.designaprintnow.com/',
  termsUrl: 'https://www.designaprintnow.com/terms-conditions/',
  privacyUrl: 'https://www.designaprintnow.com/privacy-policy/',
  logo: '/assets/logos/logo.png',
  logoWhite: '/assets/logos/logo-white.png',
  heroImage: '/assets/categories/hero-slider.jpg',
};

export function getShopHoursStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const hour = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10);
  const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
  const isOpen = isWeekday && hour >= 10 && hour < 17;
  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Closed now',
  };
}
