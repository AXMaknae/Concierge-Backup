import { ReactNode, ButtonHTMLAttributes, useState } from 'react';
import { motion } from 'framer-motion';

export function Button({
  children,
  variant = 'primary',
  size = 'lg',
  className = '',
  ...rest
}: {
  children: ReactNode;
  variant?: 'primary' | 'weak' | 'dark' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const sizes: Record<string, string> = {
    sm: 'h-9 px-3 text-[13px] rounded-[8px]',
    md: 'h-10 px-4 text-[14px] rounded-[10px]',
    lg: 'h-12 px-5 text-[15px] rounded-[12px]',
    xl: 'h-14 px-6 text-[16px] rounded-[14px]',
  };
  const variants: Record<string, string> = {
    primary: 'bg-brand-500 text-white hover:bg-brand-600 active:scale-[0.98] disabled:opacity-50',
    weak: 'bg-brand-50 text-brand-700 hover:bg-brand-100 active:scale-[0.98] disabled:opacity-50',
    dark: 'bg-ink-800 text-white hover:bg-ink-900 active:scale-[0.98]',
    ghost: 'bg-transparent text-ink-700 hover:bg-ink-100 active:scale-[0.98]',
    danger: 'bg-danger text-white hover:opacity-90 active:scale-[0.98]',
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 font-semibold transition-all ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Pill({
  children,
  active = false,
  onClick,
  tone = 'neutral',
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  tone?: 'neutral' | 'brand' | 'success' | 'danger' | 'warn';
}) {
  const tones: Record<string, string> = {
    neutral: active ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-700 hover:bg-ink-200',
    brand: active ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-700 hover:bg-brand-100',
    success: 'bg-emerald-50 text-emerald-700',
    danger: 'bg-rose-50 text-rose-600',
    warn: 'bg-amber-50 text-amber-700',
  };
  return (
    <button
      onClick={onClick}
      className={`pill transition-colors ${tones[tone]} ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      {children}
    </button>
  );
}

export function Badge({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'success' | 'warn' | 'danger' | 'neutral' }) {
  const tones: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-700',
    success: 'bg-emerald-50 text-emerald-700',
    warn: 'bg-amber-50 text-amber-700',
    danger: 'bg-rose-50 text-rose-600',
    neutral: 'bg-ink-100 text-ink-700',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Card({
  children,
  className = '',
  onClick,
  hoverable = false,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -2 } : undefined}
      className={`bg-white rounded-[16px] shadow-card ${hoverable ? 'cursor-pointer hover:shadow-cardHover transition-shadow' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export function Img({ src, alt = '', className = '', theme }: { src: string; alt?: string; className?: string; theme?: string }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-brand-100 via-brand-50 to-white text-brand-500 font-semibold ${className}`}>
        {theme ?? '·'}
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setErrored(true)} />;
}

export function Divider({ className = '' }: { className?: string }) {
  return <div className={`h-px bg-ink-200 ${className}`} />;
}

export function SectionLabel({ children, kicker }: { children: ReactNode; kicker?: ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-3">
      <h3 className="text-[18px] font-bold text-ink-900 tracking-tight">{children}</h3>
      {kicker && <div className="text-[13px] text-ink-500">{kicker}</div>}
    </div>
  );
}
