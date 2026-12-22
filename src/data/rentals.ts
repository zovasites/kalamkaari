import type { RentalAvailabilityStatus, RentalItem } from '../types/catalog';

export const RENTAL_STATUS_META: Record<
  RentalAvailabilityStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  available: {
    label: 'Available for Booking',
    badgeClass: 'bg-emerald-950/70 text-emerald-200 border-emerald-400/40',
    dotClass: 'bg-emerald-400',
  },
  on_request: {
    label: 'Confirm Availability',
    badgeClass: 'bg-amber-950/60 text-heritage-gold-pale border-heritage-gold/45',
    dotClass: 'bg-heritage-gold-light',
  },
  currently_booked: {
    label: 'Currently Booked',
    badgeClass: 'bg-red-950/70 text-red-200 border-red-400/40',
    dotClass: 'bg-red-400',
  },
  unconfigured: {
    label: 'Enquire for Availability',
    badgeClass: 'bg-white/10 text-heritage-ivory border-white/25',
    dotClass: 'bg-heritage-gold',
  },
};

/**
 * Rental collections offered separately from sale products.
 * IMPORTANT: No rental prices are displayed unless explicitly provided by the business.
 * Status is intentionally set to `on_request` so visitors confirm real-time dates via WhatsApp.
 */
export const RENTAL_ITEMS: RentalItem[] = [
  {
    id: 'rent-plate-decor',
    slug: 'plate-decor-rental',
    name: 'Plate Decor',
    shortDescription:
      'Decorative presentation and display plates curated to elevate wedding stages, receptions, and festive setups.',
    occasions: ['Weddings', 'Engagements', 'Housewarmings'],
    imageUrl: '/images/rental-plate-decor-1.jpg',
    imageAlt: 'Red velvet and gold-bordered decorative wedding ritual plate available for event rental',
    galleryImages: [
      {
        url: '/images/rental-plate-decor-1.jpg',
        alt: 'Red velvet and gold-bordered decorative wedding ritual plate available for event rental',
        label: 'Velvet & Gold Ritual Plate',
      },
      {
        url: '/images/rental-plate-decor-2.jpg',
        alt: 'Ornate silver scalloped seer plate styled with betel leaves, bangles, kumkum, and jasmine flowers',
        label: 'Floral Silver Seer Plate',
      },
      {
        url: '/images/rental-plate-decor-3.jpg',
        alt: 'Multi-tier golden kalash plate decoration styled with marigold flowers and glowing diyas',
        label: 'Tiered Kalash Plate Decor',
      },
    ],
    availabilityStatus: 'on_request',
  },
  {
    id: 'rent-marriage-seer-plate',
    slug: 'marriage-seer-plate-decor-rental',
    name: 'Brass Seer Plate Decor',
    shortDescription:
      'Ornate South Indian brass marriage seer varisai decorative plates adorned with heritage styling for auspicious wedding ceremonies.',
    occasions: ['Marriage Ceremonies', 'Seer Varisai', 'Betrothal'],
    imageUrl: '/images/decor-brass-seer-plate.jpg',
    imageAlt: 'Ornate brass marriage seer plate decor sets available for wedding rental',
    videoUrl: '/videos/brass-seer-plate.mp4',
    availabilityStatus: 'on_request',
  },
  {
    id: 'rent-german-silver-seer-plate',
    slug: 'german-silver-seer-plate-decor-rental',
    name: 'German Silver Seer Plate Decor',
    shortDescription:
      'Elegant embossed German silver seer varisai decorative plates curated for South Indian weddings, engagements, and festive presentations.',
    occasions: ['Marriage Ceremonies', 'Seer Varisai', 'Engagements'],
    imageUrl: '/images/decor-german-silver-seer-plate.jpg',
    imageAlt: 'Embossed German silver seer plate decor sets available for wedding rental',
    videoUrl: '/videos/german-silver-seer-plate.mp4',
    availabilityStatus: 'on_request',
  },
  {
    id: 'rent-brass-collections',
    slug: 'brass-collections-rental',
    name: 'Brass Collections',
    shortDescription:
      'Traditional gleaming brass lamps, urli bowls, and ceremonial accents creating a warm royal glow for celebrations.',
    occasions: ['Weddings', 'Temple Functions', 'Festive Events'],
    imageUrl: '/images/mat-brass.jpg',
    imageAlt: 'Traditional brass urli bowls and lamps available for event rental',
    availabilityStatus: 'on_request',
  },
  {
    id: 'rent-bronze-collections',
    slug: 'bronze-collections-rental',
    name: 'Bronze Collections',
    shortDescription:
      'Heirloom bronze vessels and classic sculptural accents bringing authentic South Indian grandeur to special gatherings.',
    occasions: ['Traditional Weddings', 'Cultural Events', 'Receptions'],
    imageUrl: '/images/mat-bronze-copper.jpg',
    imageAlt: 'Heritage bronze vessels and decorative accents available for rental',
    availabilityStatus: 'on_request',
  },
  {
    id: 'rent-metal-collections',
    slug: 'metal-collections-rental',
    name: 'Metal Collections',
    shortDescription:
      'Refined decorative metal pieces suited for backdrop styling, grand entrances, and contemporary celebration themes.',
    occasions: ['Receptions', 'Milestone Parties', 'Stage Styling'],
    imageUrl: '/images/rental-wedding.jpg',
    imageAlt: 'Decorative antique gold metal pieces available for celebration rental',
    availabilityStatus: 'on_request',
  },
];
