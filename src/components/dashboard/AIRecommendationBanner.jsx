import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { aiRecommendations } from '../../data/mockData';
import { Button } from '../ui/Button';
import toast from 'react-hot-toast';

export const AIRecommendationBanner = () => {
  const handleExecuteAction = (title, fieldName) => {
    toast.success(`Action initiated: "${title}" for ${fieldName}`);
  };

  return (
    <div className="space-y-4 my-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 text-white shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">AI Agronomist Insights</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Automated machine learning recommendations based on live telemetry</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiRecommendations.map((rec, idx) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-card rounded-2xl p-5 border border-brand-500/20 flex flex-col justify-between hover:border-brand-500/50 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${rec.badgeColor}`}>
                  {rec.severity}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">{rec.impactScore}</span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand-500 transition-colors">
                {rec.title}
              </h4>
              <p className="text-xs font-semibold text-brand-600 dark:text-emerald-400 mb-2">{rec.fieldName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                {rec.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-agrodark-border flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-400 truncate max-w-[140px]">
                {rec.waterSavings || rec.yieldBoost || rec.brixForecast}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleExecuteAction(rec.title, rec.fieldName)}
              >
                Execute
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
