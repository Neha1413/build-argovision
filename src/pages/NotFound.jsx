import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-emerald-950 via-agrodark-bg to-brand-950 text-slate-100">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-10 rounded-3xl max-w-md w-full space-y-6 border border-brand-500/30"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-600 to-emerald-400 text-white flex items-center justify-center mx-auto shadow-2xl shadow-brand-500/50">
          <Sprout className="w-10 h-10 animate-bounce" />
        </div>

        <h1 className="text-6xl font-extrabold text-white tracking-tight">404</h1>
        <h2 className="text-xl font-bold text-emerald-400">Field Sector Not Found</h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          The agronomical telemetry route or field sector you requested could not be located in our satellite grid database.
        </p>

        <Link to="/">
          <Button variant="primary" icon={ArrowLeft} className="w-full">
            Return to Command Center
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};
