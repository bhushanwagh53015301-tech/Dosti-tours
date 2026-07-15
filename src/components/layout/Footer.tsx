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
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="mb-5 flex items-center gap-2.5">
              <div className="flex h-20 w-14 items-center justify-center rounded-xl bg-white p-2 shadow-card">
                <img src={LOGO_PATH} alt={SITE_NAME} className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-xl font-extrabold leading-none">Dosti</p>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">Tours & Travels</p>
                <p className="mt-1 text-xs font-bold text-gold">{SITE_TAGLINE}</p>
              </div>
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-white/60">
              {SITE_TAGLINE}. We plan spiritual yatras, family holidays, group tours and selected international departures with personal care from our Thane office.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-700 transition-colors hover:bg-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/40">Domestic</h4>
            <ul className="space-y-2.5">
              {domesticLinks.map(item => (
                <li key={item}>
                  <Link
                    to={`/packages?search=${encodeURIComponent(item)}`}
                    className="inline-block text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/40">International</h4>
            <ul className="space-y-2.5">
              {internationalLinks.map(item => (
                <li key={item}>
                  <Link
                    to={`/packages?search=${encodeURIComponent(item)}`}
                    className="inline-block text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/40">Quick Links</h4>
            <ul className="mb-6 space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-widest text-white/40">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <Phone size={14} className="mt-0.5 flex-shrink-0 text-accent" />
                <a href={`tel:${PHONE}`} className="hover:text-white">
                  {PHONE}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="mt-0.5 flex-shrink-0 text-accent" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-accent" />
                <span>{ADDRESS}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/45">{OWNERS}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-700 pt-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h4 className="mb-1 text-lg font-bold">Get tour updates in your inbox</h4>
              <p className="text-sm text-white/50">Receive fresh departures, festival specials and pilgrimage tour updates.</p>
            </div>
            {subscribed ? (
              <p className="font-medium text-gold">Thanks! We&apos;ll be in touch soon.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full gap-2 md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 rounded-xl border border-primary-500 bg-primary-700 px-4 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent focus:outline-none md:w-64"
                />
                <button type="submit" className="flex-shrink-0 rounded-xl bg-accent p-2.5 transition-colors hover:bg-accent-dark">
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-700 px-4 py-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-2 text-xs text-white/40 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved. Developed by{' '}
            <a
              href="https://webakoof.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 transition-colors hover:text-white"
            >
              Webakoof
            </a>
            .
          </p>
          <div className="flex items-center gap-4">
            <span>Thane office support | Spiritual, family and group departures</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
