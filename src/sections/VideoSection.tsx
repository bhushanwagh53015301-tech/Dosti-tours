import { motion } from 'framer-motion';
import { Clock, Play } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

const VIDEOS = [
  {
    id: 'v1',
    title: 'Reels from Recent Group Tours',
    duration: '0:30',
    thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=700&q=80&auto=format&fit=crop',
    category: 'Reels',
  },
  {
    id: 'v2',
    title: 'YouTube Shorts for Package Highlights',
    duration: '0:45',
    thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&q=80&auto=format&fit=crop',
    category: 'YouTube Shorts',
  },
  {
    id: 'v3',
    title: 'Family Stories and Tour Memories',
    duration: '1:00',
    thumbnail: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=700&q=80&auto=format&fit=crop',
    category: 'Stories',
  },
];

export function VideoSection() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-primary-900">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={containerVariants}>
          <SectionHeading
            eyebrow="Watch & Wonder"
            title="Reels, YouTube Shorts and Family Stories"
            subtitle="Use this section for short reels, YouTube Shorts, customer stories and quick glimpses from your actual Dosti Tours groups."
            light
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VIDEOS.map((video, i) => (
              <motion.div key={video.id} variants={fadeUpVariants} custom={i} className="group relative overflow-hidden rounded-2xl cursor-pointer">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />

                  <motion.div className="absolute inset-0 flex items-center justify-center" whileHover={{ scale: 1.05 }}>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', repeatDelay: 1 }}
                      className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/50 flex items-center justify-center"
                    >
                      <Play size={24} className="text-white fill-white ml-1" />
                    </motion.div>
                  </motion.div>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">
                    <Clock size={11} />
                    {video.duration}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">{video.category}</p>
                  <h3 className="text-white font-bold text-sm">{video.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
