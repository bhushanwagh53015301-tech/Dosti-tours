import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialCard } from '@/components/common/TestimonialCard';
import { TESTIMONIALS } from '@/data/testimonials';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

import 'swiper/css';
import 'swiper/css/pagination';

export function Testimonials() {
  const { ref, controls } = useInViewAnimation();
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-cream">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Stories from Family"
              title="Google Page Reviews Can Be Shown Here"
              subtitle="Add selected Google page reviews here to show real family feedback and build confidence before enquiry."
              align="left"
            />
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => swiperRef.current?.slidePrev()} className="w-10 h-10 rounded-xl border-2 border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => swiperRef.current?.slideNext()} className="w-10 h-10 rounded-xl border-2 border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <motion.div variants={fadeUpVariants} custom={2}>
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={swiper => (swiperRef.current = swiper)}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640:  { slidesPerView: 1.5 },
                768:  { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
              loop={true}
              grabCursor={true}
              className="!pb-10"
            >
              {TESTIMONIALS.map(t => (
                <SwiperSlide key={t.id} className="h-auto">
                  <TestimonialCard testimonial={t} />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
