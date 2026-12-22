import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  rounded?: 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  padded = true,
  rounded = 'md',
  className = '',
  children,
  ...props
}) => (
  <div
    className={`bg-surface border border-border shadow-[var(--shadow-soft)] ${
      rounded === 'lg' ? 'rounded-[18px]' : 'rounded-[14px]'
    } ${padded ? 'p-4' : ''} ${className}`}
    {...props}
  >
    {children}
  </div>
);
