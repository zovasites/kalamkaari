import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarHeart, Play, Sparkles, X } from 'lucide-react';
import { catalogService } from '../data/catalogService';
import { RENTAL_STATUS_META } from '../data/rentals';
import type { RentalItem } from '../types/catalog';
import { buildRentalWhatsAppUrl } from '../utils/whatsapp';
import { CornerFlourish, GoldenParticles } from './HeritageMotifs';
import { ScrollReveal, SectionHeading } from './MotionPrimitives';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

export function RentalSection() {
  const rentals = catalogService.getRentalItems();
  const prefersReduced = useReducedMotion();
  const [activeVideo, setActiveVideo] = useState<RentalItem | null>(null);
  const [slideTick, setSlideTick] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideTick((prev) => prev + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeVideo]);

  return (
    <section
      id="rentals"
      className="relative py-24 sm:py-32 overflow-hidden hero-gradient-animated text-heritage-ivory"
    >
      {/* Matching Hero Animated Emerald-Gold Luxury Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="hero-jaali-drift absolute inset-0 opacity-70" />
        <div className="hero-light-rays absolute -inset-y-24 -inset-x-1/4" />

        <div
          className="hero-aurora-left absolute -top-24 -left-24 h-[520px] w-[520px] sm:h-[640px] sm:w-[640px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(28, 122, 77, 0.42) 0%, rgba(16, 78, 49, 0.18) 45%, transparent 72%)',
          }}
        />

        <div
          className="hero-gold-glow absolute top-1/2 right-[2%] -translate-y-1/2 h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 188, 100, 0.30) 0%, rgba(217, 154, 32, 0.14) 42%, transparent 72%)',
          }}
        />

        <svg
          viewBox="0 0 400 400"
          className="hero-mandala-spin pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[700px] sm:h-[700px] text-[#E8BC64]"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          <circle cx="200" cy="200" r="185" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="158" />
          <circle cx="200" cy="200" r="118" />
          <circle cx="200" cy="200" r="76" strokeDasharray="3 5" />
          <circle cx="200" cy="200" r="36" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <path d="M200 22 C222 72 222 106 200 132 C178 106 178 72 200 22 Z" />
              <path d="M200 124 C212 146 212 162 200 176 C188 162 188 146 200 124 Z" />
            </g>
          ))}
        </svg>

        <div
          className="hero-light-sweep absolute inset-y-0 left-0 w-1/3"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(247, 223, 158, 0.22) 50%, transparent 100%)',
          }}
        />
      </div>

      <GoldenParticles count={16} />

      {/* Top & bottom delicate gold lines */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(240,188,79,0.75), transparent)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(240,188,79,0.75), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Wedding & Occasion Rentals"
          title="Make Your Celebrations More Special"
          subtitle="Beautiful traditional decor collections available for rent for weddings, celebrations, and special occasions."
          tone="light"
        />

        {/* Editorial Wedding Feature Banner */}
        <ScrollReveal
          delay={0.1}
          className="mt-10 mx-auto max-w-3xl rounded-2xl sm:rounded-full border border-heritage-gold/40 bg-black/20 backdrop-blur-sm px-5 sm:px-6 py-3.5 sm:py-3 flex flex-col sm:flex-row items-center justify-center text-center gap-x-6 gap-y-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-heritage-gold-pale"
        >
          <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
            <CalendarHeart className="w-4 h-4 text-heritage-gold-light flex-shrink-0" />
            <span>Dedicated Rental Wing</span>
          </span>
          <span className="hidden sm:inline text-heritage-gold/60">&bull;</span>
          <span className="h-px w-16 bg-heritage-gold/30 sm:hidden" aria-hidden="true" />
          <span className="inline-flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-heritage-gold-light flex-shrink-0" />
            <span>Rental Pricing Shared on Enquiry</span>
          </span>
        </ScrollReveal>

        {/* Rental Cards Grid — 5 distinct cards cleanly balanced */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {rentals.map((item, idx) => {
            const status = RENTAL_STATUS_META[item.availabilityStatus];
            const isHeroSpan = idx === 0 || idx === 1;
            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-heritage-gold/40 bg-[#0B2A1C]/75 backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-heritage-gold-light ${
                  isHeroSpan ? 'lg:col-span-1' : ''
                }`}
              >
                <CornerFlourish position="tl" className="z-10" />
                <CornerFlourish position="tr" className="z-10" />

                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-black/30 ${
                    item.videoUrl ? 'cursor-pointer' : ''
                  }`}
                  onClick={() => {
                    if (item.videoUrl) setActiveVideo(item);
                  }}
                >
                  {item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      poster={item.imageUrl}
                      autoPlay={!prefersReduced}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : item.galleryImages && item.galleryImages.length > 1 ? (
                    <>
                      {(() => {
                        const gallery = item.galleryImages;
                        const activeIdx = slideTick % gallery.length;
                        const activeImg = gallery[activeIdx];
                        return (
                          <>
                            <AnimatePresence mode="sync" initial={false}>
                              <motion.img
                                key={`${item.id}-${activeIdx}`}
                                src={activeImg.url}
                                alt={activeImg.alt}
                                loading="lazy"
                                initial={prefersReduced ? false : { opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={prefersReduced ? undefined : { opacity: 0 }}
                                transition={{ duration: 0.65, ease: 'easeInOut' }}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </AnimatePresence>
                            <div
                              className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-sm px-2.5 py-1 pointer-events-none"
                              aria-hidden="true"
                            >
                              {gallery.map((_, dotIdx) => (
                                <span
                                  key={dotIdx}
                                  className={`h-1.5 rounded-full transition-all duration-300 ${
                                    dotIdx === activeIdx
                                      ? 'w-4 bg-heritage-gold-pale'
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
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(45,6,11,0.15) 0%, rgba(45,6,11,0.72) 100%)',
                    }}
                  />

                  {/* Status Pill */}
                  <span
                    className={`absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${status.badgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`} />
                    {status.label}
                  </span>

                  {/* Watch Video trigger for rental items with video */}
                  {item.videoUrl && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveVideo(item);
                      }}
                      aria-label={`Play full video for ${item.name}`}
                      className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-heritage-gold/60 bg-black/60 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-heritage-gold-pale transition-colors hover:bg-heritage-gold hover:text-heritage-green-dark"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Watch Video
                    </button>
                  )}

                  {/* Rental index number */}
                  <span className="absolute bottom-3 right-4 font-serif text-3xl text-heritage-gold-pale/60">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6 min-w-0">
                  <h3 className="font-serif text-[1.45rem] sm:text-2xl lg:text-[1.7rem] font-semibold text-heritage-ivory leading-snug break-words">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-heritage-ivory/80 leading-relaxed flex-1">
                    {item.shortDescription}
                  </p>

                  {/* Occasions pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.occasions.map((occ) => (
                      <span
                        key={occ}
                        className="rounded-full border border-heritage-gold/30 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-heritage-gold-pale"
                      >
                        {occ}
                      </span>
                    ))}
                  </div>

                  {/* Strictly omit rental price unless explicitly configured */}
                  {typeof item.rentalPrice === 'number' && (
                    <p className="mt-3 text-sm font-semibold text-heritage-gold-light">
                      ₹{item.rentalPrice.toLocaleString('en-IN')} / event
                    </p>
                  )}

                  {/* Action button */}
                  <div className="mt-6 pt-4 border-t border-heritage-gold/25 flex items-center gap-2.5">
                    <WhatsAppIconButton
                      href={buildRentalWhatsAppUrl(item.name)}
                      size="md"
                      variant="gold"
                      fullWidth
                      ariaLabel={`Enquire about renting ${item.name} on WhatsApp`}
                    >
                      Enquire for Rental
                    </WhatsAppIconButton>
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* 6th Balanced Invitation Card: Custom Wedding Rental Enquiry */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="relative flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-heritage-gold/55 bg-black/25 backdrop-blur-sm p-6 sm:p-8 min-w-0"
          >
            <div className="w-14 h-14 rounded-full border border-heritage-gold/50 bg-heritage-gold/15 flex items-center justify-center mb-5">
              <Sparkles className="w-6 h-6 text-heritage-gold-light" />
            </div>
            <h3 className="font-serif text-3xl font-semibold text-heritage-ivory leading-tight">
              Planning a Wedding or Event?
            </h3>
            <p className="mt-3 text-sm text-heritage-ivory/80 leading-relaxed max-w-xs">
              Share your event date and preferred traditional theme. Our team will check live availability and guide your selection.
            </p>
            <WhatsAppIconButton
              href={buildRentalWhatsAppUrl('wedding celebration decor collections')}
              size="md"
              variant="gold"
              className="mt-6"
            >
              WhatsApp Rental Desk
            </WhatsAppIconButton>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Rental Video Lightbox */}
      <AnimatePresence>
        {activeVideo && activeVideo.videoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.name} video`}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92svh] overflow-y-auto rounded-2xl border border-heritage-gold/50 bg-[#0B2A1C] shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-heritage-gold/25">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-heritage-ivory">
                  {activeVideo.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-heritage-gold/40 bg-black/30 text-heritage-gold-pale transition-colors hover:bg-heritage-gold hover:text-heritage-green-dark"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.imageUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
