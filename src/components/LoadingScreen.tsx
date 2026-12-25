import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { LotusDivider } from './HeritageMotifs';

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kalamkaari-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReduced ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 h-[100svh] z-[100] flex flex-col items-center justify-center bg-heritage-green-dark bg-green-gradient px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Loading Kalamkaari Home Decor"
        >
          <div className="pointer-events-none absolute inset-0 bg-jaali-dark opacity-75" aria-hidden="true" />
          {/* Decorative circular aura */}
          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <BrandLogo tone="light" size="xl" />
            </motion.div>

            <LotusDivider tone="light" className="my-3" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: prefersReduced ? 0 : 0.35, duration: 0.55 }}
              className="font-serif italic text-base sm:text-lg text-heritage-gold-pale tracking-wide"
            >
              Bringing Tradition &amp; Elegance to Your Home.
            </motion.p>

            {/* Golden reveal progress line */}
            <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-heritage-gold/20">
              <motion.div
                className="h-full bg-gold-gradient"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0.2 : 1.15, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
