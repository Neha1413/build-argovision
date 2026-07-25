import React from 'react';
import { clsx } from 'clsx';

export const Badge = ({ children, status = 'Healthy', className }) => {
  const styles = {
    Healthy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    Attention: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    Critical: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    Warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    Active: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    Automated: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    Verified: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    Online: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  };

  const currentStyle = styles[status] || 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
        currentStyle,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      {children || status}
    </span>
  );
};
