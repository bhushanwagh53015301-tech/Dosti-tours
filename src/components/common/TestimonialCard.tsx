import { Quote } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { cn } from '@/lib/cn';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <div className={cn('bg-white rounded-2xl p-6 shadow-card flex flex-col h-full', className)}>
      <Quote size={28} className="text-primary/20 mb-4 flex-shrink-0" />
      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5 italic">"{testimonial.review}"</p>
      <div className="mt-auto">
        <StarRating rating={testimonial.rating} size={14} className="mb-3" />
        <div className="flex items-center gap-3">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
          />
          <div>
            <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
            <p className="text-gray-400 text-xs">{testimonial.location} · {testimonial.tourPackage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
