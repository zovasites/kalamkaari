# Kalamkaari Home Decor — Maintenance & Future Admin Architecture

This project intentionally separates **business data & catalog records** from **UI components** so that products, rentals, gallery imagery, and store details can be managed dynamically when a real backend is connected.

> **Important:** No fake admin login or simulated client-side CRUD panel is included. When adding an admin dashboard, connect it to a real backend with authentication (e.g., Supabase, Firebase, or a Node/Express + PostgreSQL API).

## 1. Official Brand Logo & Photography

- **Official Logo:** The exact, unmodified Kalamkaari Home Decor logo is stored at `public/logo.jpg`.
  - It is rendered in the navigation bar, loading screen, footer, and favicon while preserving original proportions and colors via `src/components/BrandLogo.tsx`.
- **Product & Gallery Photography:** All current editorial photographs live in `public/images/`. To replace any photo with your real store photography, overwrite the file or update the `imageUrl` field inside `src/data/products.ts`, `src/data/rentals.ts`, or `src/data/gallery.ts`.

## 2. Editable Configuration Files

| File | Purpose |
| --- | --- |
| `src/data/business.ts` | Business name, proprietor, phone/WhatsApp, address, configurable `openingHours`, and Google Maps embed URL (verify exact shop pin before publishing). |
| `src/data/products.ts` | Sale product categories (A–D) and all 31 product records. `price`, `inStock`, `stockQuantity`, and `specifications` are optional/unset so nothing is invented. |
| `src/data/rentals.ts` | Separate rental collection (5 items). `availabilityStatus` supports `'available'`, `'on_request'`, `'currently_booked'`, and `'unconfigured'`. `rentalPrice` is omitted unless explicitly set. |
| `src/data/gallery.ts` | Editorial masonry gallery entries and captions. |
| `src/data/catalogService.ts` | Single data-access boundary used by UI components. |
| `src/types/catalog.ts` | Shared TypeScript interfaces matching the recommended database schema. |

## 3. Recommended Backend Schema (for Future Admin Dashboard)

- **`business_settings`**: singleton row matching `BusinessConfig` (`name`, `tagline`, `proprietor`, `phone_display`, `whatsapp_number`, `address`, `opening_hours` JSON, `google_maps_embed_url`, `logo_url`).
- **`product_categories`**: `id`, `code`, `name`, `short_label`, `subtitle`, `description`, `cover_image`, `sort_order`.
- **`products`** (for sale): `id`, `slug`, `name`, `category_id`, `short_description`, `long_description`, `image_url`, `image_alt`, `featured`, `price` (nullable), `currency`, `in_stock` (nullable), `stock_quantity` (nullable), `specifications` (JSONB), `tags` (text[]), `updated_at`.
- **`rental_items`**: `id`, `slug`, `name`, `short_description`, `occasions` (text[]), `image_url`, `image_alt`, `availability_status`, `availability_note`, `rental_price` (nullable), `updated_at`.
- **`gallery_items`**: `id`, `title`, `category`, `caption`, `image_url`, `image_alt`, `aspect`, `sort_order`.

When migrating to a live backend, replace the synchronous getters in `src/data/catalogService.ts` with authenticated admin mutations + public read queries (or SWR/React Query hooks).
