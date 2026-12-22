import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { GoldenParticles, LotusDivider } from './HeritageMotifs';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], [0, 40]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-heritage-green-dark"
    >
      {/* Full-bleed luxury background with slow zoom + subtle parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-interior.jpg"
          alt="Luxury Indian traditional home decor living room featuring brass lamps and carved teak console"
          className="h-full w-full object-cover object-center animate-slow-zoom scale-105"
          loading="eager"
        />
      </motion.div>

      {/* Rich layered editorial overlays for luminous legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(4, 34, 17, 0.90) 0%, rgba(4, 34, 17, 0.70) 46%, rgba(4, 34, 17, 0.34) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 76% 42%, rgba(217, 154, 32, 0.16) 0%, transparent 52%), linear-gradient(180deg, rgba(4, 34, 17, 0.45) 0%, transparent 25%, rgba(4, 34, 17, 0.72) 100%)',
        }}
      />

      {/* Subtle golden particles */}
      <GoldenParticles count={20} />

      {/* Delicate golden framing line */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-2xl border border-heritage-gold/20 hidden sm:block"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-32 sm:pb-24"
      >
        <div className="max-w-3xl">
          {/* Heritage badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-heritage-gold/45 bg-heritage-green-dark/55 backdrop-blur-sm px-4 py-1.5 mb-7"
          >
            <Sparkles className="w-3.5 h-3.5 text-heritage-gold-light" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-heritage-gold-pale">
              Est. {BUSINESS_INFO.sinceYear} &bull; Kollampalayam, Erode
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[4.65rem] font-semibold text-heritage-ivory leading-[1.06] tracking-tight"
          >
            Where Tradition Meets{' '}
            <span className="italic font-medium text-heritage-gold-light">
              Timeless Elegance
            </span>
          </motion.h1>

          {/* Ornamental rule */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.42 }}
            className="my-6 origin-left max-w-xs"
          >
            <LotusDivider tone="light" className="!justify-start" />
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-sans text-base sm:text-lg text-heritage-ivory/85 leading-relaxed max-w-2xl"
          >
            Discover beautiful handcrafted treasures, traditional decor, and elegant accessories that make every space special.
          </motion.p>

          {/* Tagline whisper */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-3 font-serif italic text-lg sm:text-xl text-heritage-gold-pale/90"
          >
            {BUSINESS_INFO.tagline}
          </motion.p>

          {/* Dual CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold tracking-wider uppercase text-heritage-green-dark shadow-gold transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(217,154,32,0.55)]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <WhatsAppIconButton
              href={buildGeneralWhatsAppUrl()}
              size="md"
              variant="heroLight"
            >
              Shop on WhatsApp
            </WhatsAppIconButton>
          </motion.div>

          {/* Quick trust line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.92 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-[0.14em] uppercase text-heritage-ivory/75"
          >
            <span>{BUSINESS_INFO.parentCompany}</span>
            <span className="hidden sm:inline text-heritage-gold/60">&bull;</span>
            <span>Sales &amp; Wedding Rental Collections</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Us section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-heritage-gold-pale/80 hover:text-heritage-gold-light transition-colors"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em]">
          Discover
        </span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
