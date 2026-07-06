import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COLLECTIONS } from '@/data/collections';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

export function CuratedCollections() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <SectionHeading
            eyebrow="Curated Collections"
            title="Find Your Perfect Trip Style"
            subtitle="Whether it's romance, adventure, or a friends' reunion — we've got the perfect trip waiting for you."
            className="mb-10"
          />

          {/* Asymmetric grid */}
          <motion.div variants={fadeUpVariants} custom={2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLLECTIONS.map((col, i) => (
              <Link
                key={col.id}
                to={`/packages?tag=${col.tag}`}
                className={`group relative overflow-hidden rounded-2xl ${i === 0 || i === 3 ? 'lg:row-span-1' : ''} ${i === 0 ? 'md:col-span-2 lg:col-span-2 h-72 lg:h-80' : 'h-56 lg:h-64'}`}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">{col.packageCount} Packages</p>
                  <h3 className="text-white font-extrabold text-lg lg:text-xl leading-tight mb-2">{col.title}</h3>
                  <p className="text-white/70 text-sm mb-3">{col.subtitle}</p>
                  <span className="inline-flex items-center gap-2 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Explore Collection <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
