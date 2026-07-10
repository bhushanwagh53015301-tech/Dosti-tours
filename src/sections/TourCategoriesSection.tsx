import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { containerVariants, fadeUpVariants } from '@/lib/animations';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

const TOUR_TYPES = [
  { label: 'Spiritual', href: '/packages?tag=spiritual' },
  { label: 'Domestic', href: '/packages?category=domestic' },
  { label: 'International', href: '/packages?category=international' },
  { label: 'Short Tours', href: '/packages?tag=weekend' },
  { label: 'Pilgrimage', href: '/packages?tag=spiritual' },
  { label: 'Indian Tours', href: '/packages?category=domestic' },
];

export function TourCategoriesSection() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="mx-auto max-w-7xl container-padding">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants}>
          <SectionHeading
            eyebrow="Tours"
            title="Explore Tours by Type"
            subtitle="Choose from spiritual, domestic, international and short tour options in a simple list format."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOUR_TYPES.map((tour, index) => (
              <motion.div key={tour.label} variants={fadeUpVariants} custom={index}>
                <Link to={tour.href} className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                  <span className="flex items-center gap-3 font-bold text-gray-900">
                    <CheckCircle2 size={20} className="text-primary" />
                    {tour.label}
                  </span>
                  <span className="text-sm font-semibold text-accent">View</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
