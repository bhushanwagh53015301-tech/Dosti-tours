import { MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { ALT_PHONES, OFFICE_HOURS, PHONE, SOCIAL_LINKS } from '@/lib/constants';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/common/SocialIcons';

const socials = [
  { icon: FacebookIcon, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
  { icon: InstagramIcon, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { icon: YoutubeIcon, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
];

export function TopBar() {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-primary-800 text-white/80 text-xs py-2 px-4 hidden md:block fixed top-0 left-0 right-0 z-40"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MapPin size={12} className="text-gold" />
          <span>Thane-based tours across India and selected international departures</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Phone size={12} className="text-gold" />
            <a href={`tel:${PHONE}`} className="hover:text-white transition-colors font-medium">
              {PHONE}
            </a>
            <span className="text-white/40">/</span>
            <span>{ALT_PHONES.join(' / ')}</span>
          </div>
          <span className="text-white/40">|</span>
          <span>{OFFICE_HOURS}</span>
          <span className="text-white/40">|</span>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hover:text-white transition-colors"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
