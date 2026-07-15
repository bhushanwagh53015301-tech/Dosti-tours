import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useNavScroll } from '@/hooks/useNavScroll';
import { LOGO_PATH, NAV_LINKS, SITE_NAME, SITE_TAGLINE } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const { isScrolled, isVisible } = useNavScroll(60);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isOverlayMode = isHomePage && !isScrolled;

  return (
    <>
      <motion.header
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-30 transition-all duration-300',
          isOverlayMode
            ? 'bg-transparent py-4 md:top-8'
            : 'bg-primary-900/95 backdrop-blur-lg shadow-card py-3 md:top-8 border-b border-white/10'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div
                className={cn(
                  'flex h-14 w-12 items-center justify-center rounded-xl bg-white p-1.5 transition-shadow',
                  isOverlayMode ? 'shadow-lg ring-1 ring-white/30' : 'shadow-card'
                )}
              >
                <img
                  src={LOGO_PATH}
                  alt={SITE_NAME}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="block text-xl font-extrabold leading-none text-white">
                  Dosti
                </span>
                <span className={cn('block text-[9px] leading-none font-medium tracking-[0.18em] uppercase', isOverlayMode ? 'text-white/70' : 'text-white/55')}>
                  Tours & Travels
                </span>
                <span className={cn('mt-0.5 block text-[10px] leading-tight font-bold text-gold', isOverlayMode ? 'text-gold' : 'text-gold/90')}>
                  {SITE_TAGLINE}
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.dropdown ? (
                    <>
                      <button
                        className={cn(
                          'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          isOverlayMode ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-white/85 hover:text-white hover:bg-white/10'
                        )}
                      >
                        {link.label}
                        <ChevronDown size={14} className={cn('transition-transform', activeDropdown === link.label && 'rotate-180')} />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === link.label && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-card-hover border border-gray-100 overflow-hidden py-2"
                          >
                            {link.dropdown.map(sub => (
                              <Link
                                key={sub.label}
                                to={sub.href}
                                className="block px-4 py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-primary-50 transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={link.href || '/'}
                      className={cn(
                        'block px-3 py-2 rounded-lg text-sm font-medium transition-all',
                        location.pathname === link.href
                          ? 'text-white font-semibold'
                          : (isOverlayMode ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-white/85 hover:text-white hover:bg-white/10')
                      )}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button as="link" to="/contact" variant="accent" size="sm" className="hidden lg:inline-flex rounded-full px-5 hover:animate-none">
                Book Now
              </Button>
              <button
                onClick={() => setMobileOpen(true)}
                className={cn(
                  'lg:hidden p-2 rounded-xl transition-colors',
                  isOverlayMode ? 'text-white hover:bg-white/10' : 'text-white hover:bg-white/10'
                )}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
