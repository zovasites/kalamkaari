import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { LotusDivider } from './HeritageMotifs';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isLight = tone === 'light';
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <ScrollReveal className={`max-w-3xl ${alignClass} ${className}`}>
      <p
        className={`font-sans text-[11px] font-semibold uppercase tracking-[0.28em] mb-3 ${
          isLight ? 'text-heritage-gold-light' : 'text-heritage-maroon'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.12] ${
          isLight ? 'text-heritage-ivory' : 'text-heritage-green-dark'
        }`}
      >
        {title}
      </h2>
      {align === 'center' && (
        <LotusDivider tone={isLight ? 'light' : 'gold'} className="my-5" />
      )}
      {align === 'left' && (
        <div
          className="h-px w-20 my-5"
          style={{
            background: isLight
              ? 'linear-gradient(90deg, #F0BC4F, transparent)'
              : 'linear-gradient(90deg, #D99A20, transparent)',
          }}
        />
      )}
      {subtitle && (
        <p
          className={`font-sans text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-heritage-ivory/80' : 'text-heritage-brown/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}

/** Smooth count-up metric that respects reduced motion */
export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
  durationMs = 1400,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setValue(to);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, durationMs, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
