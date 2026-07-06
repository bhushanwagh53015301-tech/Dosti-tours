import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';
import type { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

export function BlogCard({ post, className }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn('group block bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300', className)}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="primary" size="sm">{post.category}</Badge>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 text-gray-400 text-xs mb-3">
          <span className="flex items-center gap-1"><Calendar size={11} />{formattedDate}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{post.readTime} min read</span>
        </div>

        <h3 className="font-bold text-gray-900 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-7 h-7 rounded-full object-cover" />
            <span className="text-xs font-medium text-gray-600">{post.author.name}</span>
          </div>
          <span className="flex items-center gap-1 text-accent text-xs font-semibold group-hover:gap-2 transition-all">
            Read More <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}
