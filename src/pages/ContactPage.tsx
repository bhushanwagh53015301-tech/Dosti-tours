import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { pageTransitionVariants, fadeUpVariants, containerVariants } from '@/lib/animations';
import { ADDRESS, EMAIL, OFFICE_HOURS, PHONE, WHATSAPP } from '@/lib/constants';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

export function ContactPage() {
  const { ref, controls } = useInViewAnimation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', destination: '', date: '', travellers: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-primary-900 pt-36 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Get In Touch
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-white/65 text-lg">
            Tell us about your dream trip and we&apos;ll help you plan the right departure.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10">
          <div className="space-y-4">
            {[
              { icon: Phone, label: 'Call Us', value: PHONE, note: 'Shekhar Parte', href: `tel:${PHONE}` },
              { icon: Mail, label: 'Email', value: EMAIL, note: 'Tour enquiries and support', href: `mailto:${EMAIL}` },
              { icon: MapPin, label: 'Our Office', value: ADDRESS, note: 'Thane West', href: undefined },
              { icon: Clock, label: 'Office Hours', value: OFFICE_HOURS, note: 'WhatsApp support available', href: undefined },
            ].map((item, index) => {
              const Icon = item.icon;
              const card = (
                <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-gray-400">{item.label}</div>
                    <div className="font-bold text-primary break-words">{item.value}</div>
                    <div className="text-xs text-gray-500">{item.note}</div>
                  </div>
                </div>
              );

              return (
                <motion.div key={item.label} variants={fadeUpVariants} custom={index}>
                  {item.href ? (
                    <a href={item.href} className="block hover:-translate-y-1 transition-transform">
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </motion.div>
              );
            })}

            <motion.a
              variants={fadeUpVariants}
              custom={4}
              href={`https://wa.me/${WHATSAPP}?text=Hi!%20I'm%20interested%20in%20your%20tour%20packages.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl bg-green-500 text-white p-5 shadow-card hover:-translate-y-1 transition-transform"
            >
              <div className="text-xs uppercase tracking-wider text-white/70">WhatsApp</div>
              <div className="font-bold text-lg">8828224121</div>
              <div className="text-sm text-white/80">Quick replies for package enquiries</div>
            </motion.a>
          </div>

          <motion.div variants={fadeUpVariants} custom={2} className="bg-white rounded-2xl shadow-card p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
            {submitted ? (
              <div className="rounded-2xl border border-green-200 bg-green-50 px-6 py-12 text-center">
                <CheckCircle size={52} className="mx-auto mb-4 text-green-600" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">Enquiry Received Confirmation</h3>
                <p className="text-green-800 font-medium">Thank you. We&apos;ll contact you shortly on call or WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your full name' },
                    { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: 'Your phone number' },
                    { label: 'Email', key: 'email', type: 'email', placeholder: 'Optional email' },
                    { label: 'Destination', key: 'destination', type: 'text', placeholder: 'Lakshadweep, Kashmir, Ayodhya...' },
                    { label: 'Travel Date', key: 'date', type: 'date', placeholder: '' },
                    { label: 'Travellers', key: 'travellers', type: 'number', placeholder: 'No. of travellers' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="text-xs font-semibold text-gray-500 block mb-1">{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"
                        required={field.key === 'name' || field.key === 'phone'}
                        min={field.type === 'number' ? 1 : undefined}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 block mb-1">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your preferred tour, dates, budget or special requirements..."
                    value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3.5 rounded-xl transition-colors text-base">
                  Send Enquiry
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>

        <div className="mt-12 overflow-hidden rounded-2xl shadow-card">
          <iframe
            title="Dosti Tour & Travels location"
            src="https://www.google.com/maps?q=Heramb+Sankul+Uthalsar+Road+Thane+West+400601&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full border-0"
          />
        </div>
      </div>
    </motion.div>
  );
}
