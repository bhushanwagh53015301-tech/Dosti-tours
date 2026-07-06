import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';
import { FAQS } from '@/data/faqs';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';
import { Phone } from 'lucide-react';
import { PHONE } from '@/lib/constants';

export function FAQSection() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          {/* Left: Heading + CTA */}
          <div>
            <SectionHeading
              eyebrow="Got Questions?"
              title="Frequently Asked Questions"
              subtitle="We've answered the most common questions travelers have before booking. Don't see yours? Just ask!"
              align="left"
            />
            <motion.div variants={fadeUpVariants} custom={3} className="mt-8 p-6 bg-primary rounded-2xl text-white">
              <h4 className="font-bold text-lg mb-2">Still have questions?</h4>
              <p className="text-white/70 text-sm mb-4">Our travel experts are available Mon–Sat, 9am–8pm to help you plan your perfect trip.</p>
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-5 py-2.5 rounded-xl hover:bg-cream transition-colors text-sm"
              >
                <Phone size={16} />
                Call {PHONE}
              </a>
            </motion.div>
          </div>

          {/* Right: Accordion */}
          <motion.div variants={fadeUpVariants} custom={1}>
            <Accordion items={FAQS.slice(0, 6)} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
