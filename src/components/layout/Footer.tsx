import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { ADDRESS, EMAIL, LOGO_PATH, OWNERS, PHONE, SITE_NAME, SITE_TAGLINE, SOCIAL_LINKS } from '@/lib/constants';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '@/components/common/SocialIcons';

const domesticLinks = ['Lakshadweep', 'Panchamahabhut Yatra', 'Kashmir', 'Leh Ladakh', 'Ayodhya', 'Goa', 'Saurashtra'];
const internationalLinks = ['Thailand', 'Bhutan', 'Nepal', 'Andaman', 'Pattaya Bangkok', 'Custom departures'];
const quickLinks = [
  { label: 'About Dosti Tour & Travels', href: '/about' },
  { label: 'All Packages', href: '/packages' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
];

const socials = [
  { icon: FacebookIcon, href: SOCIAL_LINKS.facebook },
  { icon: InstagramIcon, href: SOCIAL_LINKS.instagram },
  { icon: YoutubeIcon, href: SOCIAL_LINKS.youtube },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <img src={LOGO_PATH} alt={SITE_NAME} className="w-12 h-16 rounded-xl object-cover shadow-card" />
              <div>
                <p className="font-extrabold text-xl leading-none">Dosti</p>
                <p className="text-white/50 text-xs font-medium uppercase tracking-[0.2em]">Tour & Travels</p>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              {SITE_TAGLINE}. We plan spiritual yatras, family holidays, group tours and selected international departures with personal care from our Thane office.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-primary-700 flex items-center justify-center hover:bg-accent transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">Domestic</h4>
            <ul className="space-y-2.5">
              {domesticLinks.map(item => (
                <li key={item}>
                  <Link to={`/packages?search=${encodeURIComponent(item)}`} className="text-white/60 hover:text-white text-sm transition-colors inline-block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">International</h4>
            <ul className="space-y-2.5">
              {internationalLinks.map(item => (
                <li key={item}>
                  <Link to={`/packages?search=${encodeURIComponent(item)}`} className="text-white/60 hover:text-white text-sm transition-colors inline-block">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-4">Quick Links</h4>
            <ul className="space-y-2.5 mb-6">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/60 hover:text-white text-sm transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-3">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 text-accent flex-shrink-0" />
                <a href={`tel:${PHONE}`} className="hover:text-white">{PHONE}</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 text-accent flex-shrink-0" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 text-accent flex-shrink-0" />
                <span>{ADDRESS}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/45">{OWNERS}</p>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-primary-700">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-bold text-lg mb-1">Get tour updates in your inbox</h4>
              <p className="text-white/50 text-sm">Receive fresh departures, festival specials and pilgrimage tour updates.</p>
            </div>
            {subscribed ? (
              <p className="text-gold font-medium">Thanks! We&apos;ll be in touch soon.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-primary-700 border border-primary-500 text-white placeholder-white/40 text-sm focus:outline-none focus:border-accent"
                />
                <button type="submit" className="p-2.5 rounded-xl bg-accent hover:bg-accent-dark transition-colors flex-shrink-0">
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-700 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Thane office support • Spiritual, family and group departures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
