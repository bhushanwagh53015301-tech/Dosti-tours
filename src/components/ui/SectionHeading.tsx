import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { fadeUpVariants } from '@/lib/animations';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  light = false,
}: SectionHeadingProps) {
  const alignClass = {
    left:   'text-left items-start',
    center: 'text-center items-center',
    right:  'text-right items-end',
  }[align];

  return (
    <div className={cn('flex flex-col gap-3', alignClass, className)}>
      {eyebrow && (
        <motion.span
          variants={fadeUpVariants}
          className={cn(
            'text-xs font-bold uppercase tracking-[0.15em]',
            light ? 'text-gold' : 'text-accent'
          )}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUpVariants}
        custom={eyebrow ? 1 : 0}
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight',
          light ? 'text-white' : 'text-gray-900'
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUpVariants}
          custom={eyebrow ? 2 : 1}
          className={cn(
            'text-base md:text-lg max-w-2xl leading-relaxed',
            align === 'center' && 'mx-auto',
            light ? 'text-white/75' : 'text-gray-500'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
