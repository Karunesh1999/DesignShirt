import React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-[12px] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';
  const sizes = {
    sm: 'min-h-[40px] px-3 text-xs',
    md: 'min-h-[46px] px-4 text-sm',
    lg: 'min-h-[52px] px-5 text-base',
  };
  const variants = {
    primary: 'bg-primary text-white hover:bg-secondary active:bg-secondary',
    accent: 'bg-accent text-white hover:bg-accent-hover active:bg-accent-hover',
    secondary: 'bg-bg text-text hover:bg-border',
    outline: 'bg-surface text-text border border-border hover:bg-bg',
    ghost: 'bg-transparent text-text hover:bg-bg',
  };

  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
