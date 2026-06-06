'use client';
// components/ui/Button.tsx
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center gap-2 font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-full';

    const variants = {
      primary: 'bg-[#6B2D3E] text-white hover:bg-[#C4637A] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(180,80,110,0.35)]',
      secondary: 'bg-transparent text-[#6B2D3E] border border-[#6B2D3E] hover:bg-[#6B2D3E] hover:text-white hover:-translate-y-0.5',
      ghost: 'bg-transparent text-[#C4637A] hover:text-[#6B2D3E]',
      outline: 'bg-white text-[#6B2D3E] border border-white/30 hover:bg-[#C4637A] hover:text-white hover:border-transparent hover:-translate-y-0.5',
    };

    const sizes = {
      sm: 'text-[0.65rem] px-5 py-2.5',
      md: 'text-[0.72rem] px-7 py-3.5',
      lg: 'text-[0.8rem] px-9 py-4',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Loading...
          </>
        ) : children}
      </button>
    );
  }
);
Button.displayName = 'Button';
export default Button;
