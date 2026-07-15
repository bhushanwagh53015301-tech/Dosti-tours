import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useTilt } from '@/hooks/useTilt';
import { cn } from '@/lib/cn';
import type { TourPackage } from '@/types';

interface PackageCardProps {
  pkg: TourPackage;
  className?: string;
  layout?: 'grid' | 'list';
}

const badgeVariants: Record<string, 'accent' | 'gold' | 'green' | 'primary'> = {
  'Best Seller': 'accent',
  'Hot Deal': 'gold',
  'New': 'green',
  'Limited': 'primary',
};

export function PackageCard({ pkg, className, layout = 'grid' }: PackageCardProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt({ maxTilt: 5, scale: 1.02 });
  const hasPrice = pkg.price.discounted > 0;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d' }}
      className={cn(
        'group flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-card',
        layout === 'list' && 'sm:flex-row',
        className
      )}
    >
      <div className={cn('relative h-52 flex-shrink-0 overflow-hidden', layout === 'list' && 'sm:h-auto sm:min-h-56 sm:w-72 lg:w-80')}>
        <img
          src={pkg.coverImage}
          alt={pkg.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex gap-1.5">
          {pkg.badge && (
            <Badge variant={badgeVariants[pkg.badge] || 'accent'} size="sm">
              {pkg.badge}
            </Badge>
          )}
          <Badge variant="dark" size="sm">
            {pkg.category === 'domestic' ? 'India' : 'Intl'}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-3">
          <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Clock size={11} />
            {pkg.duration.nights}N / {pkg.duration.days}D
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-primary/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Link
            to={`/packages/${pkg.slug}`}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-cream"
          >
            View Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className={cn('flex flex-1 flex-col p-4', layout === 'list' && 'sm:p-6')}>
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className={cn('line-clamp-2 text-sm font-bold leading-snug text-gray-900', layout === 'list' && 'sm:text-lg')}>{pkg.title}</h3>
        </div>

        <div className="mb-3 flex items-center gap-1 text-xs text-gray-500">
          <MapPin size={11} />
          {pkg.destination}, {pkg.country}
        </div>

        <div className="mb-3 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={12}
              className={index < Math.floor(pkg.rating) ? 'fill-gold text-gold' : 'fill-gray-100 text-gray-200'}
            />
          ))}
          <span className="ml-1 text-xs text-gray-500">
            {pkg.rating} ({pkg.reviewCount})
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-gray-100 pt-3">
          <div>
            {hasPrice ? (
              <>
                <p className="text-xs text-gray-400 line-through">Rs. {pkg.price.original.toLocaleString('en-IN')}</p>
                <p className="text-base font-bold text-primary">
                  {pkg.price.currency}
                  {pkg.price.discounted.toLocaleString('en-IN')}
                  <span className="text-xs font-normal text-gray-400"> /person</span>
                </p>
              </>
            ) : (
              <>
                <p className="text-xs text-gray-400">Brochure departure</p>
                <p className="text-base font-bold text-primary">Price on request</p>
              </>
            )}
          </div>

          <Link
            to={`/packages/${pkg.slug}`}
            className="flex items-center gap-1 text-xs font-semibold text-accent transition-all hover:gap-2"
          >
            Book Now <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
