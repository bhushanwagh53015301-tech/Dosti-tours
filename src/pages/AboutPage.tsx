import { motion } from 'framer-motion';
import { Award, Heart, Shield, Target } from 'lucide-react';
import { pageTransitionVariants, fadeUpVariants, containerVariants } from '@/lib/animations';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { ADDRESS, EMAIL, OWNERS, PHONE } from '@/lib/constants';

const VALUES = [
  {
    icon: Target,
    title: 'Vision',
    description: 'To be a trusted travel partner for meaningful, well-planned journeys that connect families, faith and friendship.',
  },
  {
    icon: Heart,
    title: 'Mission',
    description: 'Deliver hassle-free travel experiences with transparent pricing, comfortable stays and warm personal service.',
  },
  {
    icon: Award,
    title: 'Experience',
    description: 'Years of guiding pilgrims, families and adventure groups across India with practical support from start to finish.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'Clear communication, comfort-first departures and personal attention before, during and after every journey.',
  },
];

const TRUST_POINTS = [
  'Transparent pricing with no hidden costs',
  'Hand-picked, clean and comfortable hotels',
  'Experienced tour managers on every trip',
  'Personal attention before, during and after travel',
];

export function AboutPage() {
  const { ref, controls } = useInViewAnimation();

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <div className="relative bg-primary-900 pt-36 pb-18 overflow-hidden">
        <img
          src="https://dosti-tours-and-travels.vercel.app/assets/spiritual-BR0AP9O5.jpg"
          alt="Dosti spiritual journeys"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.span variants={fadeUpVariants} className="text-gold text-xs font-bold uppercase tracking-widest block mb-3">
            Our Story
          </motion.span>
          <motion.h1 variants={fadeUpVariants} custom={1} className="text-4xl md:text-6xl font-extrabold text-white mb-5">
            About Dosti Tour & Travels
          </motion.h1>
          <motion.p variants={fadeUpVariants} custom={2} className="text-white/75 text-lg">
            Dosti Tour & Travels is a reliable travel agency based in Thane, helping travellers plan comfortable,
            well-managed and memorable journeys across India.
          </motion.p>
        </div>
      </div>

      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img
              src="https://dosti-tours-and-travels.vercel.app/assets/spiritual-BR0AP9O5.jpg"
              alt="Spiritual journey"
              className="rounded-2xl shadow-card-hover w-full"
            />
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-5">Company Profile</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Dosti Tour & Travels is led by {OWNERS} from our office in Thane West. We specialise in spiritual
                  tours, family tours, group tours, adventure tours and customised domestic travel packages.
                </p>
                <p>
                  Over the years we have built a loyal community of pilgrims, families and adventure travellers who
                  return to us trip after trip.
                </p>
                <p>
                  We design every journey with care: comfortable transport, carefully chosen stays, practical planning
                  and tour support that feels personal.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href={`tel:${PHONE}`} className="bg-white rounded-2xl shadow-card p-4">
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Call</p>
                  <p className="font-bold text-primary">{PHONE}</p>
                </a>
                <a href={`mailto:${EMAIL}`} className="bg-white rounded-2xl shadow-card p-4">
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Email</p>
                  <p className="font-bold text-primary break-all">{EMAIL}</p>
                </a>
              </div>
              <div className="mt-4 bg-white rounded-2xl shadow-card p-4">
                <p className="text-xs text-gray-400 uppercase tracking-widest">Office</p>
                <p className="text-sm text-gray-600">{ADDRESS}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants}>
            <div className="text-center mb-10">
              <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">What We Stand For</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Vision, Mission and Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map((value, i) => {
                const Icon = value.icon;
                return (
                  <motion.div key={value.title} variants={fadeUpVariants} custom={i} className="p-6 bg-primary-50 rounded-2xl">
                    <Icon size={28} className="text-primary mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-10">
            <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">Why Customers Trust Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Personal, Practical, Reliable</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_POINTS.map(point => (
              <div key={point} className="bg-white rounded-2xl p-5 shadow-card text-sm text-gray-700 font-medium">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
