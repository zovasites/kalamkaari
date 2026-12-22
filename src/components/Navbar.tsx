import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'rentals', label: 'Rental Collection', href: '#rentals' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-heritage-ivory/95 backdrop-blur-md shadow-[0_10px_35px_-18px_rgba(59,34,18,0.35)] border-b border-heritage-gold/30 py-2.5'
            : 'bg-gradient-to-b from-heritage-green-dark/85 via-heritage-green-dark/45 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <motion.a
            href="#home"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="focus:outline-none rounded-xl"
            aria-label="Kalamkaari Home Decor - Back to top"
          >
            <BrandLogo tone={scrolled ? 'dark' : 'light'} size={scrolled ? 'sm' : 'md'} />
          </motion.a>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1.5 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-300 ${
                    scrolled
                      ? isActive
                        ? 'text-heritage-green'
                        : 'text-heritage-brown hover:text-heritage-green'
                      : isActive
                      ? 'text-heritage-gold-light'
                      : 'text-heritage-ivory/90 hover:text-heritage-gold-light'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-gold-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gold-gradient"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <WhatsAppIconButton
              href={buildGeneralWhatsAppUrl()}
              size="sm"
              variant={scrolled ? 'green' : 'gold'}
              ariaLabel="Chat on WhatsApp"
              className="hidden sm:inline-flex"
            >
              WhatsApp
            </WhatsAppIconButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                scrolled
                  ? 'border-heritage-gold/50 text-heritage-green hover:bg-heritage-gold/10'
                  : 'border-heritage-gold/60 text-heritage-ivory hover:bg-white/10'
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-heritage-green-dark/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[84%] max-w-sm bg-heritage-green-dark bg-green-gradient border-l border-heritage-gold/35 shadow-2xl flex flex-col lg:hidden overflow-hidden"
              aria-label="Mobile navigation"
            >
              <div className="pointer-events-none absolute inset-0 bg-jaali-dark opacity-70" aria-hidden="true" />
              <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-heritage-gold/25">
                <BrandLogo tone="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full border border-heritage-gold/40 text-heritage-ivory flex items-center justify-center hover:bg-white/10"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="relative z-10 flex-1 overflow-y-auto px-6 py-7 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3.5 px-3 rounded-xl font-serif text-2xl tracking-wide transition-colors border-b border-heritage-gold/10 ${
                      activeId === link.id
                        ? 'text-heritage-gold-light bg-white/5'
                        : 'text-heritage-ivory hover:text-heritage-gold-light'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="relative z-10 p-6 border-t border-heritage-gold/25 space-y-3">
                <WhatsAppIconButton
                  href={buildGeneralWhatsAppUrl()}
                  size="md"
                  variant="gold"
                  fullWidth
                >
                  Enquire on WhatsApp
                </WhatsAppIconButton>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-heritage-gold/50 px-5 py-2.5 text-sm font-medium text-heritage-ivory"
                >
                  <Phone className="w-4 h-4 text-heritage-gold-light" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                {BUSINESS_INFO.instagramUrl && (
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-heritage-gold/45 px-5 py-2.5 text-sm font-medium text-heritage-gold-pale hover:bg-white/10 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    {BUSINESS_INFO.instagramHandle ?? 'Instagram'}
                  </a>
                )}
                <p className="text-center text-[11px] text-heritage-ivory/65 pt-1">
                  {BUSINESS_INFO.parentCompany}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
