import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DestinationCard } from '@/components/common/DestinationCard';
import { DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '@/data/destinations';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';
import { cn } from '@/lib/cn';

import 'swiper/css';

const TABS = ['Domestic', 'International'] as const;

export function TrendingDestinations() {
  const [activeTab, setActiveTab] = useState<'Domestic' | 'International'>('Domestic');
  const { ref, controls } = useInViewAnimation();
  const destinations = activeTab === 'Domestic' ? DOMESTIC_DESTINATIONS : INTERNATIONAL_DESTINATIONS;

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-8">
            <SectionHeading
              eyebrow="Explore the World"
              title="Trending Destinations"
              subtitle="From Himalayan valleys to tropical islands — your dream destination is waiting."
              align="left"
            />

            {/* Tabs */}
            <motion.div variants={fadeUpVariants} className="flex bg-gray-100 rounded-2xl p-1 flex-shrink-0">
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors z-10',
                    activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="tab-pill"
                      className="absolute inset-0 bg-primary rounded-xl"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              ))}
            </motion.div>
          </div>

          {/* Destinations Grid / Carousel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Swiper
                modules={[Autoplay]}
                spaceBetween={16}
                slidesPerView={2}
                breakpoints={{
                  480:  { slidesPerView: 2.3, spaceBetween: 14 },
                  640:  { slidesPerView: 3,   spaceBetween: 16 },
                  768:  { slidesPerView: 4,   spaceBetween: 18 },
                  1024: { slidesPerView: 5,   spaceBetween: 20 },
                  1280: { slidesPerView: 7,   spaceBetween: 20 },
                }}
                autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                grabCursor={true}
                loop={false}
              >
                {destinations.map(dest => (
                  <SwiperSlide key={dest.id}>
                    <DestinationCard destination={dest} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
