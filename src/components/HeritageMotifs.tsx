import { motion, useReducedMotion } from 'framer-motion';

interface DividerProps {
  tone?: 'gold' | 'light' | 'dark';
  className?: string;
}

/** Traditional lotus-inspired ornamental divider */
export function LotusDivider({ tone = 'gold', className = '' }: DividerProps) {
  const stroke =
    tone === 'light' ? '#F0BC4F' : tone === 'dark' ? '#064B24' : '#D99A20';
  const accent = tone === 'light' ? '#F7DF9E' : '#9B1724';

  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
        <path
          d="M18 2 C21 7 21.5 11.5 18 16 C14.5 11.5 15 7 18 2 Z"
          fill={accent}
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M18 16 C22.5 10.5 27.5 9.5 31 13.5 C26.5 16.5 22 17 18 16 Z"
          stroke={stroke}
          strokeWidth="1"
          fill={stroke}
          fillOpacity="0.22"
        />
        <path
          d="M18 16 C13.5 10.5 8.5 9.5 5 13.5 C9.5 16.5 14 17 18 16 Z"
          stroke={stroke}
          strokeWidth="1"
          fill={stroke}
          fillOpacity="0.22"
        />
        <circle cx="18" cy="19.5" r="1.4" fill={stroke} />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
}

/** Subtle floating golden particles for luxury atmospheric depth */
export function GoldenParticles({ count = 18 }: { count?: number }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const particles = Array.from({ length: count }, (_, i) => {
    const left = ((i * 37 + 13) % 94) + 3;
    const top = ((i * 53 + 11) % 86) + 7;
    const size = (i % 3) + 2;
    const duration = 6 + (i % 5) * 1.6;
    const delay = (i % 6) * 0.7;
    return { id: i, left, top, size, duration, delay };
  });

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-heritage-gold-light"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 10px 1px rgba(240, 188, 79, 0.6)',
          }}
          initial={{ opacity: 0.15, y: 0, scale: 0.85 }}
          animate={{
            opacity: [0.12, 0.65, 0.12],
            y: [-16, 12, -16],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/** Ornamental golden corner flourish for featured heritage cards */
export function CornerFlourish({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
      ? 'rotate-90'
      : position === 'br'
      ? 'rotate-180'
      : '-rotate-90';
  const placement =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
      ? 'top-2.5 right-2.5'
      : position === 'br'
      ? 'bottom-2.5 right-2.5'
      : 'bottom-2.5 left-2.5';

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none absolute ${placement} ${rotation} text-heritage-gold/70 ${className}`}
      aria-hidden="true"
    >
      <path d="M2 16 V4 Q2 2 4 2 H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6.5" cy="6.5" r="1.4" fill="currentColor" />
    </svg>
  );
}
