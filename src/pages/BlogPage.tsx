import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { BlogCard } from '@/components/common/BlogCard';
import { pageTransitionVariants, fadeUpVariants, containerVariants } from '@/lib/animations';

const CATEGORIES = ['All', 'Destination Guide', 'Budget Travel', 'Travel Tips', 'Offbeat Travel'];

export function BlogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = BLOG_POSTS.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-primary-900 pt-36 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Travel Stories & Guides
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/60 text-base mb-8">
            Tips, guides, and inspiration from our team of travelers
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-md mx-auto flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3">
            <Search size={16} className="text-white/50" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search stories..." className="bg-transparent text-white placeholder-white/50 text-sm flex-1 focus:outline-none" />
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${category === cat ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, i) => (
            <motion.div key={post.id} variants={fadeUpVariants} custom={i}>
              <BlogCard post={post} />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-16 text-gray-400">
              <p className="text-lg">No stories found. Try a different search.</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
