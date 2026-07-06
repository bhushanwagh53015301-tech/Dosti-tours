import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PackageCard } from '@/components/common/PackageCard';
import { getFeaturedPackages } from '@/data/packages';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { fadeUpVariants, containerVariants } from '@/lib/animations';

import 'swiper/css';
import 'swiper/css/pagination';

const featured = getFeaturedPackages();

export function FeaturedPackages() {
  const { ref, controls } = useInViewAnimation();
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Handpicked for You"
              title="Featured Tour Packages"
              subtitle="Our most-loved, best-reviewed trips curated by our expert travel team."
              align="left"
            />
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="w-10 h-10 rounded-xl border-2 border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="w-10 h-10 rounded-xl border-2 border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Carousel */}
          <motion.div variants={fadeUpVariants} custom={2}>
            <Swiper
              modules={[Navigation, Pagination, Autoplay, A11y]}
              onSwiper={swiper => (swiperRef.current = swiper)}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                480:  { slidesPerView: 1.3, spaceBetween: 16 },
                640:  { slidesPerView: 1.8, spaceBetween: 18 },
                768:  { slidesPerView: 2.2, spaceBetween: 20 },
                1024: { slidesPerView: 3,   spaceBetween: 22 },
                1280: { slidesPerView: 3.3, spaceBetween: 24 },
              }}
              autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
              loop={true}
              grabCursor={true}
              className="!pb-10"
            >
              {featured.map(pkg => (
                <SwiperSlide key={pkg.id}>
                  <PackageCard pkg={pkg} />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
