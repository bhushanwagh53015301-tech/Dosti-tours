import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HeartHandshake, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { containerVariants, fadeUpVariants, pageTransitionVariants } from '@/lib/animations';
import { WHY_ITEMS } from '@/sections/WhyChooseDosti';

const HIGHLIGHTS = [
  'Authentic Maharashtrian home-style meals',
  'Sometimes served with special favourites like Puran Poli, Modak and Maharashtrian-style food',
  'Freshly prepared in our own kitchen',
  'Comfort-focused travel planning for families and groups',
  'Transparent guidance before booking',
  'Personal support from a Thane-based team',
];

export function WhyDostiPage() {
  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <section className="relative overflow-hidden bg-primary-900 pt-36 pb-20">
        <img
          src="https://dosti-tours-and-travels.vercel.app/assets/spiritual-BR0AP9O5.jpg"
          alt="Dosti Tours group travel"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            variants={fadeUpVariants}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-gold ring-1 ring-white/20"
          >
            <HeartHandshake size={34} />
          </motion.div>
          <motion.p variants={fadeUpVariants} custom={1} className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">
            Why Dosti Tours?
          </motion.p>
          <motion.h1 variants={fadeUpVariants} custom={2} className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Travel With Friendship, Comfort and Homely Care
          </motion.h1>
          <motion.p variants={fadeUpVariants} custom={3} className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            Dosti Tours brings together practical planning, warm support and a home-like travel experience for spiritual,
            domestic, family and group tours.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
            <motion.p variants={fadeUpVariants} className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
              Our Signature Difference
            </motion.p>
            <motion.h2 variants={fadeUpVariants} custom={1} className="mb-5 text-3xl font-extrabold text-gray-900 md:text-4xl">
              Pure Maharashtrian Home-Style Cuisine
            </motion.h2>
            <motion.div variants={fadeUpVariants} custom={2} className="rounded-2xl border border-orange-200 bg-orange-50 p-6 shadow-card">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-orange-600 shadow-sm">
                <UtensilsCrossed size={28} />
              </div>
              <p className="text-xl font-extrabold leading-relaxed text-orange-900">
                Experience the authentic taste of pure Maharashtrian home-style cuisine, freshly prepared in our own kitchen.
              </p>
              <p className="mt-4 rounded-xl bg-white px-4 py-3 text-sm font-bold leading-relaxed text-orange-800 shadow-sm">
                On selected tours, guests may also enjoy special favourites like Puran Poli, Modak and Maharashtrian-style food.
              </p>
            </motion.div>
            <motion.p variants={fadeUpVariants} custom={3} className="mt-5 text-gray-600 leading-relaxed">
              Food is not just an inclusion for us. It is part of the comfort, trust and feeling of home that travellers
              remember after the journey.
            </motion.p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="rounded-2xl bg-white p-6 shadow-card-hover">
            <h3 className="mb-5 text-xl font-extrabold text-gray-900">What You Can Expect</h3>
            <div className="space-y-4">
              {HIGHLIGHTS.map((item, index) => (
                <motion.div key={item} variants={fadeUpVariants} custom={index} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 flex-shrink-0 text-emerald-600" size={20} />
                  <span className="text-sm font-semibold leading-relaxed text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">Built Around Trust</p>
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">Reasons Families Choose Dosti</h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={fadeUpVariants} custom={index} className="rounded-2xl bg-cream p-6 shadow-card">
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon size={26} />
                  </div>
                  <h3 className="mb-2 font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
          <div className="mt-10 text-center">
            <Button as="link" to="/contact" variant="accent" size="lg" rightIcon={<ArrowRight size={18} />}>
              Send an Enquiry
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
