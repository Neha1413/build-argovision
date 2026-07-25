import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const GlassCard = ({
  children,
  className,
  hoverEffect = true,
  glow = false,
  onClick,
  delay = 0,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={hoverEffect ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={twMerge(
        clsx(
          "relative glass-card rounded-2xl p-5 overflow-hidden transition-all duration-300",
          glow && "shadow-glow-green border-brand-500/30",
          onClick && "cursor-pointer",
          className
        )
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
