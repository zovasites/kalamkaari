import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, Phone, RefreshCw, ShieldCheck, Tag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { catalogService } from '../data/catalogService';
import type { ProductGalleryImage, SaleProduct } from '../types/catalog';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { CornerFlourish } from './HeritageMotifs';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

interface ProductDetailModalProps {
  product: SaleProduct | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images: ProductGalleryImage[] = useMemo(() => {
    if (!product) return [];
    if (product.galleryImages && product.galleryImages.length > 0) {
      return product.galleryImages;
    }
    return [{ url: product.imageUrl, alt: product.imageAlt }];
  }, [product]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveImageIndex((prev) => (prev + 1) % images.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose, images.length]);

  const category = product
    ? catalogService.getCategories().find((c) => c.id === product.category)
    : undefined;

  const isBrassProduct = product
    ? product.name.toLowerCase().includes('brass') ||
      Boolean(product.tags?.some((t) => t.toLowerCase().includes('brass')))
    : false;

  const currentImage = images[activeImageIndex] ?? images[0];

  return (
    <AnimatePresence>
      {product && currentImage && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-heritage-green-dark/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90svh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-heritage-ivory border border-heritage-gold/45 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <CornerFlourish position="tl" className="hidden sm:block" />
            <CornerFlourish position="br" className="hidden sm:block" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="fixed sm:absolute top-5 right-5 sm:top-4 sm:right-4 z-30 w-10 h-10 rounded-full bg-heritage-cream/95 border border-heritage-gold/45 text-heritage-green-dark flex items-center justify-center shadow-md hover:bg-heritage-green hover:text-heritage-ivory transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Side (supports multi-photo carousel) */}
            <div className="md:col-span-6 relative bg-heritage-ivory-warm flex flex-col justify-between min-w-0">
              <div className="relative h-[270px] sm:h-[340px] md:h-auto md:flex-1 md:min-h-[400px] overflow-hidden bg-heritage-ivory-warm">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage.url}
                    src={currentImage.url}
                    alt={currentImage.alt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className={`w-full h-full aspect-[4/3] md:aspect-auto absolute inset-0 ${
                      product.imageFit === 'contain' ? 'object-contain bg-[#EFE6D8]' : 'object-cover'
                    }`}
                  />
                </AnimatePresence>

                {category && (
                  <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-heritage-green-dark/85 backdrop-blur-sm border border-heritage-gold/45 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-gold-pale">
                    <Tag className="w-3 h-3" />
                    {category.shortLabel}
                  </span>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)
                      }
                      aria-label="Previous product image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-heritage-green-dark/80 border border-heritage-gold/50 text-heritage-ivory flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-green-dark transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev + 1) % images.length)
                      }
                      aria-label="Next product image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-heritage-green-dark/80 border border-heritage-gold/50 text-heritage-ivory flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-green-dark transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    {currentImage.label && (
                      <div className="absolute bottom-3 left-3 right-3 z-10">
                        <span className="inline-block rounded-full bg-heritage-green-dark/80 backdrop-blur-sm border border-heritage-gold/35 px-3 py-1 text-[11px] font-medium text-heritage-ivory">
                          {currentImage.label} ({activeImageIndex + 1}/{images.length})
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Thumbnail strip when product has multiple photos */}
              {images.length > 1 && (
                <div className="flex flex-nowrap items-center gap-2.5 p-3 bg-heritage-cream border-t border-heritage-gold/25 overflow-x-auto overscroll-x-contain">
                  {images.map((img, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`View photo ${idx + 1}${img.label ? `: ${img.label}` : ''}`}
                        className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                          isActive
                            ? 'border-heritage-green shadow-sm scale-[1.03]'
                            : 'border-heritage-gold/30 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Content Side */}
            <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-maroon">
                  {category ? `${category.code}. ${category.name}` : 'Collection'}
                </p>
                <h3
                  id="product-modal-title"
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-heritage-green-dark mt-2 leading-tight break-words"
                >
                  {product.name}
                </h3>

                <div className="h-px w-16 bg-gold-gradient my-4" />

                <p className="text-sm sm:text-base text-heritage-brown/90 leading-relaxed">
                  {product.longDescription ?? product.shortDescription}
                </p>

                {/* Configurable Metadata Panel (no invented prices or stock) */}
                <div className="mt-6 rounded-2xl border border-heritage-gold/30 bg-heritage-cream p-4 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5 text-heritage-brown">
                    <Info className="w-4 h-4 text-heritage-gold-dark mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-heritage-green-dark text-xs uppercase tracking-[0.14em]">
                        Pricing &amp; Availability
                      </p>
                      <p className="text-xs text-heritage-brown/80 mt-0.5 leading-relaxed">
                        {typeof product.price === 'number'
                          ? `${product.currency ?? '₹'}${product.price.toLocaleString('en-IN')}`
                          : 'Available on enquiry — prices, sizes, designs, and current stock are shared directly by our store team.'}
                      </p>
                    </div>
                  </div>

                  {isBrassProduct && (
                    <div className="pt-2.5 border-t border-heritage-gold/20 flex items-start gap-2.5 text-heritage-brown">
                      <RefreshCw className="w-4 h-4 text-heritage-green mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-heritage-green-dark text-xs uppercase tracking-[0.14em]">
                          Brass Exchange Available
                        </p>
                        <p className="text-xs text-heritage-brown/80 mt-0.5 leading-relaxed">
                          Exchange available for all brass products in any condition.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-2.5 border-t border-heritage-gold/20 flex items-start gap-2.5 text-heritage-brown">
                    <ShieldCheck className="w-4 h-4 text-heritage-maroon mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-heritage-green-dark text-xs uppercase tracking-[0.14em]">
                        100% Replacement &amp; Service
                      </p>
                      <p className="text-xs text-heritage-brown/80 mt-0.5 leading-relaxed">
                        Replacement and service 100% assured in case any product is damaged during delivery.
                      </p>
                    </div>
                  </div>

                  {product.specifications && product.specifications.length > 0 && (
                    <dl className="pt-2.5 border-t border-heritage-gold/20 space-y-1.5">
                      {product.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-4 text-xs">
                          <dt className="text-heritage-brown/70">{spec.label}</dt>
                          <dd className="font-medium text-heritage-green-dark text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                {product.tags && product.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-heritage-gold/30 bg-heritage-ivory-warm px-2.5 py-0.5 text-[11px] capitalize text-heritage-brown/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5 pt-2">
                <WhatsAppIconButton
                  href={buildProductWhatsAppUrl(product.name)}
                  size="md"
                  variant="green"
                  fullWidth
                >
                  Enquire on WhatsApp
                </WhatsAppIconButton>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-heritage-gold/55 px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-heritage-green-dark hover:bg-heritage-gold/10 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-heritage-maroon" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
