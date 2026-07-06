import { cn } from '@/lib/cn';
import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  as?: 'button' | 'link';
  to?: string;
  href?: string;
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none';

const variants = {
  primary:   'bg-primary text-white hover:bg-primary-600 focus:ring-primary shadow-card hover:shadow-card-hover',
  secondary: 'bg-primary-50 text-primary hover:bg-primary-100 focus:ring-primary',
  outline:   'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  ghost:     'text-primary hover:bg-primary-50 focus:ring-primary',
  accent:    'bg-accent text-white hover:bg-accent-dark focus:ring-accent shadow-card hover:shadow-card-hover',
  white:     'bg-white text-primary hover:bg-cream focus:ring-primary shadow-card hover:shadow-card-hover',
};

const sizes = {
  sm:  'px-4 py-2 text-sm',
  md:  'px-5 py-2.5 text-sm',
  lg:  'px-6 py-3 text-base',
  xl:  'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  as = 'button',
  to,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className);

  if (as === 'link' && to) {
    return (
      <Link to={to} className={classes}>
        {leftIcon}
        {children}
        {rightIcon}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
