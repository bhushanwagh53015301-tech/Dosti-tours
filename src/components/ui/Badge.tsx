import { cn } from '@/lib/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'gold' | 'green' | 'white' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

const variants = {
  primary: 'bg-primary text-white',
  accent:  'bg-accent text-white',
  gold:    'bg-gold text-white',
  green:   'bg-emerald-500 text-white',
  white:   'bg-white/90 text-primary backdrop-blur-sm',
  dark:    'bg-primary-800/80 text-white backdrop-blur-sm',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs',
};

export function Badge({ children, variant = 'primary', size = 'md', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center font-semibold rounded-full uppercase tracking-wide', variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}
