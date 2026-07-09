import { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Sparkles } from 'lucide-react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

export function NewsletterCTA() {
  const { ref, controls } = useInViewAnimation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [requested, setRequested] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (phoneNumber.trim()) {
      setRequested(true);
    }
  };

  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        background: 'linear-gradient(135deg, #FF6B35 0%, #F5A623 52%, #0F4C75 100%)',
      }}
    >
      <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
      <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-white/5" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid items-center gap-8 lg:grid-cols-[320px_minmax(0,1fr)]"
        >
          <motion.div variants={fadeUpVariants} custom={1} className="mx-auto w-full max-w-[320px] lg:mx-0">
            <div className="relative">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-3 top-4 z-10 rounded-2xl bg-white/20 px-4 py-3 text-white shadow-xl backdrop-blur-sm"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Easy Booking</div>
                <div className="mt-1 text-sm font-bold">Quick travel help</div>
              </motion.div>

              <div className="overflow-hidden rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-[22px]">
                  <img
                    src="/home-banners/thailand.jpg"
                    alt="Tropical travel destination"
                    className="block h-[260px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                      <Sparkles size={12} />
                      Travel inspiration
                    </div>
                    <p className="mt-3 max-w-[220px] text-sm font-bold leading-snug">
                      Simple planning and personal support for your next trip.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-3 right-3 z-10 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm"
              >
                Trusted Tour Support
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} custom={2} className="w-full">
            <div className="rounded-[32px] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                <Sparkles size={14} className="text-white" />
                Quick Tour Help for Your Next Trip
              </div>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Plan your journey
                <br />
                with a quick callback
              </h2>

              <p className="mt-4 max-w-2xl text-base text-white/85">
                Share your mobile number and our team will connect with you for dates, pricing and the right tour package.
              </p>

              <div className="mt-6 rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                {requested ? (
                  <div className="rounded-2xl bg-white/15 px-5 py-5 text-sm font-semibold text-white">
                    Thanks. We&apos;ll contact you shortly for your tour plan.
                  </div>
                ) : (
                  <>
                    <div className="mb-4 text-sm font-medium text-white/75">
                      Enter your number and we&apos;ll help you choose the best package.
                    </div>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row">
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={e => setPhoneNumber(e.target.value)}
                        placeholder="Enter your mobile number"
                        required
                        className="min-w-0 flex-1 rounded-2xl bg-white px-5 py-4 text-sm text-gray-800 placeholder-gray-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-primary-600"
                      >
                        <PhoneCall size={16} />
                        Get a Call Back
                      </button>
                    </form>
                    <p className="mt-3 text-xs text-white/65">One simple step. No long form, no spam.</p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
