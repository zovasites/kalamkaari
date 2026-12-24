import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { LotusDivider } from './HeritageMotifs';

interface HeroSlide {
  image: string;
  alt: string;
  objectPosition?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: '/images/showcase-1-venkateswara.jpg',
    alt: 'Kalamkaari Home Decor handcrafted wooden mandapam with brass Lord Venkateswara idol',
    objectPosition: 'object-center',
  },
  {
    image: '/images/showcase-2-murugan.jpg',
    alt: 'Kalamkaari Home Decor sacred brass Lord Murugan statue with golden arch',
    objectPosition: 'object-center',
  },
  {
    image: '/images/showcase-3-buddha.jpg',
    alt: 'Kalamkaari Home Decor serene white meditating Buddha sculpture',
    objectPosition: 'object-center',
  },
  {
    image: '/images/showcase-4-krishna.jpg',
    alt: 'Kalamkaari Home Decor handcrafted Lord Krishna playing flute sculpture',
    objectPosition: 'object-center',
  },
];

const HERO_PARTICLES = [
  { left: '5%', bottom: '12%', size: 5, duration: '9s', delay: '0s' },
  { left: '12%', bottom: '6%', size: 4, duration: '11.5s', delay: '1.8s' },
  { left: '20%', bottom: '20%', size: 6, duration: '10.5s', delay: '3.2s' },
  { left: '28%', bottom: '10%', size: 4, duration: '12.5s', delay: '0.6s' },
  { left: '35%', bottom: '24%', size: 5, duration: '11s', delay: '4.1s' },
  { left: '43%', bottom: '8%', size: 6, duration: '13s', delay: '2.4s' },
  { left: '50%', bottom: '18%', size: 4, duration: '9.8s', delay: '1.2s' },
  { left: '58%', bottom: '12%', size: 5, duration: '12s', delay: '3.8s' },
  { left: '66%', bottom: '22%', size: 7, duration: '14s', delay: '0.4s' },
  { left: '74%', bottom: '10%', size: 4, duration: '10.8s', delay: '2.9s' },
  { left: '82%', bottom: '16%', size: 6, duration: '11.6s', delay: '4.6s' },
  { left: '90%', bottom: '8%', size: 5, duration: '10.2s', delay: '1.5s' },
  { left: '95%', bottom: '22%', size: 4, duration: '13.2s', delay: '3.1s' },
  { left: '16%', bottom: '36%', size: 4, duration: '12.8s', delay: '2.0s' },
  { left: '48%', bottom: '34%', size: 5, duration: '11.2s', delay: '0.9s' },
  { left: '70%', bottom: '38%', size: 4, duration: '13.6s', delay: '3.4s' },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    const onScroll = () => {
      if (window.innerWidth < 1024) {
        setParallaxY(0);
        return;
      }
      const y = window.scrollY;
      if (y < 900) {
        setParallaxY(Math.round(y * 0.14));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="home" className="bg-[#FAF6EE]">
      {/* Dark Forest-Green Editorial Hero with Subtle Luxury CSS Animations */}
      <div className="relative overflow-hidden hero-gradient-animated">
        {/* Drifting Traditional Indian Background, Light Rays & Golden Glow */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={parallaxY ? { transform: `translate3d(0, ${parallaxY}px, 0)` } : undefined}
          aria-hidden="true"
        >
          {/* Subtle moving architectural / jaali pattern */}
          <div className="hero-jaali-drift absolute inset-0 opacity-75" />

          {/* Soft golden light rays */}
          <div className="hero-light-rays absolute -inset-y-24 -inset-x-1/4" />

          {/* Left Emerald-Gold Aurora Pool */}
          <div
            className="hero-aurora-left absolute -top-24 -left-24 h-[520px] w-[520px] sm:h-[640px] sm:w-[640px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(28, 122, 77, 0.42) 0%, rgba(16, 78, 49, 0.18) 45%, transparent 72%)',
            }}
          />

          {/* Right Radiant Antique-Gold Glow Pool */}
          <div
            className="hero-gold-glow absolute top-1/2 right-[2%] -translate-y-1/2 h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(232, 188, 100, 0.34) 0%, rgba(217, 154, 32, 0.16) 42%, transparent 72%)',
            }}
          />

          {/* Slowly Rotating Sacred Indian Lotus Mandala Watermark */}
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

          {/* Subtle moving light sheen */}
          <div
            className="hero-light-sweep absolute inset-y-0 left-0 w-1/3"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(247, 223, 158, 0.24) 50%, transparent 100%)',
            }}
          />
          {/* Floating Golden Dust Particles (pure CSS) */}
          {HERO_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="hero-particle"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
          {/* Subtle hairline perimeter gold accent */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E3B45A]/45 to-transparent" />
        </div>

        {/* Main Hero Two-Column Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10 grid lg:grid-cols-12 items-center gap-8 sm:gap-10 pt-10 pb-16 sm:py-12 lg:py-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 relative z-20 min-w-0 isolate">
            <p className="hero-fade-up hero-delay-1 text-[11px] sm:text-[13px] font-medium uppercase tracking-[0.3em] sm:tracking-[0.34em] text-[#EFE6D2]">
              The Art of
            </p>

            <h1 className="hero-fade-up hero-delay-2 mt-3 font-serif text-[clamp(2.65rem,6vw,4.85rem)] font-normal leading-[1.05] tracking-tight text-[#FFF9ED]">
              Timeless{' '}
              <span className="italic text-[#E8BC64] font-normal">Living.</span>
            </h1>

            {/* Delicate gold lotus divider */}
            <div className="hero-fade-up hero-delay-2 my-5 max-w-[168px]">
              <LotusDivider tone="light" className="!justify-start" />
            </div>

            <p className="hero-fade-up hero-delay-3 font-serif text-lg sm:text-[1.32rem] lg:text-[1.38rem] text-[#FFF8EA] leading-[1.68] max-w-lg drop-shadow-[0_1px_10px_rgba(0,0,0,0.28)]">
              Discover exceptional pieces in marble, wood, brass and more for your home and special occasions.
            </p>

            {/* Dual pill CTAs (responsive width on narrow mobile) */}
            <div className="hero-fade-up hero-delay-4 mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <a
                href="#products"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E4B85E] to-[#CFA042] px-6 sm:px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#102E20] shadow-[0_14px_30px_-10px_rgba(227,180,90,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#rentals"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E4B85E] to-[#CFA042] px-6 sm:px-7 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#102E20] shadow-[0_14px_30px_-10px_rgba(227,180,90,0.45)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Brass Rentals</span>
                <CalendarDays className="w-4 h-4 text-[#102E20] transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right Full-Portrait Showcase Frame (exact 3:4 ratio, zero cropping) */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end min-w-0">
            <div className="hero-image-enter relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[430px] aspect-[3/4] rounded-3xl overflow-hidden border border-[#E3B45A]/45 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.7)] ring-1 ring-[#E3B45A]/20 bg-[#EAE0CE]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Carousel Pagination Dots */}
        <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.image}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show slide ${idx + 1}`}
                aria-current={isActive ? 'true' : 'false'}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#E3B45A] scale-110'
                    : 'bg-transparent border border-[#FAF6EE]/65 hover:border-[#E3B45A]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Two-Column Split Feature Cards (side-by-side image+text on mobile, tablet & desktop) */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-7">
          {/* Card 1: Products for Sale */}
          <article className="group grid grid-cols-12 overflow-hidden rounded-2xl border border-[#E6DAC4] bg-[#F3ECE0] shadow-[0_14px_38px_-22px_rgba(30,36,24,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_48px_-20px_rgba(30,36,24,0.3)]">
            <div className="col-span-5 relative min-h-[195px] sm:min-h-[260px] overflow-hidden bg-[#E7DCC9]">
              <img
                src="/images/mat-brass-statues.jpg"
                alt="Handcrafted decorative brass elephant sculpture for sale"
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="col-span-7 flex flex-col items-center justify-center text-center px-3.5 py-5 sm:px-7 sm:py-9 min-w-0">
              <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#4E4539]">
                The Collection
              </p>
              <LotusDivider tone="dark" className="my-2 sm:my-2.5 max-w-[90px] sm:max-w-[110px]" />
              <h2 className="font-serif text-[1.45rem] sm:text-3xl lg:text-[2.3rem] font-normal text-[#1B1F1B] leading-[1.12]">
                Products
                <br />
                for Sale
              </h2>
              <p className="mt-2 sm:mt-3 text-[10.5px] sm:text-[13px] text-[#4E4539] leading-relaxed max-w-[230px]">
                Marble &middot; Wood &middot; Brass Decorative Pieces &amp; More
              </p>
              <a
                href="#products"
                className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#0E3121] px-4 sm:px-6 py-2 sm:py-3 text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#FAF6EE] whitespace-nowrap transition-all duration-300 hover:bg-[#164A32] hover:-translate-y-0.5"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
          </article>

          {/* Card 2: Brass Rentals */}
          <article className="group grid grid-cols-12 overflow-hidden rounded-2xl border border-[#E6DAC4] bg-[#F3ECE0] shadow-[0_14px_38px_-22px_rgba(30,36,24,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_48px_-20px_rgba(30,36,24,0.3)]">
            <div className="col-span-5 relative min-h-[195px] sm:min-h-[260px] overflow-hidden bg-[#E7DCC9]">
              <img
                src="/images/trad-brass-kuthu-vilakku.jpg"
                alt="Traditional glowing brass kuthu vilakku lamps available for event rental"
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="col-span-7 flex flex-col items-center justify-center text-center px-3.5 py-5 sm:px-7 sm:py-9 min-w-0">
              <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#4E4539]">
                Special Occasions
              </p>
              <LotusDivider tone="dark" className="my-2 sm:my-2.5 max-w-[90px] sm:max-w-[110px]" />
              <h2 className="font-serif text-[1.45rem] sm:text-3xl lg:text-[2.3rem] font-normal text-[#1B1F1B] leading-[1.12]">
                Brass
                <br />
                Rentals
              </h2>
              <p className="mt-2 sm:mt-3 text-[10.5px] sm:text-[13px] text-[#4E4539] leading-relaxed max-w-[230px]">
                Traditional brass collections for weddings, poojas and celebrations.
              </p>
              <a
                href="#rentals"
                className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#1E2E24]/70 bg-transparent px-4 sm:px-6 py-2 sm:py-3 text-[9.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#15281D] whitespace-nowrap transition-all duration-300 hover:bg-[#0E3121] hover:text-[#FAF6EE] hover:border-[#0E3121] hover:-translate-y-0.5"
              >
                <span>Explore Rentals</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
