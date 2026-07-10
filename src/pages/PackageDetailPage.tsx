import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Users,
  XCircle,
} from 'lucide-react';
import { getPackageBySlug, PACKAGES } from '@/data/packages';
import { PackageCard } from '@/components/common/PackageCard';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { pageTransitionVariants } from '@/lib/animations';
import { PHONE, WHATSAPP } from '@/lib/constants';

export function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackageBySlug(slug || '');
  const [activeImg, setActiveImg] = useState(0);
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    group: '2',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!pkg) {
    return <Navigate to="/packages" replace />;
  }

  const related = PACKAGES.filter((item) => item.category === pkg.category && item.id !== pkg.id).slice(0, 3);
  const hasPrice = pkg.price.discounted > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <div className="relative bg-gray-900 pt-20">
        <div className="relative h-[50vh] overflow-hidden md:h-[60vh]">
          <img src={pkg.images[activeImg]} alt={pkg.title} className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {pkg.images.length > 1 && (
            <>
              <button
                onClick={() => setActiveImg((index) => (index - 1 + pkg.images.length) % pkg.images.length)}
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setActiveImg((index) => (index + 1) % pkg.images.length)}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {pkg.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveImg(index)}
                className={`h-2 rounded-full transition-all ${activeImg === index ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 right-4 flex gap-2">
          {pkg.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImg(index)}
              className={`overflow-hidden rounded-lg border-2 transition-all ${activeImg === index ? 'border-white' : 'border-transparent opacity-60'}`}
            >
              <img src={image} alt="" className="h-10 w-14 object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <Link to="/packages" className="mb-3 flex items-center gap-1 text-sm text-primary hover:text-accent">
                <ChevronLeft size={16} /> All Packages
              </Link>

              <div className="mb-3 flex flex-wrap gap-2">
                {pkg.badge && <Badge variant="accent">{pkg.badge}</Badge>}
                <Badge variant="primary" size="sm">
                  {pkg.category === 'domestic' ? 'Domestic' : 'International'}
                </Badge>
                {pkg.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="white" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="mb-2 text-3xl font-extrabold text-gray-900 md:text-4xl">{pkg.title}</h1>
              <p className="text-base text-gray-500">{pkg.subtitle}</p>

              <div className="mt-4 flex flex-wrap gap-5 text-sm text-gray-600">
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} className="text-primary" />
                  {pkg.destination}, {pkg.country}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={15} className="text-primary" />
                  {pkg.duration.nights} Nights / {pkg.duration.days} Days
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={15} className="text-primary" />
                  {pkg.groupSize}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={15} className="fill-gold text-gold" />
                  {pkg.rating} ({pkg.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-primary-50 p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Trip Highlights</h2>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {pkg.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-bold text-gray-900">Day-by-Day Itinerary</h2>
              <div className="space-y-3">
                {pkg.itinerary.map((day) => (
                  <div key={day.day} className="overflow-hidden rounded-2xl border border-gray-200">
                    <button
                      onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xs font-bold text-white">
                          D{day.day}
                        </span>
                        <span className="font-semibold text-gray-900">{day.title}</span>
                      </div>
                      <motion.div animate={{ rotate: openDay === day.day ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown size={18} className="text-primary" />
                      </motion.div>
                    </button>

                    {openDay === day.day && (
                      <div className="border-t border-gray-100 px-5 pb-5 pt-4">
                        <p className="mb-3 text-sm text-gray-600">{day.description}</p>

                        {day.activities.length > 0 && (
                          <div className="mb-3 flex flex-wrap gap-2">
                            {day.activities.map((activity) => (
                              <span key={activity} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs text-primary">
                                {activity}
                              </span>
                            ))}
                          </div>
                        )}

                        {day.meals.length > 0 && <p className="text-xs text-gray-400">Meals: {day.meals.join(' · ')}</p>}
                        {day.accommodation && <p className="mt-1 text-xs text-gray-400">Stay: {day.accommodation}</p>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-primary-100 bg-white p-6 shadow-card">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-accent">Tour Format</p>
                  <h2 className="text-xl font-extrabold text-gray-900">Everything Shared Clearly</h2>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi! Please send me the WhatsApp itinerary for ${pkg.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-600"
                >
                  <MessageCircle size={17} />
                  WhatsApp Itinerary
                </a>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Highlights ✔',
                  'Itinerary ✔',
                  'Inclusion - Refer to Catalogue',
                  'Exclusion - Shared before confirmation',
                  'Pricing Policy',
                  'Cancellation Policy',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-gray-700">
                    <FileText size={16} className="text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-green-50 p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
                  <CheckCircle size={16} className="text-green-500" /> What's Included
                </h3>
                <ul className="space-y-2">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="mt-0.5 text-green-500">+</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-red-50 p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
                  <XCircle size={16} className="text-red-400" /> Not Included
                </h3>
                <ul className="space-y-2">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="mt-0.5 text-red-400">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="sticky top-28">
              <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-card-hover">
                {hasPrice ? (
                  <>
                    <div className="mb-1 flex items-end gap-2">
                      <p className="text-sm text-gray-400 line-through">Rs. {pkg.price.original.toLocaleString('en-IN')}</p>
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
                        {Math.round((1 - pkg.price.discounted / pkg.price.original) * 100)}% OFF
                      </span>
                    </div>
                    <p className="mb-1 text-3xl font-extrabold text-primary">
                      {pkg.price.currency}
                      {pkg.price.discounted.toLocaleString('en-IN')}
                      <span className="text-sm font-normal text-gray-400"> /person</span>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Brochure package</p>
                    <p className="mb-1 text-3xl font-extrabold text-primary">Price on request</p>
                    <p className="mb-1 text-sm text-gray-500">Call or send an enquiry for current dates and pricing.</p>
                  </>
                )}

                <StarRating rating={pkg.rating} showNumber className="mb-4" />

                <a
                  href={`tel:${PHONE.replace(/\s/g, '')}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <Phone size={16} /> Call to Book
                </a>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
                <h3 className="mb-4 font-bold text-gray-900">Send an Enquiry</h3>

                {submitted ? (
                  <div className="py-6 text-center text-green-600">
                    <CheckCircle size={32} className="mx-auto mb-2" />
                    <p className="font-semibold">Enquiry Sent!</p>
                    <p className="mt-1 text-sm text-gray-500">We&apos;ll call you within 2 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {[
                      { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your name' },
                      { label: 'Email', key: 'email', type: 'email', placeholder: 'your@email.com' },
                      { label: 'Phone', key: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="mb-1 block text-xs font-semibold text-gray-500">{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          required
                          value={formData[field.key as keyof typeof formData]}
                          onChange={(event) => setFormData((prev) => ({ ...prev, [field.key]: event.target.value }))}
                          className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                        />
                      </div>
                    ))}

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-500">Group Size</label>
                      <select
                        value={formData.group}
                        onChange={(event) => setFormData((prev) => ({ ...prev, group: event.target.value }))}
                        className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                      >
                        {['1', '2', '3-5', '6-10', '10+'].map((option) => (
                          <option key={option} value={option}>
                            {option} {option === '1' ? 'Person' : 'People'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-gray-500">Message (optional)</label>
                      <textarea
                        rows={3}
                        placeholder="Any special requirements..."
                        value={formData.message}
                        onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
                        className="w-full resize-none rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                      />
                    </div>

                    <button type="submit" className="w-full rounded-xl bg-accent py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark">
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-extrabold text-gray-900">You May Also Like</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PackageCard key={item.id} pkg={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
