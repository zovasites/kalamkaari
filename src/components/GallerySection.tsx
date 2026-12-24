import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { catalogService } from '../data/catalogService';
import { SectionHeading } from './MotionPrimitives';

export function GallerySection() {
  const items = catalogService.getGalleryItems();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 bg-heritage-ivory overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Special Collection Showcase"
          title="Editorial Heritage Gallery"
          subtitle="A glimpse into traditional Indian interiors, marriage seer plate arrangements, brass & bronze heirlooms, sacred pooja spaces, wooden crafts, and Channapatna artistry."
        />

        {/* Editorial Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[230px]">
          {items.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'sm:col-span-2 lg:row-span-2'
                : idx === 7
                ? 'sm:col-span-2'
                : idx === 1 || idx === 4
                ? 'lg:row-span-2'
                : '';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.3) }}
                className={`group relative overflow-hidden rounded-2xl border border-heritage-gold/30 bg-heritage-green-dark text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold ${spanClass}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(4,34,17,0.06) 35%, rgba(4,34,17,0.86) 100%)',
                  }}
                />
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-heritage-green-dark/75 border border-heritage-gold/45 flex items-center justify-center text-heritage-gold-light opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                  <Expand className="w-4 h-4" />
                </span>
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-heritage-gold-light">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-heritage-ivory leading-snug mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-heritage-brown/65 break-words px-2">
          Representative visual showcase. Original store photography can be swapped in directly inside <code className="text-heritage-green-dark font-mono text-[11px]">public/images/</code> and <code className="text-heritage-green-dark font-mono text-[11px]">src/data/gallery.ts</code>.
        </p>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
              className="absolute inset-0 bg-black/88 backdrop-blur-sm"
            />

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 max-w-5xl w-full flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
                className="absolute top-3 right-3 sm:-top-12 sm:right-0 z-20 w-10 h-10 rounded-full bg-heritage-green-dark/80 border border-heritage-gold/50 text-heritage-ivory flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-green-dark transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full overflow-hidden rounded-2xl border border-heritage-gold/40 bg-heritage-green-dark shadow-2xl">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.imageAlt}
                  className="w-full max-h-[70vh] object-contain bg-black/40"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-heritage-green-dark/80 border border-heritage-gold/45 text-heritage-ivory flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-green-dark transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-heritage-green-dark/80 border border-heritage-gold/45 text-heritage-ivory flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-green-dark transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 text-center max-w-2xl px-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-heritage-gold-light">
                  {activeItem.category} &bull; {activeIndex + 1} / {items.length}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-heritage-ivory mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-heritage-ivory/80 mt-1.5">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
