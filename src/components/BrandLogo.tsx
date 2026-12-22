import { BUSINESS_INFO } from '../data/business';

interface BrandLogoProps {
  /** 'light' for dark backgrounds (green/maroon/hero overlay), 'dark' for ivory backgrounds */
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const HEIGHT_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-11 sm:h-12',
  md: 'h-12 sm:h-14',
  lg: 'h-20 sm:h-24',
  xl: 'h-32 sm:h-40',
};

const PAD_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'px-2.5 py-1 rounded-xl',
  md: 'px-3 py-1.5 rounded-xl',
  lg: 'px-4 py-2.5 rounded-2xl',
  xl: 'px-6 py-4 rounded-3xl',
};

/**
 * Official Kalamkaari Home Decor logo component.
 *
 * Displays the exact uploaded logo (`/logo.jpg`) without any redesign,
 * recoloring, cropping, or distortion — preserving original proportions
 * and crisp visibility on both light and dark surfaces.
 */
export function BrandLogo({
  tone = 'dark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center justify-center flex-shrink-0 select-none bg-white ${
        PAD_CLASSES[size]
      } ${
        tone === 'light'
          ? 'border border-heritage-gold/60 shadow-[0_8px_28px_-10px_rgba(0,0,0,0.45)] ring-1 ring-heritage-gold/25'
          : 'border border-heritage-gold/40 shadow-[0_6px_20px_-10px_rgba(89,53,30,0.28)]'
      } ${className}`}
    >
      <img
        src={BUSINESS_INFO.logoUrl}
        alt="Kalamkaari Home Decor official logo"
        className={`${HEIGHT_CLASSES[size]} w-auto object-contain block`}
        loading="eager"
      />
    </div>
  );
}
