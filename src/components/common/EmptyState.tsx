import React from 'react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-surface border border-border rounded-[16px]">
    <div className="w-14 h-14 rounded-2xl bg-bg flex items-center justify-center text-primary mb-3">
      {icon}
    </div>
    <h3 className="text-base font-bold text-text mb-1">{title}</h3>
    <p className="text-sm text-text-secondary max-w-[260px] mb-5 leading-relaxed">
      {description}
    </p>
    {actionLabel && onAction && (
      <Button variant="accent" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);
