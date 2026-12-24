import { Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { catalogService } from '../data/catalogService';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { LotusDivider } from './HeritageMotifs';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

export function Footer() {
  const categories = catalogService.getCategories();
  const rentals = catalogService.getRentalItems();

  return (
    <footer className="relative bg-heritage-ivory bg-lotus-subtle text-black overflow-hidden border-t border-heritage-gold/40">
      {/* Top ornamental gold stripe */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            'linear-gradient(90deg, #D99A20, #F7DF9E, #D99A20)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-28 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5 min-w-0">
            <BrandLogo tone="dark" size="lg" />
            <p className="font-serif italic text-lg text-black font-medium">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-sm text-black/85 leading-relaxed max-w-sm">
              Bringing carefully curated traditional and contemporary home decor, sacred pooja accents, and celebration rental collections to Erode since {BUSINESS_INFO.sinceYear}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <WhatsAppIconButton
                href={buildGeneralWhatsAppUrl()}
                size="sm"
                variant="gold"
                ariaLabel="Chat with Kalamkaari Home Decor on WhatsApp"
              >
                WhatsApp Us
              </WhatsAppIconButton>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Kalamkaari Home Decor"
                className="w-9 h-9 rounded-full border border-heritage-gold bg-white flex items-center justify-center text-black hover:bg-heritage-gold hover:text-black transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4" />
              </a>
              {BUSINESS_INFO.instagramUrl && (
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Kalamkaari Home Decor on Instagram"
                  className="w-9 h-9 rounded-full border border-heritage-gold bg-white flex items-center justify-center text-black hover:bg-heritage-gold hover:text-black transition-colors shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-black tracking-wide">
              Quick Links
            </h3>
            <div className="h-px w-10 bg-heritage-gold my-3" />
            <ul className="space-y-2.5 text-sm text-black/85">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Products', href: '#products' },
                { label: 'Rental Collection', href: '#rentals' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-heritage-maroon transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-black tracking-wide">
              Collections
            </h3>
            <div className="h-px w-10 bg-heritage-gold my-3" />
            <ul className="space-y-2.5 text-sm text-black/85">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="hover:text-heritage-maroon transition-colors font-medium"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Rental Collection */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-black tracking-wide">
              Rentals
            </h3>
            <div className="h-px w-10 bg-heritage-gold my-3" />
            <ul className="space-y-2.5 text-sm text-black/85">
              {rentals.map((item) => (
                <li key={item.id}>
                  <a
                    href="#rentals"
                    className="hover:text-heritage-maroon transition-colors font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2 min-w-0">
            <h3 className="font-serif text-xl font-semibold text-black tracking-wide">
              Visit Us
            </h3>
            <div className="h-px w-10 bg-heritage-gold my-3" />
            <div className="space-y-3 text-xs leading-relaxed text-black/85">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-heritage-gold-dark mt-0.5 flex-shrink-0" />
                <a
                  href={BUSINESS_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-heritage-maroon transition-colors"
                >
                  {BUSINESS_INFO.address.landmark}, {BUSINESS_INFO.address.area},{' '}
                  {BUSINESS_INFO.address.cityPostal}, {BUSINESS_INFO.address.stateCountry}.
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-heritage-gold-dark flex-shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-heritage-maroon font-semibold text-black"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              {BUSINESS_INFO.instagramUrl && (
                <p className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-heritage-gold-dark flex-shrink-0" />
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-heritage-maroon font-semibold text-black"
                  >
                    {BUSINESS_INFO.instagramHandle ?? 'Instagram'}
                  </a>
                </p>
              )}
              <p className="text-black font-medium">
                Proprietor: {BUSINESS_INFO.proprietor}
              </p>
              {BUSINESS_INFO.gstin && (
                <p className="text-black font-medium">
                  GSTIN:{' '}
                  <span className="font-mono tracking-wide font-semibold">
                    {BUSINESS_INFO.gstin}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        <LotusDivider tone="gold" className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-black sm:pr-44">
          <p className="text-center sm:text-left font-medium">
            &copy; {BUSINESS_INFO.copyrightYear} Kalamkaari Home Decor. All Rights Reserved.
          </p>
          <p className="text-center sm:text-right font-semibold tracking-wider uppercase text-black">
            {BUSINESS_INFO.parentCompany}
          </p>
        </div>
      </div>
    </footer>
  );
}
