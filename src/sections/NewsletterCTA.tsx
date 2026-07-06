import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

export function NewsletterCTA() {
  const { ref, controls } = useInViewAnimation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FF6B35 0%, #F5A623 50%, #0F4C75 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/5 translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium px-4 py-2 rounded-full">
            <Sparkles size={14} className="text-white" />
            Exclusive Subscriber Deals — Save up to 20%
          </motion.div>

          <motion.h2 variants={fadeUpVariants} custom={1} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Get Exclusive Deals<br />Delivered to Your Inbox
          </motion.h2>

          <motion.p variants={fadeUpVariants} custom={2} className="text-white/80 text-base max-w-lg">
            Join 25,000+ travelers who receive our handpicked deals, travel inspiration, and early-bird offers every week.
          </motion.p>

          <motion.div variants={fadeUpVariants} custom={3} className="w-full max-w-md">
            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-white font-semibold">
                🎉 You're in! Check your inbox for a welcome gift.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-5 py-3.5 rounded-xl bg-white text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-white font-semibold px-5 py-3.5 rounded-xl transition-colors shadow-lg text-sm flex-shrink-0"
                >
                  <Send size={16} />
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-white/60 text-xs mt-3">No spam, ever. Unsubscribe anytime. We respect your privacy.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
