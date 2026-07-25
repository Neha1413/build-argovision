import React from 'react';
import { Sprout, SearchX, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export const EmptyState = ({
  title = "No Data Available",
  description = "There are currently no telemetry records found matching your filters.",
  icon: Icon = Sprout,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center glass-card rounded-3xl my-6 border border-dashed border-slate-300 dark:border-brand-500/20">
      <div className="p-4 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 mb-4 animate-bounce">
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
