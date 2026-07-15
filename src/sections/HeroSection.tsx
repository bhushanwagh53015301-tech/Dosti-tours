import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, ChevronDown, Clock3, Phone, MessageCircle, HeartHandshake } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { LOGO_PATH, PHONE, SITE_NAME, SITE_TAGLINE, WHATSAPP } from '@/lib/constants';
import { PACKAGES } from '@/data/packages';

const HERO_SLIDES = [
  {
    name: 'Narmada',
    image: 'https://dosti-tours-and-travels.vercel.app/assets/saurashtra-DaEEP_lv.jpg',
    color: '#f97316',
  },
  {
    name: 'Chardham',
    image: '/home-banners/chardham.webp',
    color: '#ec4899',
  },
  {
    name: 'Bhutan',
    image: '/home-banners/bhutan.jpg',
    color: '#a855f7',
  },
  {
    name: 'Dubai',
    image: '/home-banners/dubai.jpg',
    color: '#f59e0b',
  },
  {
    name: 'Thailand',
    image: '/home-banners/thailand.jpg',
    color: '#06b6d4',
  },
];

const wordVariants = {
  enter: { y: 40, opacity: 0 },
  center: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
  exit: { y: -40, opacity: 0, transition: { duration: 0.3 } },
};

export function HeroSection() {
  const [imgIndex, setImgIndex] = useState(0);
  const [destination, setDestination] = useState('');
  const [travelMonth, setTravelMonth] = useState('');
  const [travellers, setTravellers] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const imgTimer = setInterval(() => setImgIndex(i => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(imgTimer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = destination.trim().toLowerCase();

    if (!query) {
      navigate('/packages');
      return;
    }

    const exactMatch = PACKAGES.find(pkg =>
      pkg.title.toLowerCase() === query ||
      pkg.destination.toLowerCase() === query ||
      pkg.slug.toLowerCase() === query
    );

    if (exactMatch) {
      navigate(`/packages/${exactMatch.slug}`);
      return;
    }

    const partialMatches = PACKAGES.filter(pkg =>
      pkg.title.toLowerCase().includes(query) ||
      pkg.destination.toLowerCase().includes(query) ||
      pkg.tags.some(tag => tag.toLowerCase().includes(query))
    );

    if (partialMatches.length === 1) {
      navigate(`/packages/${partialMatches[0].slug}`);
      return;
    }

    navigate(`/packages?search=${encodeURIComponent(destination.trim())}`);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={imgIndex}
            src={HERO_SLIDES[imgIndex].image}
            alt="Dosti destinations"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <AnimatePresence>
          <motion.div
            key={imgIndex}
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0 mix-blend-screen"
            style={{ background: `radial-gradient(circle at 50% 35%, ${HERO_SLIDES[imgIndex].color}, transparent 65%)` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/30 to-primary/80" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex max-w-full items-center gap-3 rounded-full border border-white/30 bg-white/15 px-4 py-3 text-white backdrop-blur-sm mb-6"
          >
            <div className="flex h-16 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-card ring-2 ring-white/40">
              <img src={LOGO_PATH} alt={SITE_NAME} className="h-full w-full object-contain" />
            </div>
            <div className="text-left">
              <div className="font-extrabold text-base leading-tight">Dosti Tour & Travels</div>
              <div className="text-sm font-bold text-gold">{SITE_TAGLINE}</div>
              <div className="text-xs text-white/75">Trusted group departures with personal support</div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: 'easeOut' as const }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-2"
          >
            Explore with Dosti,
            <br />travel with friendship
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-6 flex min-h-[56px] items-center justify-center overflow-hidden sm:min-h-[64px]"
          >
            <span className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">Home Banner</span>
            <span className="ml-3 inline-block h-12 overflow-hidden sm:h-14">
              <AnimatePresence mode="wait">
                <motion.span
                  key={imgIndex}
                  variants={wordVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="block text-2xl font-extrabold text-[#F5A623] sm:text-3xl md:text-4xl"
                >
                  {HERO_SLIDES[imgIndex].name}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto mb-8"
          >
            Tagline: <span className="font-semibold italic text-white">{SITE_TAGLINE}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.6 }}
            className="mb-8 flex flex-wrap items-center justify-center gap-3 text-sm"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-sm">
              <Clock3 size={16} className="text-gold" />
              <span><span className="font-semibold">Opening Time:</span> Open All Days</span>
            </div>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Phone size={16} className="text-gold" />
              <span><span className="font-semibold">Call Button:</span> {PHONE}</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP}?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20tour%20packages.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <MessageCircle size={16} className="text-gold" />
              <span><span className="font-semibold">WhatsApp:</span> 8828224121</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.5 }}
            className="mb-6"
          >
            <Link
              to="/why-dosti"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-primary"
            >
              <HeartHandshake size={18} />
              Why Dosti Tours?
            </Link>
          </motion.div>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.82, duration: 0.6, ease: 'easeOut' as const }}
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
              <input
                type="month"
                value={travelMonth}
                onChange={e => setTravelMonth(e.target.value)}
                className="hide-month-picker bg-transparent text-white placeholder-white/60 text-sm font-medium w-full focus:outline-none [color-scheme:dark]"
                aria-label="Travel month"
              />
            </div>

            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3 sm:w-36">
              <Users size={18} className="text-gold flex-shrink-0" />
              <select
                value={travellers}
                onChange={e => setTravellers(e.target.value)}
                className="bg-transparent text-white/80 text-sm font-medium w-full focus:outline-none cursor-pointer"
              >
                <option value="" className="text-gray-800">Travelers</option>
                <option value="1" className="text-gray-800">1 Person</option>
                <option value="2" className="text-gray-800">2 People</option>
                <option value="3-5" className="text-gray-800">3-5 People</option>
                <option value="6+" className="text-gray-800">6+ People</option>
              </select>
            </div>

            <button type="submit" className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-xl transition-colors sm:w-auto w-full">
              <Search size={18} />
              <span>Book Now</span>
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-white/50 text-xs">Popular:</span>
            {HERO_SLIDES.map(slide => (
              <button
                key={slide.name}
                onClick={() => navigate(`/packages?search=${slide.name}`)}
                className="text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full border border-white/20 transition-all"
              >
                {slide.name}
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
