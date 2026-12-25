import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, Flame, Images, Layers, LayoutGrid, RefreshCw, Search, ShieldCheck, SlidersHorizontal, Sparkles, Trees, X } from 'lucide-react';
import { catalogService } from '../data/catalogService';
import type { ProductCategoryId, SaleProduct } from '../types/catalog';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { SectionHeading } from './MotionPrimitives';
import { ProductDetailModal } from './ProductDetailModal';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

type FilterId = 'all' | ProductCategoryId;

export function ProductsSection() {
  const categories = catalogService.getCategories();
  const allProducts = catalogService.getSaleProducts();
  const prefersReduced = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<SaleProduct | null>(null);
  const [slideTick, setSlideTick] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideTick((prev) => prev + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  useEffect(() => {
    const onFilterEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ category?: FilterId; query?: string }>).detail;
      if (!detail) return;
      setActiveFilter(detail.category ?? 'all');
      setSearchQuery(detail.query ?? '');
    };
    window.addEventListener('kalamkaari:filter', onFilterEvent);
    return () => window.removeEventListener('kalamkaari:filter', onFilterEvent);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allProducts.filter((product) => {
      const matchesCategory = activeFilter === 'all' || product.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.tags?.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [allProducts, activeFilter, searchQuery]);

  const activeCategoryMeta = categories.find((c) => c.id === activeFilter);

  const categoryLabelMap = useMemo(() => {
    const map = new Map<ProductCategoryId, string>();
    categories.forEach((c) => map.set(c.id, c.shortLabel));
    return map;
  }, [categories]);

  return (
    <section
      id="products"
      className="relative py-20 sm:py-28 bg-heritage-cream overflow-hidden"
    >
      {/* Subtle decorative top border */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(217,154,32,0.55), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Catalogue For Sale"
          title="Our Signature Collections"
          subtitle="Explore our exclusive collection of 1000+ traditional and contemporary home decor pieces. Prices, designs, and availability are shared directly upon enquiry."
        />

        {/* Filter Bar & Search */}
        <div className="mt-12 space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-semibold tracking-wider uppercase transition-all duration-300 border ${
                activeFilter === 'all'
                  ? 'bg-heritage-green text-heritage-ivory border-heritage-green shadow-green-glow'
                  : 'bg-heritage-ivory text-heritage-brown border-heritage-gold/35 hover:border-heritage-gold hover:text-heritage-green hover:shadow-[0_0_16px_-4px_rgba(217,154,32,0.45)]'
              }`}
            >
              <LayoutGrid
                className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 ${
                  activeFilter === 'all' ? 'text-heritage-gold-light' : 'text-heritage-gold-dark'
                }`}
              />
              All Collections
            </button>

            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              const CatIcon =
                cat.id === 'material'
                  ? Layers
                  : cat.id === 'wooden'
                  ? Trees
                  : cat.id === 'decorative'
                  ? Sparkles
                  : Flame;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-semibold tracking-wider uppercase transition-all duration-300 border ${
                    isActive
                      ? 'bg-heritage-green text-heritage-ivory border-heritage-green shadow-green-glow'
                      : 'bg-heritage-ivory text-heritage-brown border-heritage-gold/35 hover:border-heritage-gold hover:text-heritage-green hover:shadow-[0_0_16px_-4px_rgba(217,154,32,0.45)]'
                  }`}
                >
                  <CatIcon
                    className={`w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-heritage-gold-light' : 'text-heritage-gold-dark'
                    }`}
                  />
                  <span>
                    <span className="hidden sm:inline opacity-75 mr-1">{cat.code}.</span>
                    {cat.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search input & active category description */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 max-w-5xl mx-auto">
            <div className="text-center sm:text-left">
              {activeCategoryMeta ? (
                <p className="text-sm text-heritage-brown/85">
                  <span className="font-serif text-lg font-semibold text-heritage-green-dark">
                    {activeCategoryMeta.code}. {activeCategoryMeta.name}
                  </span>{' '}
                  &mdash; {activeCategoryMeta.subtitle}
                </p>
              ) : (
                <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-heritage-brown/75">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-heritage-gold-dark" />
                  1000+ Unique Home Decor Products
                </p>
              )}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-heritage-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="products-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brass, teak, pooja..."
                aria-label="Search product categories"
                className="w-full rounded-full border border-heritage-gold/40 bg-heritage-ivory pl-10 pr-9 py-2 text-sm text-heritage-brown-dark placeholder:text-heritage-brown/50 focus:border-heritage-green focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-heritage-brown/60 hover:text-heritage-maroon"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Customer Guarantee Strip */}
        <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 rounded-2xl border border-heritage-gold/40 bg-heritage-ivory px-4 py-3 shadow-sm">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-heritage-green/10 text-heritage-green-dark">
              <RefreshCw className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-[13px] text-heritage-brown leading-snug">
              <span className="font-semibold text-heritage-green-dark">Brass Exchange:</span>{' '}
              Exchange available for all brass products in any condition.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-heritage-gold/40 bg-heritage-ivory px-4 py-3 shadow-sm">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-heritage-maroon/10 text-heritage-maroon">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <p className="text-xs sm:text-[13px] text-heritage-brown leading-snug">
              <span className="font-semibold text-heritage-green-dark">Safe Delivery Promise:</span>{' '}
              Replacement &amp; service 100% assured if any product is damaged during delivery.
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout={!prefersReduced}
            className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.article
                  key={product.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.03, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-heritage-gold/25 bg-heritage-ivory shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-heritage-gold/65 hover:shadow-heritage"
                >
                  {/* Image container */}
                  <div
                    className={`relative aspect-[4/3] overflow-hidden cursor-pointer ${
                      product.imageFit === 'contain' ? 'bg-[#EFE6D8]' : 'bg-heritage-green-dark/10'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.galleryImages && product.galleryImages.length > 1 ? (
                      <>
                        {(() => {
                          const gallery = product.galleryImages;
                          const activeIdx = slideTick % gallery.length;
                          const activeImg = gallery[activeIdx];
                          return (
                            <>
                              <AnimatePresence mode="sync" initial={false}>
                                <motion.img
                                  key={`${product.id}-${activeIdx}`}
                                  src={activeImg.url}
                                  alt={activeImg.alt}
                                  loading="lazy"
                                  initial={prefersReduced ? false : { opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={prefersReduced ? undefined : { opacity: 0 }}
                                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                                  className={`absolute inset-0 h-full w-full transition-transform duration-700 ${
                                    product.imageFit === 'contain'
                                      ? 'object-contain group-hover:scale-105'
                                      : 'object-cover group-hover:scale-110'
                                  }`}
                                />
                              </AnimatePresence>

                              {/* Subtle slide dots for multi-photo cards */}
                              <div
                                className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-full bg-heritage-green-dark/65 backdrop-blur-sm px-2 py-1 pointer-events-none"
                                aria-hidden="true"
                              >
                                {gallery.map((_, dotIdx) => (
                                  <span
                                    key={dotIdx}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                      dotIdx === activeIdx
                                        ? 'w-3.5 bg-heritage-gold-pale'
                                        : 'w-1.5 bg-heritage-ivory/45'
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          );
                        })()}
                      </>
                    ) : (
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-700 ${
                          product.imageFit === 'contain'
                            ? 'object-contain group-hover:scale-105'
                            : 'object-cover group-hover:scale-110'
                        }`}
                      />
                    )}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 40%, rgba(4, 34, 17, 0.55) 100%)',
                      }}
                    />

                    {/* Category pill */}
                    <span className="absolute top-3 left-3 rounded-full bg-heritage-green-dark/80 backdrop-blur-sm border border-heritage-gold/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-heritage-gold-pale">
                      {categoryLabelMap.get(product.category)}
                    </span>

                    {/* Featured / multi-photo badges */}
                    <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                      {product.featured && (
                        <span className="rounded-full bg-heritage-maroon/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-heritage-ivory">
                          Popular
                        </span>
                      )}
                      {product.galleryImages && product.galleryImages.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-heritage-green-dark/85 backdrop-blur-sm border border-heritage-gold/45 px-2 py-0.5 text-[10px] font-semibold text-heritage-gold-pale">
                          <Images className="w-3 h-3" />
                          {product.galleryImages.length} Photos
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5 min-w-0">
                    <h3 className="font-serif text-[1.32rem] sm:text-[1.4rem] font-semibold text-heritage-green-dark leading-snug break-words group-hover:text-heritage-green transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-heritage-brown/85 leading-relaxed line-clamp-3 flex-1">
                      {product.shortDescription}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-heritage-gold/20 flex items-center justify-between gap-2 text-[11px] text-heritage-brown/70">
                      <span className="min-w-0 truncate">
                        {typeof product.price === 'number'
                          ? `${product.currency ?? '₹'}${product.price.toLocaleString('en-IN')}`
                          : 'Price on Enquiry'}
                      </span>
                      <span className="font-medium text-heritage-maroon whitespace-nowrap flex-shrink-0">
                        For Sale
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-nowrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-heritage-green/35 bg-heritage-cream px-3.5 text-[11px] font-semibold uppercase tracking-wider text-heritage-green-dark transition-colors hover:border-heritage-green hover:bg-heritage-green/5 flex-shrink-0 whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>

                      <div className="flex-1 min-w-0">
                        <WhatsAppIconButton
                          href={buildProductWhatsAppUrl(product.name)}
                          size="sm"
                          variant="green"
                          fullWidth
                          ariaLabel={`Enquire about ${product.name} on WhatsApp`}
                        >
                          WhatsApp
                        </WhatsAppIconButton>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-12 rounded-2xl border border-heritage-gold/30 bg-heritage-ivory py-14 px-6 text-center max-w-lg mx-auto">
            <p className="font-serif text-2xl text-heritage-green-dark">
              No matching collections found
            </p>
            <p className="text-sm text-heritage-brown/75 mt-2">
              Try clearing your search term or switching back to all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="mt-5 rounded-full bg-heritage-green px-5 py-2 text-xs font-semibold uppercase tracking-wider text-heritage-ivory"
            >
              Show All Collections
            </button>
          </div>
        )}

        {/* Footnote on configurable product info */}
        <p className="mt-10 text-center text-xs text-heritage-brown/65 max-w-2xl mx-auto">
          Note: Individual product photographs, pricing, stock availability, and specifications are updated directly by our showroom team. Contact us on WhatsApp for live availability and curated recommendations.
        </p>
      </div>

      {/* Accessible Quick-View Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
