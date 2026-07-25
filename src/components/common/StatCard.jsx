import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { clsx } from 'clsx';

export const StatCard = ({
  title,
  value,
  unit = '',
  change,
  changeType = 'increase', // 'increase' | 'decrease' | 'neutral'
  icon: Icon,
  iconBg = 'from-emerald-500 to-brand-600',
  description,
  delay = 0,
}) => {
  return (
    <GlassCard delay={delay} className="flex flex-col justify-between group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {Icon && (
          <div className={clsx("p-2.5 rounded-xl bg-gradient-to-tr text-white shadow-md group-hover:scale-110 transition-transform duration-300", iconBg)}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline space-x-1">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.1 }}
            className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            {value}
          </motion.span>
          {unit && <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{unit}</span>}
        </div>

        {change !== undefined && (
          <div className="flex items-center space-x-2 pt-1">
            <span
              className={clsx(
                "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
                changeType === 'increase'
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                  : changeType === 'decrease'
                  ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                  : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20"
              )}
            >
              {changeType === 'increase' && <TrendingUp className="w-3 h-3 mr-1" />}
              {changeType === 'decrease' && <TrendingDown className="w-3 h-3 mr-1" />}
              {changeType === 'neutral' && <Minus className="w-3 h-3 mr-1" />}
              {change}
            </span>
            {description && (
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {description}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Decorative ambient subtle gradient strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </GlassCard>
  );
};
