import type { BusinessConfig } from '../types/catalog';

/**
 * Central business configuration.
 * Keep all contact info, store hours, and map links editable from this single file
 * (or hydrate it from a future admin backend).
 */
export const BUSINESS_INFO: BusinessConfig = {
  name: 'KALAMKAARI HOME DECOR',
  shortName: 'Kalamkaari',
  tagline: 'Bringing Tradition & Elegance to Your Home.',
  proprietor: 'N. Arumugam',
  parentCompany: 'A Unit of Nidhishri Traders.',
  gstin: '33CJIPA3705MIZE',
  instagramUrl:
    'https://www.instagram.com/kalamkaari_home_decor?lqvp=MWRxcmUxdTA4bnMzbA==',
  instagramHandle: '@kalamkaari_home_decor',
  sinceYear: 2020,
  phoneDisplay: '+91 98427 41858',
  phoneHref: 'tel:+919842741858',
  whatsappNumber: '919842741858',
  address: {
    line1: 'Kalamkaari Home Decor',
    landmark: 'Near Lotus Hospital',
    area: 'Kollampalayam',
    cityPostal: 'Erode - 2',
    stateCountry: 'Tamil Nadu, India',
    full: 'Kalamkaari Home Decor, Near Lotus Hospital, Kollampalayam, Erode - 2, Tamil Nadu, India.',
  },
  // Official unmodified Kalamkaari Home Decor logo
  logoUrl: '/logo.jpg',
  // Official store opening hours confirmed by the business.
  openingHours: [{ day: 'Open Daily', hours: '9:30 AM – 9:00 PM' }],
  // Official Google Maps short link provided by the business.
  // Embed URL targets the Kalamkaari Home Decors storefront listing in Kollampalayam, Erode.
  // (If you want a pixel-exact pin from your short link, paste Google Maps Share -> Embed URL here.)
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Kalamkaari+Home+Decors,+Kollampalayam,+Erode,+Tamil+Nadu+638002&output=embed',
  googleMapsSearchUrl: 'https://maps.app.goo.gl/WFmusHUBv8mDhFqz8?g_st=aw',
  copyrightYear: 2026,
};
