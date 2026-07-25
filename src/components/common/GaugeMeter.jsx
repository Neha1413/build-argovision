import React from 'react';
import { motion } from 'framer-motion';

export const GaugeMeter = ({
  score = 85,
  max = 100,
  label = "Soil Health Score",
  sublabel = "Optimal Biological Activity",
  size = 180,
}) => {
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // Half arc
  const percentage = Math.min(Math.max(score / max, 0), 1);
  const strokeDashoffset = circumference - percentage * circumference;

  const getColor = (val) => {
    if (val >= 80) return "#22c55e"; // Emerald
    if (val >= 60) return "#f59e0b"; // Amber
    return "#ef4444"; // Red
  };

  return (
    <div className="flex flex-col items-center justify-center p-2 relative">
      <div className="relative" style={{ width: size, height: size / 1.8 }}>
        <svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
          {/* Background Track */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="text-slate-200 dark:text-slate-800"
          />
          {/* Filled Animated Meter */}
          <motion.path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-3xl font-extrabold text-slate-900 dark:text-white"
          >
            {score}
            <span className="text-sm font-semibold text-slate-400">/{max}</span>
          </motion.span>
        </div>
      </div>

      <div className="text-center mt-2">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{label}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{sublabel}</p>
      </div>
    </div>
  );
};
