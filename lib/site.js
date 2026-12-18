// Business facts in one place. Fill in each TODO once the owner confirms it.
// Anything left null / false / empty is NOT claimed anywhere on the site.
export const site = {
  name: 'Glow & Glam Beauty Salon',
  url: 'https://glowandglam.net', // no trailing slash. If you use www, change this to match
  city: 'Concord',
  state: 'CA',
  street: '3523 Clayton Rd',
  zip: '94519',
  phone: '+1-925-458-8707',
  phoneDisplay: '(925) 458-8707',
  email: null, // TODO
  languages: [], // TODO: only if true, e.g. ['en', 'fa', 'ps']
  womenOnly: null, // TODO: answer text for the women-only FAQ
  bridalTrial: null, // TODO: answer text for the bridal trial FAQ
  persianPageReady: false, // true only after a native speaker has written /fa
};

// Current offer, from the December flyer. Set to null to hide it everywhere.
export const promo = {
  headline: '20% off all services',
  detail: 'For the first month of December, starting Saturday, December 12.',
};

// Online booking. Durations are starting guesses: adjust to how long each service really takes.
export const timezone = 'America/Los_Angeles';
export const booking = { stepMinutes: 30, leadHours: 2, daysAhead: 60 };
export const bookable = [
  { id: 'threading', name: 'Eyebrow Threading', minutes: 30 },
  { id: 'lamination', name: 'Brow Lamination', minutes: 60 },
  { id: 'lash-lift', name: 'Lash Lift', minutes: 60 },
  { id: 'lash-tint', name: 'Lash Tint', minutes: 30 },
  { id: 'facial', name: 'Facial Treatment', minutes: 60 },
  { id: 'skin-care', name: 'Skin Care', minutes: 60 },
  { id: 'waxing', name: 'Body Waxing (women)', minutes: 30 },
  { id: 'makeup', name: 'Makeup', minutes: 60 },
  { id: 'bridal', name: 'Bridal Makeup', minutes: 120 },
  { id: 'hair', name: 'Hairstyle & Styling', minutes: 60 },
];

export const fullAddress = [site.street, `${site.city}, ${site.state} ${site.zip ?? ''}`.trim()].filter(Boolean).join(', ');

export const cities = [
  'Concord', 'Walnut Creek', 'Pleasant Hill', 'Martinez', 'Pittsburg',
  'Antioch', 'Fremont', 'Hayward', 'San Jose',
];

export const hours = [
  { label: 'Monday – Friday', time: '9:00 AM – 6:00 PM', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  { label: 'Saturday – Sunday', time: '10:00 AM – 4:00 PM', days: ['Saturday', 'Sunday'], opens: '10:00', closes: '16:00' },
];

export const services = [
  { group: 'Brows & Lashes', photo: ['bride-veil-eye-makeup', 'Close-up of defined brows and long lashes behind a soft veil'], items: [
    ['Eyebrow Threading', 'Precise, clean brow shaping with thread.', 'threading'],
    ['Brow Lamination', 'Sets brow hairs for a fuller, groomed shape.', 'lamination'],
    ['Lash Lift', 'Lifts and curls your natural lashes.', 'lash-lift'],
    ['Lash Tint', 'Adds depth and color to your lashes.', 'lash-tint'],
  ] },
  { group: 'Skin & Waxing', photo: ['facial-treatment', 'Facial mask being applied during a facial treatment'], items: [
    ['Facial Treatments', 'Facials to refresh and care for your skin.', 'facial'],
    ['Skin Care', 'Care chosen around your skin and your goals.', 'skin-care'],
    ['Body Waxing for Women', 'Waxing services for female clients.', 'waxing'],
  ] },
  { group: 'Makeup & Hair', photo: ['makeup-artist-at-work', 'Makeup artist applying foundation to a client'], items: [
    ['Makeup', 'For parties, Eid, graduations and photos.', 'makeup'],
    ['Bridal Makeup', 'Looks for your wedding celebrations.', 'bridal'],
    ['Hairstyle & Styling', 'Styling for everyday and special occasions.', 'hair'],
  ] },
];

const languageNames = { en: 'English', fa: 'Dari/Farsi', ps: 'Pashto' };
export const languageLine = site.languages.length
  ? `We speak ${new Intl.ListFormat('en').format(site.languages.map((l) => languageNames[l]))}.`
  : null;

export const faqs = [
  ['Do you do bridal makeup?',
    'Yes. We offer bridal makeup and hairstyling, including looks for the wedding ceremony, henna night and engagement.'],
  ['Which languages do you speak?',
    languageLine ?? 'Please ask about languages when you contact us, and we will confirm before your visit.'],
  ['Do you do women-only services?',
    site.womenOnly ?? 'Our body waxing is for female clients. If you need a private or women-only appointment, please ask when booking.'],
  ['Do I need a bridal trial?',
    site.bridalTrial ?? 'Please ask us about a trial when you enquire. A trial is a good chance to agree on your look before the day.'],
];

// Page metadata helper: unique title, description, canonical and share card.
export function pageMeta(path, title, description, extra = {}) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(path === '/' && site.persianPageReady ? { languages: { en: '/', fa: '/fa', 'x-default': '/' } } : {}),
    },
    openGraph: {
      title, description, url: path, siteName: site.name, type: 'website', locale: 'en_US',
      images: [{ url: '/images/glow-and-glam-share.jpg', width: 1200, height: 630, alt: 'Glow & Glam Beauty Salon in Concord, CA' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/glow-and-glam-share.jpg'] },
    ...extra,
  };
}

export function salonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${site.url}/#salon`,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/glow-and-glam-share.jpg`,
    logo: `${site.url}/images/glow-and-glam-beauty-salon-concord-logo.webp`,
    address: {
      '@type': 'PostalAddress',
      ...(site.street && { streetAddress: site.street }),
      ...(site.zip && { postalCode: site.zip }),
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: 'US',
    },
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    ...(site.languages.length && { knowsLanguage: site.languages }),
    areaServed: cities.map((name) => ({ '@type': 'City', name: `${name}, CA` })),
    openingHoursSpecification: hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  };
}
