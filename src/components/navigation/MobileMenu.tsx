import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, PHONE, SITE_TAGLINE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const itemVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.07, duration: 0.4, ease: 'easeOut' as const },
  }),
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
          <motion.div
            key="menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' as const }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-primary z-50 flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-primary-400">
              <div>
                <p className="text-white font-extrabold text-xl">Dosti Tours &amp; Travels</p>
                <p className="text-white/60 text-xs">Spiritual, family and group departures</p>
                <p className="mt-1 text-gold text-xs font-bold">{SITE_TAGLINE}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-primary-600 transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-6 py-8 space-y-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div key={link.label} custom={i} variants={itemVariants} initial="hidden" animate="visible">
                  {link.dropdown ? (
                    <div>
                      <p className="text-white/50 text-xs font-bold uppercase tracking-widest px-2 pt-4 pb-2">{link.label}</p>
                      {link.dropdown.map(sub => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          onClick={onClose}
                          className="flex items-center justify-between px-3 py-3 rounded-xl text-white/80 hover:text-white hover:bg-primary-600 transition-colors text-sm"
                        >
                          {sub.label}
                          <ChevronRight size={14} className="text-white/40" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      to={link.href || '/'}
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-3.5 rounded-xl text-white font-medium hover:bg-primary-600 transition-colors"
                    >
                      {link.label}
                      <ChevronRight size={16} className="text-white/40" />
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* CTA */}
            <div className="px-6 pb-8 space-y-3">
              <Button as="link" to="/contact" variant="accent" size="lg" fullWidth onClick={onClose}>
                Book Now
              </Button>
              <a
                href={`tel:${PHONE}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-primary-400 text-white/70 hover:text-white hover:border-white/50 transition-colors text-sm"
              >
                <Phone size={16} />
                {PHONE}
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
