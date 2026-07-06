import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Star, CheckCircle, XCircle, ChevronDown, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { getPackageBySlug, PACKAGES } from '@/data/packages';
import { PackageCard } from '@/components/common/PackageCard';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { pageTransitionVariants } from '@/lib/animations';
import { PHONE } from '@/lib/constants';

export function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackageBySlug(slug || '');
  const [activeImg, setActiveImg] = useState(0);
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', group: '2', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!pkg) return <Navigate to="/packages" replace />;

  const related = PACKAGES.filter(p => p.category === pkg.category && p.id !== pkg.id).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      {/* Image Gallery */}
      <div className="relative bg-gray-900 pt-20">
        <div className="h-[50vh] md:h-[60vh] relative overflow-hidden">
          <img src={pkg.images[activeImg]} alt={pkg.title} className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {pkg.images.length > 1 && (
            <>
              <button onClick={() => setActiveImg(i => (i - 1 + pkg.images.length) % pkg.images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => setActiveImg(i => (i + 1) % pkg.images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white">
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {pkg.images.map((_, i) => (
              <button key={i} onClick={() => setActiveImg(i)} className={`w-2 h-2 rounded-full transition-all ${activeImg === i ? 'bg-white w-6' : 'bg-white/40'}`} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          {pkg.images.map((img, i) => (
            <button key={i} onClick={() => setActiveImg(i)} className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${activeImg === i ? 'border-white' : 'border-transparent opacity-60'}`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <Link to="/packages" className="text-primary text-sm flex items-center gap-1 mb-3 hover:text-accent"><ChevronLeft size={16} /> All Packages</Link>
              <div className="flex flex-wrap gap-2 mb-3">
                {pkg.badge && <Badge variant="accent">{pkg.badge}</Badge>}
                <Badge variant="primary" size="sm">{pkg.category === 'domestic' ? '🇮🇳 Domestic' : '🌍 International'}</Badge>
                {pkg.tags.slice(0, 3).map(t => <Badge key={t} variant="white" size="sm">{t}</Badge>)}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{pkg.title}</h1>
              <p className="text-gray-500 text-base">{pkg.subtitle}</p>
              <div className="flex flex-wrap gap-5 mt-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><MapPin size={15} className="text-primary" />{pkg.destination}, {pkg.country}</span>
                <span className="flex items-center gap-1.5"><Clock size={15} className="text-primary" />{pkg.duration.nights} Nights / {pkg.duration.days} Days</span>
                <span className="flex items-center gap-1.5"><Users size={15} className="text-primary" />{pkg.groupSize}</span>
                <span className="flex items-center gap-1.5"><Star size={15} className="text-gold fill-gold" />{pkg.rating} ({pkg.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-primary-50 rounded-2xl p-6">
              <h2 className="font-bold text-gray-900 text-lg mb-4">Trip Highlights</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pkg.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary */}
            <div>
              <h2 className="font-bold text-gray-900 text-lg mb-4">Day-by-Day Itinerary</h2>
              <div className="space-y-3">
                {pkg.itinerary.map(day => (
                  <div key={day.day} className="border border-gray-200 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                          D{day.day}
                        </span>
                        <span className="font-semibold text-gray-900">{day.title}</span>
                      </div>
                      <motion.div animate={{ rotate: openDay === day.day ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown size={18} className="text-primary" />
                      </motion.div>
                    </button>
                    {openDay === day.day && (
                      <div className="px-5 pb-5 border-t border-gray-100 pt-4">
                        <p className="text-gray-600 text-sm mb-3">{day.description}</p>
                        {day.activities.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {day.activities.map(a => (
                              <span key={a} className="text-xs bg-primary-50 text-primary px-2.5 py-1 rounded-full">{a}</span>
                            ))}
                          </div>
                        )}
                        {day.meals.length > 0 && (
                          <p className="text-xs text-gray-400">Meals: {day.meals.join(' · ')}</p>
                        )}
                        {day.accommodation && (
                          <p className="text-xs text-gray-400 mt-1">Stay: {day.accommodation}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-green-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> What's Included</h3>
                <ul className="space-y-2">
                  {pkg.inclusions.map((inc, i) => <li key={i} className="flex items-start gap-2 text-xs text-gray-600"><span className="text-green-500 mt-0.5">✓</span>{inc}</li>)}
                </ul>
              </div>
              <div className="bg-red-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2"><XCircle size={16} className="text-red-400" /> Not Included</h3>
                <ul className="space-y-2">
                  {pkg.exclusions.map((exc, i) => <li key={i} className="flex items-start gap-2 text-xs text-gray-600"><span className="text-red-400 mt-0.5">✗</span>{exc}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar: Pricing + Enquiry */}
          <div className="space-y-5">
            <div className="sticky top-28">
              {/* Price Card */}
              <div className="bg-white rounded-2xl shadow-card-hover border border-gray-100 p-6 mb-5">
                <div className="flex items-end gap-2 mb-1">
                  <p className="text-gray-400 text-sm line-through">₹{pkg.price.original.toLocaleString('en-IN')}</p>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    {Math.round((1 - pkg.price.discounted / pkg.price.original) * 100)}% OFF
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-primary mb-1">
                  ₹{pkg.price.discounted.toLocaleString('en-IN')}
                  <span className="text-sm font-normal text-gray-400"> /person</span>
                </p>
                <StarRating rating={pkg.rating} showNumber className="mb-4" />
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-colors">
                  <Phone size={16} /> Call to Book
                </a>
              </div>

              {/* Enquiry Form */}
              <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Send an Enquiry</h3>
                {submitted ? (
                  <div className="text-center py-6 text-green-600">
                    <CheckCircle size={32} className="mx-auto mb-2" />
                    <p className="font-semibold">Enquiry Sent!</p>
                    <p className="text-sm text-gray-500 mt-1">We'll call you within 2 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {[
                      { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your name' },
                      { label: 'Email', key: 'email', type: 'email', placeholder: 'your@email.com' },
                      { label: 'Phone', key: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                      { label: 'Travel Date', key: 'date', type: 'date', placeholder: '' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="text-xs font-semibold text-gray-500 block mb-1">{f.label}</label>
                        <input
                          type={f.type}
                          placeholder={f.placeholder}
                          required
                          value={formData[f.key as keyof typeof formData]}
                          onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                        />
                      </div>
                    ))}
                    <div>
                      <label className="text-xs font-semibold text-gray-500 block mb-1">Group Size</label>
                      <select
                        value={formData.group}
                        onChange={e => setFormData(prev => ({ ...prev, group: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                      >
                        {['1', '2', '3–5', '6–10', '10+'].map(o => <option key={o} value={o}>{o} {parseInt(o) === 1 ? 'Person' : 'People'}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-500 block mb-1">Message (optional)</label>
                      <textarea
                        rows={3}
                        placeholder="Any special requirements..."
                        value={formData.message}
                        onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none"
                      />
                    </div>
                    <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-xl transition-colors text-sm">
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Packages */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map(p => <PackageCard key={p.id} pkg={p} />)}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
