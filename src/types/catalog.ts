export type ProductCategoryId =
  | 'material'
  | 'wooden'
  | 'decorative'
  | 'traditional';

export type RentalAvailabilityStatus =
  | 'available'
  | 'on_request'
  | 'currently_booked'
  | 'unconfigured';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductGalleryImage {
  url: string;
  alt: string;
  label?: string;
}

/**
 * Sale product record.
 * Price, stock quantity, availability, and specifications are intentionally
 * optional / null by default so real business data can be populated via a
 * future admin backend without inventing placeholder numbers.
 */
export interface SaleProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryId;
  shortDescription: string;
  longDescription?: string;
  imageUrl: string;
  imageAlt: string;
  /** Optional display fit for tall or full-silhouette product photography. */
  imageFit?: 'cover' | 'contain';
  /** Optional additional photos displayed inside the Details modal gallery. */
  galleryImages?: ProductGalleryImage[];
  featured?: boolean;
  /** Configurable via future admin panel — leave undefined when not set. */
  price?: number | null;
  /** Configurable via future admin panel — leave undefined when not set. */
  currency?: string;
  /** Configurable via future admin panel — leave undefined when not set. */
  inStock?: boolean | null;
  /** Configurable via future admin panel — leave undefined when not set. */
  stockQuantity?: number | null;
  /** Configurable via future admin panel — leave empty until confirmed. */
  specifications?: ProductSpecification[];
  /** Custom metadata / tags for search and filtering. */
  tags?: string[];
  updatedAt?: string;
}

export interface ProductCategoryMeta {
  id: ProductCategoryId;
  code: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  coverImage: string;
}

/**
 * Rental collection item record.
 * Rental prices are strictly omitted unless explicitly configured by the business.
 */
export interface RentalItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  occasions: string[];
  imageUrl: string;
  imageAlt: string;
  /** Optional multiple images cycled automatically inside the rental card. */
  galleryImages?: ProductGalleryImage[];
  /** Optional showcase video displayed in the rental card and modal. */
  videoUrl?: string;
  /** Configurable via future admin panel. */
  availabilityStatus: RentalAvailabilityStatus;
  /** Configurable optional note (e.g. seasonal notice). */
  availabilityNote?: string;
  /** Strictly optional — leave null/undefined unless supplied by business. */
  rentalPrice?: number | null;
  updatedAt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface OpeningHourRow {
  day: string;
  hours: string;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  proprietor: string;
  parentCompany: string;
  /** Official GSTIN registration number (configurable). */
  gstin?: string;
  /** Official Instagram profile URL & handle (configurable). */
  instagramUrl?: string;
  instagramHandle?: string;
  sinceYear: number;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  address: {
    line1: string;
    landmark: string;
    area: string;
    cityPostal: string;
    stateCountry: string;
    full: string;
  };
  /**
   * Drop the official unmodified logo at `public/logo.png`.
   * Components automatically render it at original proportions and colors.
   */
  logoUrl: string;
  /** Configurable opening hours — leave empty array to avoid inventing hours. */
  openingHours: OpeningHourRow[];
  /** Configurable exact Google Maps embed URL — verify location before publishing. */
  googleMapsEmbedUrl: string;
  googleMapsSearchUrl: string;
  copyrightYear: number;
}
