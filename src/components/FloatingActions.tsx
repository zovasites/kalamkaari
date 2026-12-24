import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

export function FloatingActions() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 sm:gap-3"
      aria-label="Quick contact actions"
    >
      {/* Mobile-focused direct call shortcut */}
      <motion.a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call ${BUSINESS_INFO.shortName} at ${BUSINESS_INFO.phoneDisplay}`}
        whileHover={prefersReduced ? undefined : { scale: 1.07 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        className="sm:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-heritage-maroon text-heritage-ivory border border-heritage-gold/50 shadow-lg"
      >
        <Phone className="w-5 h-5" />
      </motion.a>

      {/* Primary Floating WhatsApp CTA with sliding icon effect */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.45 }}
      >
        {/* Mobile: compact circular icon button with official WhatsApp logo */}
        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="sm:hidden inline-flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-[#1C8E4B] shadow-[0_14px_35px_-8px_rgba(6,75,36,0.55)] hover:scale-105 transition-transform"
        >
          <img
            src="/whatsapp-logo.png"
            alt=""
            className="w-8 h-8 object-contain block"
            draggable={false}
          />
        </a>

        {/* Tablet & Desktop: sliding rotating circle-icon pill */}
        <WhatsAppIconButton
          href={buildGeneralWhatsAppUrl()}
          size="md"
          variant="whatsapp"
          ariaLabel="Enquire on WhatsApp"
          className="hidden sm:inline-flex"
        >
          WhatsApp
        </WhatsAppIconButton>
      </motion.div>
    </div>
  );
}
