import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Globe,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Check,
  Sprout,
  Filter,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar = ({ isSidebarCollapsed }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    selectedFieldId,
    setSelectedFieldId,
    fields,
    language,
    setLanguage,
  } = useApp();

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const navigate = useNavigate();
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const langRef = useRef(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages = [
    { code: 'EN', name: 'English (US)' },
    { code: 'ES', name: 'Español' },
    { code: 'FR', name: 'Français' },
    { code: 'DE', name: 'Deutsch' },
  ];

  const searchResults = fields.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.cropType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-30 h-20 glass-panel border-b border-slate-200/80 dark:border-brand-500/20 px-4 sm:px-8 flex items-center justify-between transition-all duration-300">
      {/* Search Input & Field Filter */}
      <div className="flex items-center space-x-3 flex-1 max-w-lg">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search fields, crops, sensors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl glass-input focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
          />

          {/* Instant Search Popup */}
          <AnimatePresence>
            {isSearchFocused && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute top-12 left-0 right-0 glass-panel dark:bg-agrodark-card rounded-2xl p-3 shadow-2xl border border-slate-200 dark:border-brand-500/20 z-50 max-h-64 overflow-y-auto space-y-1"
              >
                <div className="text-xs font-semibold text-slate-400 px-2 py-1 uppercase">Field Matches</div>
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedFieldId(item.id);
                        navigate('/fields');
                      }}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-brand-500/10 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center space-x-2">
                        <Sprout className="w-4 h-4 text-brand-500" />
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.name}</p>
                          <p className="text-[10px] text-slate-500">{item.cropType}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-brand-500">{item.healthScore}% Health</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 p-2 text-center">No matching fields found.</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Global Field Filter Selector */}
        <div className="hidden md:flex items-center space-x-1 glass-input px-3 py-1.5 rounded-xl text-xs font-medium shrink-0">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedFieldId}
            onChange={(e) => setSelectedFieldId(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer text-slate-700 dark:text-slate-200 font-semibold"
          >
            <option value="ALL" className="dark:bg-agrodark-card">All Fields (18)</option>
            {fields.map((f) => (
              <option key={f.id} value={f.id} className="dark:bg-agrodark-card">
                {f.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-agrodark-card transition-colors relative"
          title="Toggle Light / Dark Mode"
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        {/* Language Selection Dropdown */}
        <div className="relative" ref={langRef}>
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-agrodark-card transition-colors"
          >
            <Globe className="w-4 h-4 text-brand-500" />
            <span>{language}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-40 glass-panel dark:bg-agrodark-card rounded-2xl p-2 shadow-xl border border-slate-200 dark:border-brand-500/20 z-50 space-y-1"
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setIsLangOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl hover:bg-brand-500/10 text-left text-slate-700 dark:text-slate-200 font-medium"
                  >
                    <span>{l.name}</span>
                    {language === l.code && <Check className="w-3.5 h-3.5 text-brand-500" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-agrodark-card transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 sm:w-96 glass-panel dark:bg-agrodark-card rounded-3xl p-4 shadow-2xl border border-slate-200 dark:border-brand-500/20 z-50"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-agrodark-border">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Telemetry Alerts</h4>
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto py-2 space-y-2">
                  {notifications.length > 0 ? (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => markNotificationRead(item.id)}
                        className={`p-3 rounded-2xl transition-colors cursor-pointer border ${
                          item.read
                            ? 'bg-transparent border-transparent opacity-60'
                            : 'bg-brand-500/5 border-brand-500/20'
                        }`}
                      >
                        <div className="flex items-start space-x-2.5">
                          {item.priority === 'High' ? (
                            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          )}
                          <div className="flex-1">
                            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{item.title}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.message}</p>
                            <span className="text-[10px] text-slate-400 font-medium mt-1 block">
                              {item.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-6">No active notifications</p>
                  )}
                </div>

                <Link
                  to="/notifications"
                  onClick={() => setIsNotificationOpen(false)}
                  className="block text-center pt-3 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline border-t border-slate-200/60 dark:border-agrodark-border"
                >
                  View All Notifications →
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Avatar Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-3 p-1.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-agrodark-card transition-colors"
          >
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-9 h-9 rounded-xl object-cover ring-2 ring-brand-500/40 shadow-sm"
            />
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate max-w-[120px]">{user?.name}</p>
              <p className="text-[10px] font-semibold text-emerald-500">Chief Agronomist</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden lg:block" />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-56 glass-panel dark:bg-agrodark-card rounded-3xl p-2 shadow-2xl border border-slate-200 dark:border-brand-500/20 z-50 space-y-1"
              >
                <div className="px-3 py-2 border-b border-slate-200/60 dark:border-agrodark-border mb-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center px-3 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 hover:bg-brand-500/10 hover:text-brand-500 transition-colors"
                >
                  <User className="w-4 h-4 mr-2.5" />
                  My Profile
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center px-3 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 hover:bg-brand-500/10 hover:text-brand-500 transition-colors"
                >
                  <Settings className="w-4 h-4 mr-2.5" />
                  Settings
                </Link>

                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center px-3 py-2 text-xs font-semibold rounded-xl text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-2.5" />
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
