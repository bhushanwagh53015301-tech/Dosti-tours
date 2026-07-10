import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GALLERY_IMAGES } from '@/data/gallery';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

export function GallerySection() {
  const { ref, controls } = useInViewAnimation();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox(i => (i !== null ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null));
  const next = () => setLightbox(i => (i !== null ? (i + 1) % GALLERY_IMAGES.length : null));

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <SectionHeading
            eyebrow="A Moment of Dosti Tours"
            title="Group and Tour Pictures"
            subtitle="Snapshots from our travelers' adventures — each one a story waiting to be told."
            className="mb-10"
          />

          <motion.div variants={fadeUpVariants} custom={2} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={img.id}
                whileHover={{ scale: 1.02 }}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${i === 0 || i === 7 ? 'row-span-2' : ''}`}
                onClick={() => setLightbox(i)}
              >
                <div className={`${i === 0 || i === 7 ? 'aspect-[3/5]' : 'aspect-square'} overflow-hidden`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors flex items-center justify-center">
                  <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.destination}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10">
              <ChevronLeft size={24} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={GALLERY_IMAGES[lightbox].src}
              alt={GALLERY_IMAGES[lightbox].alt}
              className="max-w-4xl max-h-[85vh] w-full h-full object-contain rounded-xl"
              onClick={e => e.stopPropagation()}
            />
            <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10">
              <ChevronRight size={24} />
            </button>
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
              <X size={20} />
            </button>
            <div className="absolute bottom-4 text-white/50 text-sm">{lightbox + 1} / {GALLERY_IMAGES.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
