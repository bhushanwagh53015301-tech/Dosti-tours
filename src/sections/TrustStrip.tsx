import { motion } from 'framer-motion';
import { Award, Map, Users, Globe, Star } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import { STATS } from '@/data/stats';
import { containerVariants, fadeUpVariants } from '@/lib/animations';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

const ICONS = { Award, Map, Users, Globe, Star };

function StatItem({ stat, index }: { stat: typeof STATS[0]; index: number }) {
  const isDecimal = stat.value % 1 !== 0;
  const { count, ref } = useCountUp({
    end: stat.value,
    duration: 2000,
    decimals: isDecimal ? 1 : 0,
  });
  const Icon = ICONS[stat.icon as keyof typeof ICONS];

  return (
    <motion.div
      ref={ref}
      variants={fadeUpVariants}
      custom={index}
      className="flex flex-col items-center gap-2 text-center px-4"
    >
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-1">
        <Icon size={22} className="text-primary" />
      </div>
      <div className="text-3xl md:text-4xl font-extrabold text-primary">
        {isDecimal ? count.toFixed(1) : count.toLocaleString('en-IN')}{stat.suffix}
      </div>
      <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
    </motion.div>
  );
}

export function TrustStrip() {
  const { ref, controls } = useInViewAnimation(0.2);

  return (
    <section className="bg-white py-10 border-y border-gray-100 shadow-sm">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 divide-x divide-gray-100">
          {STATS.map((stat, i) => (
            <StatItem key={stat.id} stat={stat} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
