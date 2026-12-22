import React from 'react';

export interface ChipProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const Chip: React.FC<ChipProps> = ({
  selected = false,
  className = '',
  type = 'button',
  children,
  ...props
}) => (
  <button
    type={type}
    aria-pressed={selected}
    className={`inline-flex items-center justify-center min-h-[38px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer select-none border ${
      selected
        ? 'bg-primary text-white border-primary'
        : 'bg-surface text-text border-border hover:bg-bg'
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);
