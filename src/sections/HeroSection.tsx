import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { WHATSAPP } from '@/lib/constants';

const HERO_IMAGES = [
  'https://dosti-tours-and-travels.vercel.app/assets/hero-beach-BixBB0NJ.jpg',
  'https://dosti-tours-and-travels.vercel.app/assets/kashmir-BT63mUPl.jpg',
  'https://dosti-tours-and-travels.vercel.app/assets/spiritual-BR0AP9O5.jpg',
  'https://dosti-tours-and-travels.vercel.app/assets/saurashtra-DaEEP_lv.jpg',
];

const ROTATING_WORDS = ['Lakshadweep', 'Kashmir', 'Ayodhya', 'Ladakh', 'Panchamahabhut', 'Thailand'];

const wordVariants = {
  enter: { y: 40, opacity: 0 },
  center: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
  exit: { y: -40, opacity: 0, transition: { duration: 0.3 } },
};

export function HeroSection() {
  const [imgIndex, setImgIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const imgTimer = setInterval(() => setImgIndex(i => (i + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(imgTimer);
  }, []);

  useEffect(() => {
    const wordTimer = setInterval(() => setWordIndex(i => (i + 1) % ROTATING_WORDS.length), 2500);
    return () => clearInterval(wordTimer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/packages${destination ? `?search=${encodeURIComponent(destination)}` : ''}`);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={imgIndex}
            src={HERO_IMAGES[imgIndex]}
            alt="Dosti destinations"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/20 to-primary/75" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm font-medium px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            Thane-based spiritual, family and group tours
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: 'easeOut' as const }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-2"
          >
            Scenic journeys for families,
            <br />groups and soulful getaways
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="h-14 sm:h-16 flex items-center justify-center mb-6 overflow-hidden"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white/80">Explore </span>
            <span className="inline-block overflow-hidden ml-2 h-12 sm:h-14">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  variants={wordVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="block text-2xl sm:text-3xl md:text-4xl font-extrabold text-gold"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white/75 text-base sm:text-lg max-w-xl mx-auto mb-10"
          >
            From beaches to spiritual routes, Dosti plans practical departures with comfort and personal support at the center.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6, ease: 'easeOut' as const }}
            className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-2 shadow-glass flex flex-col sm:flex-row gap-2"
          >
            <div className="flex-1 flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
              <MapPin size={18} className="text-gold flex-shrink-0" />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                className="bg-transparent text-white placeholder-white/60 text-sm font-medium w-full focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3 sm:w-40">
              <Calendar size={18} className="text-gold flex-shrink-0" />
              <input type="text" placeholder="When?" className="bg-transparent text-white placeholder-white/60 text-sm font-medium w-full focus:outline-none" />
            </div>

            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3 sm:w-36">
              <Users size={18} className="text-gold flex-shrink-0" />
              <select className="bg-transparent text-white/80 text-sm font-medium w-full focus:outline-none cursor-pointer">
                <option value="" className="text-gray-800">Travelers</option>
                <option value="1" className="text-gray-800">1 Person</option>
                <option value="2" className="text-gray-800">2 People</option>
                <option value="3-5" className="text-gray-800">3-5 People</option>
                <option value="6+" className="text-gray-800">6+ People</option>
              </select>
            </div>

            <button type="submit" className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-xl transition-colors sm:w-auto w-full">
              <Search size={18} />
              <span>Search</span>
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.6 }}
            className="mt-4"
          >
            <a
              href={`https://wa.me/${WHATSAPP}?text=Hi!%20I'm%20interested%20in%20your%20tour%20packages.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5"
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-white/50 text-xs">Popular:</span>
            {['Lakshadweep', 'Panchamahabhut', 'Kashmir', 'Ayodhya', 'Goa', 'Thailand'].map(dest => (
              <button
                key={dest}
                onClick={() => navigate(`/packages?search=${dest}`)}
                className="text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full border border-white/20 transition-all"
              >
                {dest}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}>
          <ChevronDown size={24} className="text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
