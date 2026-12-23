import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#FF202E] text-[#FFF5F0] border border-[#FF202E] shadow-[0_0_24px_rgba(255,32,46,0.45)] hover:shadow-[0_0_38px_rgba(255,32,46,0.75)] hover:bg-[#ff3340]',
  secondary:
    'bg-[#160303]/80 text-[#FFF5F0] border border-[#FFF5F0]/25 hover:border-[#FF202E] hover:bg-[#35080C]/60',
  ghost:
    'bg-transparent text-[#FFF5F0]/85 border border-transparent hover:text-[#FFF5F0] hover:bg-white/5',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-10 sm:h-11 px-4 sm:px-5 text-[11px] sm:text-xs tracking-[0.14em]',
  md: 'h-10 sm:h-11 px-4 sm:px-5 text-[11px] sm:text-xs tracking-[0.14em]',
  lg: 'h-10 sm:h-11 px-4 sm:px-5 text-[11px] sm:text-xs tracking-[0.14em]',
};

export function NeonButton({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps | AnchorProps) {
  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm font-bold uppercase whitespace-nowrap transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const combined = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const shimmer = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if ('href' in props && props.href !== undefined) {
    return (
      <a className={combined} {...props}>
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  return (
    <button className={combined} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {shimmer}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
