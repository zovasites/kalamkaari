import type { ComponentType } from 'react';
import {
  CircleDot,
  Coffee,
  Crown,
  Droplets,
  Flame,
  Frame,
  Gem,
  Palette,
  Shapes,
  Sparkles,
  Trees,
} from 'lucide-react';
import type { ProductCategoryId } from '../types/catalog';
import { LotusDivider } from './HeritageMotifs';

interface CategoryShortcut {
  label: string;
  image: string;
  alt: string;
  icon: ComponentType<{ className?: string }>;
  category?: ProductCategoryId | 'all';
  query?: string;
  imageFit?: 'cover' | 'contain';
}

const CATEGORY_SHORTCUTS: CategoryShortcut[] = [
  {
    label: 'Brass',
    image: '/images/trad-brass-vinayaga-statue.jpg',
    alt: 'Brass decor and deity statues',
    icon: Crown,
    query: 'brass',
    imageFit: 'contain',
  },
  {
    label: 'Marble',
    image: '/images/mat-original-marble.jpg',
    alt: 'Original marble decorative sculptures',
    icon: Gem,
    query: 'marble',
    imageFit: 'contain',
  },
  {
    label: 'Wooden',
    image: '/images/wood-decorative-wooden-boxes-2.png',
    alt: 'Handcrafted wooden decor and heirloom boxes',
    icon: Trees,
    category: 'wooden',
  },
  {
    label: 'Clay',
    image: '/images/mat-clay-decorative-items-2.jpg',
    alt: 'Handcrafted terracotta and clay decor items',
    icon: Shapes,
    query: 'clay',
  },
  {
    label: 'Decorative',
    image: '/images/mat-brass-urli-bowl.jpg',
    alt: 'Decorative urli bowls and statement home accents',
    icon: Sparkles,
    category: 'decorative',
  },
  {
    label: 'Wall Decor',
    image: '/images/decor-wall-hangings-5.jpg',
    alt: 'Decorative wall hangings and peacock metal wall art',
    icon: Frame,
    query: 'wall',
    imageFit: 'contain',
  },
  {
    label: 'Pooja Items',
    image: '/images/trad-brass-kuthu-vilakku.jpg',
    alt: 'Traditional pooja lamps and brass vilakku',
    icon: Flame,
    query: 'pooja',
    imageFit: 'contain',
  },
  {
    label: 'Plate Decor',
    image: '/images/decor-brass-seer-plate.jpg',
    alt: 'Decorative and marriage seer plates',
    icon: CircleDot,
    query: 'plate',
    imageFit: 'contain',
  },
  {
    label: 'Waterfalls',
    image: '/images/decor-waterfalls-kalamkaari.jpg',
    alt: 'Indoor tabletop decorative waterfalls',
    icon: Droplets,
    query: 'waterfall',
    imageFit: 'contain',
  },
  {
    label: 'Ceramic',
    image: '/images/mat-ceramic-tea-cups.jpg',
    alt: 'Glazed ceramic tea cups and jars',
    icon: Coffee,
    query: 'ceramic',
  },
  {
    label: 'Tanjore',
    image: '/images/trad-tanjore-paintings-4.jpg',
    alt: 'Framed traditional Tanjore paintings',
    icon: Palette,
    query: 'tanjore',
    imageFit: 'contain',
  },
];

export function ShopByCategorySection() {
  const handleCategoryClick = (shortcut: CategoryShortcut) => {
    window.dispatchEvent(
      new CustomEvent('kalamkaari:filter', {
        detail: {
          category: shortcut.category ?? 'all',
          query: shortcut.query ?? '',
        },
      })
    );
    const el = document.getElementById('products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Shop by category"
      className="relative bg-[#FAF6EE] overflow-hidden border-b border-[#E6DAC4]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#4E4539]">
            Shop By Category
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.9rem,4vw,2.7rem)] font-normal text-[#1B1F1B] leading-tight">
            Explore Our Collections
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#5A5042] max-w-xl mx-auto">
            Explore our exclusive collection of 1000+ traditional and contemporary home decor pieces.
          </p>
          <LotusDivider tone="dark" className="mt-3 max-w-[140px] mx-auto" />
        </div>

        {/* Fully Responsive Grid: 2 mobile · 3 tablet · 4 laptop · 5 desktop */}
        <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
          {CATEGORY_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleCategoryClick(item)}
                className="group flex flex-col h-full w-full min-w-0 rounded-2xl overflow-hidden bg-[#F4ECE0] border border-[#E6D9C3] p-2.5 sm:p-3 text-center shadow-[0_8px_22px_-16px_rgba(30,36,24,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C79E4C] hover:shadow-[0_14px_28px_-14px_rgba(217,154,32,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold"
              >
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#EFE5D5]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      item.imageFit === 'contain'
                        ? 'object-contain p-1.5 bg-[#EFE5D5]'
                        : 'object-cover'
                    }`}
                  />
                </div>

                {/* Centered antique-gold category icon badge */}
                <span
                  className="-mt-4 relative z-10 mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#D9A74A]/60 bg-[#0B2E1E] text-[#E8BC64] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E8BC64] group-hover:text-[#0B2E1E] group-hover:shadow-[0_0_12px_rgba(232,188,100,0.65)]"
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4" />
                </span>

                <p className="mt-2 pb-1 font-serif text-[15px] sm:text-[1.08rem] font-medium text-[#1F231F] leading-snug break-words group-hover:text-[#0E3121] transition-colors">
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
