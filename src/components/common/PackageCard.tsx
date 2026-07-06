import { Link } from 'react-router-dom';
import { Clock, MapPin, Star, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useTilt } from '@/hooks/useTilt';
import { cn } from '@/lib/cn';
import type { TourPackage } from '@/types';

interface PackageCardProps {
  pkg: TourPackage;
  className?: string;
}

const badgeVariants: Record<string, 'accent' | 'gold' | 'green' | 'primary'> = {
  'Best Seller': 'accent',
  'Hot Deal':    'gold',
  'New':         'green',
  'Limited':     'primary',
};

export function PackageCard({ pkg, className }: PackageCardProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt({ maxTilt: 5, scale: 1.02 });

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d' }}
      className={cn('rounded-2xl overflow-hidden bg-white shadow-card group cursor-pointer flex flex-col', className)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52 flex-shrink-0">
        <img
          src={pkg.coverImage}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {pkg.badge && (
            <Badge variant={badgeVariants[pkg.badge] || 'accent'} size="sm">{pkg.badge}</Badge>
          )}
          <Badge variant="dark" size="sm">{pkg.category === 'domestic' ? '🇮🇳 India' : '🌍 Intl'}</Badge>
        </div>

        {/* Duration overlay */}
        <div className="absolute bottom-3 left-3">
          <span className="flex items-center gap-1 text-white text-xs font-medium bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
            <Clock size={11} />
            {pkg.duration.nights}N / {pkg.duration.days}D
          </span>
        </div>

        {/* View Details hover overlay */}
        <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/packages/${pkg.slug}`}
            className="flex items-center gap-2 bg-white text-primary font-semibold px-4 py-2 rounded-xl text-sm hover:bg-cream transition-colors"
          >
            View Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2">{pkg.title}</h3>
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <MapPin size={11} />
          {pkg.destination}, {pkg.country}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} className={i < Math.floor(pkg.rating) ? 'text-gold fill-gold' : 'text-gray-200 fill-gray-100'} />
          ))}
          <span className="text-xs text-gray-500 ml-1">{pkg.rating} ({pkg.reviewCount})</span>
        </div>

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-400 line-through">₹{pkg.price.original.toLocaleString('en-IN')}</p>
            <p className="text-primary font-bold text-base">
              {pkg.price.currency}{pkg.price.discounted.toLocaleString('en-IN')}
              <span className="text-gray-400 text-xs font-normal"> /person</span>
            </p>
          </div>
          <Link
            to={`/packages/${pkg.slug}`}
            className="flex items-center gap-1 text-accent text-xs font-semibold hover:gap-2 transition-all"
          >
            Book Now <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
