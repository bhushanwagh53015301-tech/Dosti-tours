import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BlogCard } from '@/components/common/BlogCard';
import { getLatestPosts } from '@/data/blog';
import { useInViewAnimation } from '@/hooks/useInViewAnimation';
import { containerVariants, fadeUpVariants } from '@/lib/animations';

const posts = getLatestPosts(3);

export function BlogPreview() {
  const { ref, controls } = useInViewAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto container-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Travel Stories"
              title="Inspiration for Your Next Trip"
              subtitle="Tips, guides, and tales from the road — written by travelers, for travelers."
              align="left"
            />
            <Link
              to="/blog"
              className="flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors flex-shrink-0 text-sm"
            >
              View All Stories <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.div key={post.id} variants={fadeUpVariants} custom={i}>
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
