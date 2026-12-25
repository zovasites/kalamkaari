import { motion, useReducedMotion } from 'framer-motion';
import { Award, Layers, RefreshCw, ShieldCheck, Sparkles, Store } from 'lucide-react';
import { CornerFlourish } from './HeritageMotifs';
import { SectionHeading } from './MotionPrimitives';

const REASONS = [
  {
    icon: Sparkles,
    number: '01',
    title: 'Traditional Collections',
    description: 'Explore culturally inspired decorative pieces.',
    accent: 'text-heritage-maroon',
  },
  {
    icon: Layers,
    number: '02',
    title: 'Wide Variety',
    description: 'Discover decor made from different materials and styles.',
    accent: 'text-heritage-green',
  },
  {
    icon: Store,
    number: '03',
    title: 'Sales & Rentals',
    description: 'Options for purchasing and renting selected collections.',
    accent: 'text-heritage-gold-dark',
  },
  {
    icon: Award,
    number: '04',
    title: 'Experience Since 2020',
    description: 'Dedicated service and experience in home decor.',
    accent: 'text-heritage-green',
  },
  {
    icon: RefreshCw,
    number: '05',
    title: 'Brass Exchange Guarantee',
    description: 'Exchange available for all brass products in any condition.',
    accent: 'text-heritage-gold-dark',
  },
  {
    icon: ShieldCheck,
    number: '06',
    title: '100% Delivery Replacement',
    description: 'Replacement and service 100% assured if any product is damaged during delivery.',
    accent: 'text-heritage-maroon',
  },
];

export function WhyChooseUsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-24 bg-heritage-ivory-warm bg-kolam-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Kalamkaari Promise"
          title="Why Choose Us?"
          subtitle="Thoughtfully curated artistry, honest service, and timeless elegance for every corner of your home and celebration."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="group relative min-w-0 rounded-2xl bg-heritage-cream border border-heritage-gold/30 p-5 sm:p-7 shadow-sm transition-shadow duration-300 hover:shadow-heritage hover:border-heritage-gold/65"
              >
                <CornerFlourish position="tr" className="opacity-40 group-hover:opacity-90 transition-opacity" />
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-heritage-ivory border border-heritage-gold/40 flex items-center justify-center transition-colors duration-300 group-hover:bg-heritage-green group-hover:border-heritage-green">
                    <Icon className={`w-5 h-5 ${item.accent} transition-colors duration-300 group-hover:text-heritage-gold-light`} />
                  </div>
                  <span className="font-serif text-3xl font-medium text-heritage-gold/45">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-heritage-green-dark leading-snug">
                  {item.title}
                </h3>
                <div className="h-[1px] w-10 bg-heritage-gold/60 my-3.5 transition-all duration-300 group-hover:w-16" />
                <p className="font-sans text-sm text-heritage-brown/85 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
