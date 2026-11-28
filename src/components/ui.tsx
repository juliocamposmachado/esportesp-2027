import type { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const alignClass = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <div
      ref={ref}
      className={`max-w-3xl ${alignClass} ${visible ? 'animate-fade-up' : 'opacity-0'}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-700 leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-royal-200/80 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'gold' | 'outline' | 'ghost';
  size?: 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
};

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950';
  const sizes = {
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };
  const variants = {
    primary:
      'bg-royal-500 text-white hover:bg-royal-400 hover:shadow-[0_8px_30px_-8px_rgba(37,99,235,0.6)] hover:-translate-y-0.5',
    gold:
      'bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 hover:from-gold-400 hover:to-gold-300 hover:shadow-[0_8px_30px_-8px_rgba(212,167,60,0.7)] hover:-translate-y-0.5',
    outline:
      'border border-royal-300/40 bg-white/5 text-white hover:border-royal-300/80 hover:bg-white/10',
    ghost: 'text-royal-200 hover:text-white hover:bg-white/5',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

type BadgeProps = {
  children: ReactNode;
  variant?: 'default' | 'gold' | 'blue';
  className?: string;
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'border-white/10 bg-white/5 text-royal-200',
    gold: 'border-gold-500/30 bg-gold-500/10 text-gold-300',
    blue: 'border-royal-500/40 bg-royal-500/15 text-royal-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`glass rounded-2xl ${hover ? 'transition-all duration-300 hover:border-royal-300/40 hover:shadow-[0_20px_60px_-20px_rgba(37,99,235,0.4)] hover:-translate-y-1' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
