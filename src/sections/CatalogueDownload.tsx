import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, MessageCircle, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { containerVariants, fadeUpVariants } from '@/lib/animations';
import { WHATSAPP } from '@/lib/constants';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';

const CATALOGUE_URL = '/dosti-catalogue.pdf';

export function CatalogueDownload() {
  const { ref, controls } = useInViewAnimation();
  const [mobile, setMobile] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanMobile = mobile.trim();

    if (!cleanMobile) return;

    const lead = {
      mobile: cleanMobile,
      source: 'Homepage PDF Catalogue',
      capturedAt: new Date().toISOString(),
    };

    const existingLeads = JSON.parse(localStorage.getItem('catalogueLeads') || '[]') as typeof lead[];
    localStorage.setItem('catalogueLeads', JSON.stringify([...existingLeads, lead]));

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`PDF Catalogue download request. Mobile number: ${cleanMobile}`)}`,
      '_blank',
      'noopener,noreferrer'
    );

    const link = document.createElement('a');
    link.href = CATALOGUE_URL;
    link.download = 'dosti-tours-catalogue.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setSubmitted(true);
  };

  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl container-padding">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants} className="grid grid-cols-1 gap-8 rounded-2xl bg-primary-900 p-6 shadow-card-hover sm:p-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="PDF Catalogue"
              title="Download Our Tour Catalogue"
              subtitle="Enter your mobile number to receive the latest Dosti Tours catalogue and let our team know you are interested."
              align="left"
              light
              className="mb-6"
            />
            <motion.div variants={fadeUpVariants} custom={3} className="grid grid-cols-1 gap-3 text-sm text-white/80 sm:grid-cols-3">
              {[
                { icon: FileText, text: 'Tour options in one place' },
                { icon: Phone, text: 'Mobile number captured' },
                { icon: MessageCircle, text: 'WhatsApp lead alert' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2">
                    <Icon size={16} className="text-gold" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.form variants={fadeUpVariants} custom={2} onSubmit={handleSubmit} className="rounded-2xl bg-white p-5 shadow-card">
            <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-400">Mobile Number</label>
            <input
              type="tel"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              placeholder="Enter your mobile number"
              required
              className="mb-4 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:outline-none"
            />
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-dark">
              <Download size={18} />
              Download PDF Catalogue
            </button>
            {submitted && (
              <p className="mt-3 text-center text-xs font-semibold text-green-700">
                Thank you. Your mobile number has been captured and the catalogue download has started.
              </p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
