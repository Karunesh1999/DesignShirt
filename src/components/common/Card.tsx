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
}) => {
  const hasCustomBg = /\bbg-/.test(className);
  const hasCustomBorderColor = /\bborder-(?!t\b|b\b|l\b|r\b|x\b|y\b|0\b|2\b|4\b|8\b|dashed\b|dotted\b|solid\b|none\b)/.test(className);
  const hasCustomPadding = /\bp-\d|\bpx-|\bpy-/.test(className);

  const bgClass = hasCustomBg ? '' : 'bg-surface';
  const borderClass = hasCustomBorderColor ? 'border' : 'border border-border';
  const padClass = padded && !hasCustomPadding ? 'p-4' : '';
  const radiusClass = rounded === 'lg' ? 'rounded-[18px]' : 'rounded-[14px]';

  return (
    <div
      className={`${bgClass} ${borderClass} ${radiusClass} shadow-[var(--shadow-soft)] ${padClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};
