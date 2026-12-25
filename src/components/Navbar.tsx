import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Instagram, Menu, Phone, Search, Sparkles, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { catalogService } from '../data/catalogService';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

const PRIMARY_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'rentals', label: 'Brass Rentals', href: '#rentals' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const categories = catalogService.getCategories();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sections = ['home', 'about', 'products', 'rentals', 'gallery', 'contact'];
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const offsets = sections.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearchClick = () => {
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        const input = document.getElementById('products-search') as HTMLInputElement | null;
        input?.focus();
      }, 600);
    }
  };

  return (
    <>
      <header className="sticky top-0 inset-x-0 z-50">
        {/* Top Utility Announcement Bar (matches reference forest green bar) */}
        <div className="bg-[#0B2E1E] text-[#FAF6EE] border-b border-heritage-gold/25">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2 sm:gap-3 text-[10px] sm:text-xs">
            <div className="flex items-center gap-1.5 sm:gap-2 tracking-[0.14em] sm:tracking-[0.18em] uppercase font-medium text-[#EFE6D2] min-w-0">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E3B45A] flex-shrink-0" />
              <span className="truncate">
                Est. {BUSINESS_INFO.sinceYear} &bull; Kollampalayam, Erode
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#FAF6EE]/95 hover:text-[#E3B45A] transition-colors font-medium whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#E3B45A]" />
                <span className="hidden sm:inline">{BUSINESS_INFO.phoneDisplay}</span>
                <span className="sm:hidden">Call</span>
              </a>
              <span className="h-3.5 w-px bg-[#FAF6EE]/25" aria-hidden="true" />
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF6EE]/95 hover:text-[#E3B45A] transition-colors font-medium whitespace-nowrap"
              >
                <img
                  src="/whatsapp-logo.png"
                  alt=""
                  className="w-3.5 h-3.5 rounded-full object-contain bg-white p-[1px]"
                />
                <span className="hidden sm:inline">Chat on WhatsApp</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Warm Ivory Navigation Bar */}
        <div
          className={`bg-[#FAF6EE]/95 backdrop-blur-md transition-shadow duration-300 border-b border-[#E5D9C3] ${
            scrolled ? 'shadow-[0_10px_30px_-18px_rgba(20,40,28,0.28)]' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-[80px] flex items-center justify-between gap-4">
            {/* Official unmodified Kalamkaari logo + clean wordmark (visible on all views) */}
            <a
              href="#home"
              className="inline-flex items-center gap-2 sm:gap-3 focus:outline-none rounded-xl flex-shrink-0 min-w-0"
              aria-label="Kalamkaari Home Decor - Back to top"
            >
              <BrandLogo tone="dark" size="sm" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-serif text-[1.05rem] sm:text-xl lg:text-[1.45rem] font-semibold tracking-[0.06em] sm:tracking-[0.09em] text-[#0B2E1E] whitespace-nowrap">
                  KALAMKAARI
                </span>
                <span className="text-[8px] sm:text-[9px] font-semibold tracking-[0.24em] sm:tracking-[0.34em] uppercase text-[#8A6B32] mt-0.5 sm:mt-1 whitespace-nowrap">
                  Home Decor
                </span>
              </div>
            </a>

            {/* Center Desktop Navigation Links */}
            <nav
              className="hidden lg:flex items-center gap-5 xl:gap-8"
              aria-label="Primary navigation"
            >
              <a
                href="#home"
                className={`relative py-2 text-[15px] font-medium tracking-wide transition-colors ${
                  activeId === 'home'
                    ? 'text-[#0B2E1E]'
                    : 'text-[#3A352E] hover:text-[#0B2E1E]'
                }`}
              >
                Home
                {activeId === 'home' && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0B2E1E] rounded-full"
                  />
                )}
              </a>

              {/* Shop Dropdown */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setShopOpen((prev) => !prev)}
                  aria-expanded={shopOpen}
                  className={`relative py-2 inline-flex items-center gap-1 text-[15px] font-medium tracking-wide transition-colors ${
                    activeId === 'products'
                      ? 'text-[#0B2E1E]'
                      : 'text-[#3A352E] hover:text-[#0B2E1E]'
                  }`}
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      shopOpen ? 'rotate-180' : ''
                    }`}
                  />
                  {activeId === 'products' && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0B2E1E] rounded-full"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {shopOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[#DFD2B8] bg-[#FAF6EE] shadow-xl p-2 z-50"
                    >
                      <a
                        href="#products"
                        onClick={() => setShopOpen(false)}
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0B2E1E] hover:bg-[#EFE6D6] transition-colors border-b border-[#E7DBC5] mb-1"
                      >
                        All Collections
                      </a>
                      {categories.map((cat) => (
                        <a
                          key={cat.id}
                          href="#products"
                          onClick={() => {
                            setShopOpen(false);
                            window.dispatchEvent(
                              new CustomEvent('kalamkaari:filter', {
                                detail: { category: cat.id, query: '' },
                              })
                            );
                          }}
                          className="block rounded-xl px-4 py-2 text-sm text-[#3A352E] hover:bg-[#EFE6D6] hover:text-[#0B2E1E] transition-colors"
                        >
                          {cat.shortLabel}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {PRIMARY_LINKS.filter((l) => l.id !== 'home').map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`relative py-2 text-[15px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#0B2E1E]'
                        : 'text-[#3A352E] hover:text-[#0B2E1E]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0B2E1E] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Icons: Search + Menu */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handleSearchClick}
                aria-label="Search collections"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1F241F] hover:bg-[#EDE4D3] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1F241F] hover:bg-[#EDE4D3] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-[#0B2E1E]/65 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[84%] max-w-sm bg-heritage-green-dark bg-green-gradient border-l border-heritage-gold/35 shadow-2xl flex flex-col overflow-hidden"
              aria-label="Navigation menu"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-jaali-dark opacity-70"
                aria-hidden="true"
              />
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

              <nav className="relative z-10 flex-1 overflow-y-auto px-6 py-7 flex flex-col gap-1.5">
                {[
                  { id: 'home', label: 'Home', href: '#home' },
                  { id: 'products', label: 'Products for Sale', href: '#products' },
                  { id: 'rentals', label: 'Brass Rentals', href: '#rentals' },
                  { id: 'about', label: 'About Us', href: '#about' },
                  { id: 'gallery', label: 'Gallery', href: '#gallery' },
                  { id: 'contact', label: 'Contact', href: '#contact' },
                ].map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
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
                  Chat on WhatsApp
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
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
