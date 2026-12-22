import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Gem, Handshake, History, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { catalogService } from '../data/catalogService';
import { LotusDivider } from './HeritageMotifs';
import { AnimatedCounter, ScrollReveal, SectionHeading } from './MotionPrimitives';

const SLIDE_INTERVAL_MS = 10000;

const ABOUT_SLIDES = [
  {
    src: '/images/about-1-venkateswara.jpg',
    alt: 'Kalamkaari Home Decor handcrafted wooden mandapam with brass Lord Venkateswara idol',
    label: 'Lord Venkateswara Brass Mandapam',
  },
  {
    src: '/images/about-2-krishna.jpg',
    alt: 'Kalamkaari Home Decor painted Lord Krishna playing flute sculpture',
    label: 'Handcrafted Krishna Idol',
  },
  {
    src: '/images/about-3-murugan.jpg',
    alt: 'Kalamkaari Home Decor antique brass Lord Murugan idol with vel and arch',
    label: 'Lord Murugan Brass Statue',
  },
  {
    src: '/images/about-4-buddha.jpg',
    alt: 'Kalamkaari Home Decor serene white meditating Buddha sculpture',
    label: 'Serene White Buddha',
  },
];

const HIGHLIGHTS = [
  {
    icon: History,
    title: 'Serving Since 2020',
    desc: 'Trusted destination for heritage & modern home decor in Erode.',
  },
  {
    icon: Gem,
    title: 'Traditional & Contemporary Collections',
    desc: 'Curated accents spanning timeless temples to refined modern spaces.',
  },
  {
    icon: Handshake,
    title: 'Sales & Rental Services',
    desc: 'Flexible purchase and celebratory rental options for special occasions.',
  },
  {
    icon: Award,
    title: 'Quality Decorative Products',
    desc: 'Carefully chosen materials crafted to bring beauty and lasting poise.',
  },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const productCount = catalogService.getSaleProducts().length;
  const rentalCount = catalogService.getRentalItems().length;
  const categoryCount = catalogService.getCategories().length;

  // Preload all 4 About Us images for instant, seamless crossfades
  useEffect(() => {
    ABOUT_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Automatically advance every 10 seconds (timer resets cleanly on manual selection)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const currentSlide = ABOUT_SLIDES[activeIndex];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-heritage-ivory bg-lotus-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Auto-rotating 4-image heritage showcase (changes every 10s) */}
          <ScrollReveal className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative offset frame */}
              <div
                className="pointer-events-none absolute -top-4 -left-4 -right-0 bottom-4 rounded-2xl border border-heritage-gold/45 hidden sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl shadow-heritage border border-heritage-gold/35 bg-heritage-ivory-warm aspect-[3/4]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: prefersReduced ? 0.2 : 0.9, ease: 'easeInOut' },
                      scale: { duration: prefersReduced ? 0.2 : 1.4, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </AnimatePresence>

                {/* Subtle bottom gradient for crisp contrast without covering idols or top-left logo */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(4, 34, 17, 0.78) 100%)',
                  }}
                />

                {/* Slide selector dots + 10s progress indicator (top-right, clear of logo) */}
                <div
                  className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-full bg-heritage-green-dark/65 backdrop-blur-sm border border-heritage-gold/45 px-2.5 py-1.5"
                  role="tablist"
                  aria-label="About Us gallery slides"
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
                        className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 ${
                          isActive
                            ? 'w-6 bg-white/35'
                            : 'w-2 bg-white/45 hover:bg-heritage-gold-light/80'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            key={`progress-${activeIndex}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: prefersReduced ? 0.01 : SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className="absolute inset-0 bg-heritage-gold-light rounded-full"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Bottom metadata */}
                <div className="relative z-10 h-full flex flex-col justify-end p-5 pointer-events-none">
                  <div className="flex items-end justify-between gap-4 text-heritage-ivory">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-heritage-gold-light">
                        Established
                      </p>
                      <p className="font-serif text-4xl font-semibold leading-none mt-1">
                        <AnimatedCounter to={BUSINESS_INFO.sinceYear} durationMs={1300} />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating proprietor emblem badge */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 z-20 rounded-2xl bg-heritage-cream border border-heritage-gold/45 px-5 py-4 shadow-heritage flex items-center gap-3.5 max-w-xs">
                <div className="w-11 h-11 rounded-full bg-heritage-green/10 border border-heritage-green/25 flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-5 h-5 text-heritage-green" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-heritage-maroon">
                    Proprietor
                  </p>
                  <p className="font-serif text-xl font-semibold text-heritage-green-dark leading-tight">
                    {BUSINESS_INFO.proprietor}
                  </p>
                  <p className="text-[11px] text-heritage-brown/75 mt-0.5">
                    {BUSINESS_INFO.parentCompany}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Heritage story & highlights */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Heritage Story"
              title="The Art of Decorating with Tradition"
              align="left"
            />

            <ScrollReveal delay={0.1} className="space-y-4 text-sm sm:text-base text-heritage-brown/90 leading-[1.82]">
              <p>
                Welcome to <strong className="font-semibold text-heritage-green-dark">Kalamkaari Home Decor</strong>, your destination for beautiful traditional and contemporary home decor collections. Since 2020, we have been bringing carefully selected decorative pieces that add beauty, elegance, and cultural richness to homes and special occasions.
              </p>
              <p>
                From traditional pooja accessories to handcrafted wooden creations, decorative plates, antique collections, and elegant wall art, we offer a wide variety of products for every taste and celebration.
              </p>
              <p>
                We also provide selected decorative collections on rental for weddings and special occasions.
              </p>
            </ScrollReveal>

            {/* Quick Stats Strip */}
            <ScrollReveal
              delay={0.18}
              className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-heritage-gold/35 bg-heritage-cream/85 p-5 shadow-sm"
            >
              <div className="text-center border-r border-heritage-gold/25">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-heritage-green">
                  <AnimatedCounter to={productCount} suffix="+" />
                </p>
                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] text-heritage-brown/75 mt-1">
                  Product Lines
                </p>
              </div>
              <div className="text-center border-r border-heritage-gold/25">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-heritage-maroon">
                  <AnimatedCounter to={rentalCount} />
                </p>
                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] text-heritage-brown/75 mt-1">
                  Rental Themes
                </p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-heritage-gold-dark">
                  <AnimatedCounter to={categoryCount} />
                </p>
                <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] text-heritage-brown/75 mt-1">
                  Curated Wings
                </p>
              </div>
            </ScrollReveal>

            {/* 4 Key Highlights */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={item.title}
                    delay={0.12 + idx * 0.06}
                    className="group rounded-xl border border-heritage-gold/25 bg-heritage-cream p-4 transition-all duration-300 hover:border-heritage-gold/65 hover:shadow-heritage"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-heritage-green group-hover:text-heritage-gold-light text-heritage-green">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-heritage-green-dark leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-heritage-brown/80 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <LotusDivider className="mt-10 !justify-start" />
          </div>
        </div>
      </div>
    </section>
  );
}
