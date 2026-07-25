import React from 'react';
import { Sprout, ShieldCheck, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200/80 dark:border-agrodark-border glass-panel py-8 px-6 sm:px-10 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white text-sm">AgroVision Analytics SaaS</p>
            <p className="text-[11px]">Precision Agritech Telemetry & AI Crop Intelligence System</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 font-semibold">
          <Link to="/help" className="hover:text-brand-500 transition-colors">Documentation</Link>
          <Link to="/reports" className="hover:text-brand-500 transition-colors">Reports Engine</Link>
          <Link to="/settings" className="hover:text-brand-500 transition-colors">System Status</Link>
          <Link to="/help" className="hover:text-brand-500 transition-colors">Privacy Policy</Link>
          <Link to="/help" className="hover:text-brand-500 transition-colors">Terms of Service</Link>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-full font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1" />
          <span>All 142 Telemetry Nodes Operational</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-slate-200/40 dark:border-slate-800 text-center text-[11px] text-slate-400">
        © {new Date().getFullYear()} AgroVision Inc. All rights reserved. Built for Next-Gen Sustainable Agriculture.
      </div>
    </footer>
  );
};
