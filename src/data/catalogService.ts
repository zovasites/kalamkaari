import { BUSINESS_INFO } from './business';
import { GALLERY_ITEMS } from './gallery';
import { PRODUCT_CATEGORIES, SALE_PRODUCTS } from './products';
import { RENTAL_ITEMS } from './rentals';
import type {
  BusinessConfig,
  GalleryItem,
  ProductCategoryId,
  ProductCategoryMeta,
  RentalItem,
  SaleProduct,
} from '../types/catalog';

/**
 * Data access layer separating UI components from the underlying data source.
 *
 * Future Admin Dashboard Integration:
 * Replace these synchronous/static getters with async API calls to your real
 * backend (e.g., Supabase, Firebase, REST API, or headless CMS) with proper
 * authentication and role-based access control.
 *
 * No UI component needs to change when switching from local config files to a live DB.
 */
export const catalogService = {
  getBusinessInfo(): BusinessConfig {
    return BUSINESS_INFO;
  },

  getCategories(): ProductCategoryMeta[] {
    return PRODUCT_CATEGORIES;
  },

  getSaleProducts(category?: ProductCategoryId | 'all'): SaleProduct[] {
    if (!category || category === 'all') {
      return SALE_PRODUCTS;
    }
    return SALE_PRODUCTS.filter((product) => product.category === category);
  },

  getSaleProductBySlug(slug: string): SaleProduct | undefined {
    return SALE_PRODUCTS.find((product) => product.slug === slug);
  },

  getCategoryCount(category: ProductCategoryId): number {
    return SALE_PRODUCTS.filter((product) => product.category === category).length;
  },

  getRentalItems(): RentalItem[] {
    return RENTAL_ITEMS;
  },

  getGalleryItems(): GalleryItem[] {
    return GALLERY_ITEMS;
  },
};
