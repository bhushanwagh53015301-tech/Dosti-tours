import { motion } from 'framer-motion';
import { Church, Users, Bus, Map, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SERVICES } from '@/data/services';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

const ICONS = { Church, Users, Bus, Map };

const colorMap: Record<string, { bg: string; icon: string; btn: string }> = {
  primary: { bg: 'from-primary/10 to-primary/5', icon: 'text-primary bg-primary/10', btn: 'bg-primary text-white hover:bg-primary-600' },
  accent: { bg: 'from-accent/10 to-accent/5', icon: 'text-accent bg-accent/10', btn: 'bg-accent text-white hover:bg-accent-dark' },
  gold: { bg: 'from-gold/10 to-gold/5', icon: 'text-gold-dark bg-gold/10', btn: 'bg-gold text-white hover:bg-gold-dark' },
};

export function OurServices() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <SectionHeading
            eyebrow="What We Offer"
            title="Travel Support That Feels Personal"
            subtitle="From spiritual circuits to family departures, we handle planning, coordination and support with a practical human touch."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, i) => {
              const Icon = ICONS[service.icon as keyof typeof ICONS];
              const colors = colorMap[service.color] || colorMap.primary;

              return (
                <motion.div
                  key={service.id}
                  variants={fadeUpVariants}
                  custom={i}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', bounce: 0.4 }}
                  className={`group rounded-2xl border border-gray-100 bg-white bg-gradient-to-br ${colors.bg} p-6 shadow-card transition-shadow hover:shadow-card-hover`}
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${colors.icon}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-gray-900">{service.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-500">{service.description}</p>
                  <button className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors group-hover:gap-3 ${colors.btn}`}>
                    Book Now <ArrowRight size={14} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
