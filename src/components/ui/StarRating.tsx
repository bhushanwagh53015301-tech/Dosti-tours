import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
  showNumber?: boolean;
}

export function StarRating({ rating, max = 5, size = 14, className, showNumber = false }: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.floor(rating) ? 'text-gold fill-gold' : 'text-gray-300 fill-gray-100'}
        />
      ))}
      {showNumber && <span className="text-sm font-medium text-gray-600 ml-1">{rating.toFixed(1)}</span>}
    </div>
  );
}
