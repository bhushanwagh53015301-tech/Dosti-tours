import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { Destination } from '@/types';

interface DestinationCardProps {
  destination: Destination;
  className?: string;
}

export function DestinationCard({ destination, className }: DestinationCardProps) {
  return (
    <Link
      to={`/packages?destination=${destination.slug}`}
      className={cn('group block relative overflow-hidden rounded-2xl aspect-[3/4] shadow-card hover:shadow-card-hover transition-shadow duration-300', className)}
    >
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-bold text-lg leading-tight">{destination.name}</h3>
        <p className="text-white/70 text-xs mb-1.5">{destination.tagline}</p>
        <div className="flex items-center justify-between">
          <span className="text-white/60 text-xs">{destination.packageCount} packages</span>
          <span className="text-gold text-sm font-bold">
            from ₹{destination.startingPrice.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <span className="bg-white text-primary font-semibold text-sm px-4 py-2 rounded-xl">
          Explore {destination.name}
        </span>
      </motion.div>
    </Link>
  );
}
