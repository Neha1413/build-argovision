import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Droplets,
  Thermometer,
  TestTube,
  CloudSun,
  MapPin,
  FileBarChart,
  Bell,
  Settings,
  User,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Sprout,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { clsx } from 'clsx';

export const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const { logout } = useAuth();
  const location = useLocation();

  const navigationItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Soil Moisture', path: '/soil-moisture', icon: Droplets },
    { name: 'Temperature', path: '/temperature', icon: Thermometer },
    { name: 'NPK Analytics', path: '/npk-analytics', icon: TestTube },
    { name: 'Weather', path: '/weather', icon: CloudSun },
    { name: 'Field Management', path: '/fields', icon: MapPin },
    { name: 'Reports', path: '/reports', icon: FileBarChart },
    { name: 'Notifications', path: '/notifications', icon: Bell, badge: '4' },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'User Profile', path: '/profile', icon: User },
    { name: 'Help Center', path: '/help', icon: HelpCircle },
  ];

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed top-0 left-0 bottom-0 z-40 flex flex-col glass-panel border-r border-slate-200/80 dark:border-brand-500/20 shadow-xl"
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-20 px-5 border-b border-slate-200/60 dark:border-agrodark-border shrink-0">
        <NavLink to="/" className="flex items-center space-x-3 overflow-hidden">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/30 shrink-0">
            <Sprout className="w-6 h-6 animate-pulse" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap"
              >
                <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-brand-600 via-emerald-500 to-green-400 bg-clip-text text-transparent">
                  AgroVision
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-400 block -mt-1">
                  Precision SaaS
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </NavLink>

        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navigationItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={clsx(
                "relative flex items-center px-3.5 py-3 rounded-xl transition-all duration-200 group font-medium text-sm",
                isActive
                  ? "bg-gradient-to-r from-brand-600 to-emerald-500 text-white shadow-md shadow-brand-600/20"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-agrodark-card hover:text-brand-600 dark:hover:text-emerald-400"
              )}
            >
              <Icon
                className={clsx(
                  "w-5 h-5 shrink-0 transition-transform group-hover:scale-110",
                  isActive ? "text-white" : "text-slate-400 dark:text-slate-400 group-hover:text-brand-500"
                )}
              />
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-3.5 font-semibold truncate flex-1"
                >
                  {item.name}
                </motion.span>
              )}

              {item.badge && !isCollapsed && (
                <span className="px-2 py-0.5 text-xs font-bold bg-amber-500 text-white rounded-full ml-auto">
                  {item.badge}
                </span>
              )}

              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-2 bottom-2 w-1.5 bg-white rounded-r-full"
                />
              )}
            </NavLink>
          );
        })}
      </div>

      {/* AI Telemetry Quick Banner */}
      {!isCollapsed && (
        <div className="p-3 mx-3 mb-3 rounded-2xl bg-gradient-to-br from-brand-900/80 to-agrodark-card border border-brand-500/30 text-white p-4 relative overflow-hidden hidden md:block">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>AI Telemetry</span>
          </div>
          <p className="text-xs text-slate-300 font-medium leading-relaxed">
            142 Sensors transmitting live soil telemetry.
          </p>
        </div>
      )}

      {/* Footer Logout */}
      <div className="p-3 border-t border-slate-200/60 dark:border-agrodark-border shrink-0">
        <button
          onClick={logout}
          className="w-full flex items-center px-3.5 py-2.5 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors text-sm font-semibold"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span className="ml-3.5">Logout</span>}
        </button>
      </div>
    </motion.aside>
  );
};
