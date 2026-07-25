import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  className,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden';

  const variants = {
    primary: 'bg-gradient-to-r from-brand-600 to-emerald-500 hover:from-brand-500 hover:to-emerald-400 text-white shadow-lg shadow-brand-600/25 hover:shadow-brand-500/40 active:scale-95',
    glow: 'bg-gradient-to-r from-brand-500 to-emerald-600 text-white shadow-glow-green hover:shadow-brand-400/50 active:scale-95 emerald-glow',
    secondary: 'bg-slate-100 hover:bg-slate-200 dark:bg-agrodark-card dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-agrodark-border',
    outline: 'border-2 border-brand-500/50 hover:border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-500/10',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/20 active:scale-95',
    glass: 'glass-panel text-slate-800 dark:text-slate-100 hover:bg-white/40 dark:hover:bg-agrodark-card/90 shadow-sm border border-slate-200/60 dark:border-brand-500/20',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5 font-semibold',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.97 }}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
};
