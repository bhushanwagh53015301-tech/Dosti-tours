import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react';
import { getPostBySlug, getLatestPosts } from '@/data/blog';
import { BlogCard } from '@/components/common/BlogCard';
import { pageTransitionVariants } from '@/lib/animations';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || '');

  if (!post) return <Navigate to="/blog" replace />;

  const related = getLatestPosts(6).filter(p => p.id !== post.id).slice(0, 3);

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit">
      {/* Hero */}
      <div className="relative bg-gray-900 pt-24">
        <div className="h-72 md:h-96 overflow-hidden relative">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 pb-8">
            <span className="inline-block bg-accent text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">{post.category}</span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">{post.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <Link to="/blog" className="flex items-center gap-2 text-primary text-sm font-semibold mb-6 hover:text-accent"><ArrowLeft size={16} /> Back to Stories</Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
            <span className="text-gray-700 font-medium">{post.author.name}</span>
            <span className="text-gray-400 text-xs">· {post.author.role}</span>
          </div>
          <span className="flex items-center gap-1"><Calendar size={13} />{new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="flex items-center gap-1"><Clock size={13} />{post.readTime} min read</span>
        </div>

        {/* Excerpt */}
        <p className="text-xl text-gray-600 leading-relaxed mb-8 italic">{post.excerpt}</p>

        {/* Mock Article Content */}
        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>Travel transforms you. It breaks your assumptions, stretches your comfort zone, and hands you stories you'll tell for decades. And nowhere does this happen quite like the destinations on your bucket list.</p>
          <h2 className="text-2xl font-bold text-gray-900">Why This Destination Captivates Every Traveler</h2>
          <p>Whether it's the ancient temples that rise at dawn through morning mist, the markets alive with spice and color, or the people who welcome you with a warmth that defies translation — the magic is real and immediate.</p>
          <img src={post.coverImage} alt={post.title} className="w-full rounded-2xl my-6 shadow-card" />
          <p>Experienced travelers know that the best trips aren't the ones that go exactly as planned. They're the ones with the unexpected detours, the spontaneous invitations, the conversations with strangers who become friends. At Dosti Tours, we plan the framework and leave room for the magic.</p>
          <h2 className="text-2xl font-bold text-gray-900">Practical Tips Before You Go</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Book flights at least 6–8 weeks in advance for the best rates</li>
            <li>Carry your passport, travel insurance, and emergency contacts separately</li>
            <li>Learn 5–10 phrases in the local language — it opens doors</li>
            <li>Pack light, and leave space for what you'll bring back</li>
            <li>Trust your instincts, stay curious, and say yes more often</li>
          </ul>
          <p>Ready to turn this story into your own? <Link to="/contact" className="text-accent font-semibold hover:underline">Talk to our travel experts</Link> and let's start planning.</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
          <Tag size={14} className="text-gray-400" />
          {post.tags.map(tag => (
            <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Travel Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </div>
      )}
    </motion.div>
  );
}
