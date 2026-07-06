import { motion } from 'framer-motion';
import { Shield, Gem, Headphones, BadgeDollarSign, Sliders } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

const WHY_ITEMS = [
  {
    icon: Shield,
    title: 'Transparent Pricing',
    description: 'Clear communication, no hidden costs and honest package guidance before you confirm your tour.',
    color: 'bg-primary-50 text-primary',
  },
  {
    icon: Gem,
    title: 'Comfort-First Planning',
    description: 'Hand-picked stays, practical routing and pacing designed to suit families, senior travellers and pilgrimage groups.',
    color: 'bg-accent/10 text-accent',
  },
  {
    icon: Headphones,
    title: 'Personal Support',
    description: 'You are dealing with a real Thane-based team that stays available before, during and after the journey.',
    color: 'bg-gold/10 text-gold-dark',
  },
  {
    icon: BadgeDollarSign,
    title: 'Value-Focused Tours',
    description: 'Group departures and curated itineraries help keep the trip organised without compromising on the core experience.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Sliders,
    title: 'Flexible Packages',
    description: 'Choose brochure departures or ask for a customised route based on destination, dates and group size.',
    color: 'bg-violet-50 text-violet-600',
  },
];

export function WhyChooseDosti() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants} className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Why Dosti?"
            title="We Plan Tours With Practical Care"
            subtitle="The business is built around spiritual routes, family comfort, group coordination and direct customer support."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {WHY_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUpVariants}
                  custom={index}
                  className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group text-center flex flex-col items-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                    className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-4`}
                  >
                    <Icon size={26} />
                  </motion.div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
