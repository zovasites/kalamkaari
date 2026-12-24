import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';

const SLIDE_INTERVAL_MS = 10000;

const ABOUT_SLIDES = [
  {
    src: '/images/showcase-1-venkateswara.jpg',
    alt: 'Kalamkaari Home Decor handcrafted wooden mandapam with brass Lord Venkateswara idol',
    label: 'Lord Venkateswara Brass Mandapam',
  },
  {
    src: '/images/showcase-2-murugan.jpg',
    alt: 'Kalamkaari Home Decor sacred brass Lord Murugan statue with golden arch',
    label: 'Lord Murugan Brass Statue',
  },
  {
    src: '/images/showcase-3-buddha.jpg',
    alt: 'Kalamkaari Home Decor serene white meditating Buddha sculpture',
    label: 'Serene White Buddha',
  },
  {
    src: '/images/showcase-4-krishna.jpg',
    alt: 'Kalamkaari Home Decor handcrafted Lord Krishna playing flute sculpture',
    label: 'Handcrafted Krishna Idol',
  },
];

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description: 'Safe & reliable shipping',
  },
  {
    icon: RefreshCw,
    title: 'Brass Exchange',
    description: 'Exchange available for all brass products in any condition',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Delivery Promise',
    description: 'Replacement & service 100% assured',
  },
  {
    icon: Award,
    title: 'Trusted Since 2020',
    description: 'Serving homes & celebrations with quality & care',
  },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    ABOUT_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, prefersReduced]);

  const currentSlide = ABOUT_SLIDES[activeIndex];

  return (
    <section
      id="about"
      className="relative bg-[#FAF6EE] bg-lotus-subtle py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left enlarged image showcase (+25-30% larger with golden border & viewport reveal) */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] overflow-hidden rounded-3xl border-2 border-[#D4A64A]/55 ring-1 ring-[#E3B45A]/25 bg-[#EFE5D5] shadow-[0_24px_60px_-24px_rgba(30,36,24,0.34)] aspect-[3/4]">
              <AnimatePresence mode="sync" initial={false}>
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: prefersReduced ? 0.2 : 0.85, ease: 'easeInOut' },
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Minimal top-right indicator dots */}
              <div
                className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-[#0B2E1E]/60 backdrop-blur-sm border border-[#E3B45A]/45 px-2.5 py-1.5"
                role="tablist"
                aria-label="Heritage story gallery slides"
              >
                {ABOUT_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show image ${idx + 1}: ${slide.label}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                        isActive ? 'w-5 bg-white/35' : 'w-1.5 bg-white/45 hover:bg-[#E3B45A]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          key={`story-progress-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReduced ? 0.01 : SLIDE_INTERVAL_MS / 1000,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: 'left' }}
                          className="absolute inset-0 bg-[#E3B45A] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right story copy, stats, and CTA */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#4E4539]">
              Our Heritage Story
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#1B1F1B] leading-[1.14]">
              The Art of Decorating
              <br className="hidden sm:inline" /> with Tradition
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-[#3F3A32] leading-[1.8] max-w-2xl">
              Welcome to{' '}
              <strong className="font-semibold text-[#1B1F1B]">
                Kalamkaari Home Decor
              </strong>
              , your destination for beautiful traditional and contemporary home decor collections. Since 2020, we have been bringing carefully selected decorative pieces that add beauty, elegance, and cultural richness to homes and special occasions.
            </p>

            {/* Inline Stats + Contact Pill */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-between gap-6">
              <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                <div className="text-center">
                  <p className="font-serif text-3xl sm:text-4xl font-normal text-[#1F3A2B] leading-none">
                    <AnimatedCounter to={1000} suffix="+" />
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#4E4539]">
                    Unique Home Decor Products
                  </p>
                </div>

                <span className="h-9 w-px bg-[#DFD2B8]" aria-hidden="true" />

                <div className="text-center">
                  <p className="font-serif text-3xl sm:text-4xl font-normal text-[#7A1D24] leading-none">
                    <AnimatedCounter to={299} suffix="+" />
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#4E4539]">
                    Rental Themes
                  </p>
                </div>

                <span className="h-9 w-px bg-[#DFD2B8]" aria-hidden="true" />

                <div className="text-center">
                  <p className="font-serif text-3xl sm:text-4xl font-normal text-[#9E7524] leading-none">
                    <AnimatedCounter to={99} suffix="+" />
                  </p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#4E4539]">
                    Curated Wings
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#1E2E24]/70 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#15281D] transition-colors duration-300 hover:bg-[#0E3121] hover:text-[#FAF6EE] hover:border-[#0E3121]"
              >
                <span>Visit Our Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 4-Column Trust Strip Card */}
        <div className="mt-12 rounded-2xl border border-[#E5D9C3] bg-[#FDFBF6] shadow-[0_12px_34px_-24px_rgba(30,36,24,0.28)] px-5 py-6 sm:px-7">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E6DAC4]">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 lg:px-5 first:lg:pl-1 last:lg:pr-1"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-[#A87A2A]">
                    <Icon className="w-6 h-6 stroke-[1.6]" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#1B1F1B]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#544A3D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
