import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, AlertTriangle, Info, Trash2, Check } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';

export const Notifications = () => {
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
  } = useApp();

  const [activeTab, setActiveTab] = useState('ALL');

  const filtered = notifications.filter((n) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'ALERTS') return n.priority === 'High' || n.category === 'Alert';
    if (activeTab === 'AI') return n.category === 'AI Insight';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">
            <Bell className="w-4 h-4" />
            <span>Telemetry Notification Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notifications & Sensor Alerts
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="secondary" size="sm" icon={Check} onClick={markAllNotificationsRead}>
            Mark All Read
          </Button>
          <Button variant="danger" size="sm" icon={Trash2} onClick={clearNotifications}>
            Clear All
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200/60 dark:border-agrodark-border pb-2 text-xs font-bold">
        {['ALL', 'ALERTS', 'AI'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === tab
                ? 'bg-brand-500 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab === 'ALL' && `All (${notifications.length})`}
            {tab === 'ALERTS' && `Critical Alerts (${notifications.filter(n => n.priority === 'High').length})`}
            {tab === 'AI' && `AI Insights`}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.length > 0 ? (
          filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => markNotificationRead(item.id)}
              className={`glass-card p-4 rounded-2xl cursor-pointer transition-all border ${
                item.read ? 'opacity-75 border-transparent' : 'bg-brand-500/5 border-brand-500/30'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`p-2.5 rounded-xl shrink-0 ${item.priority === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                    {item.priority === 'High' ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                      {!item.read && (
                        <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.message}</p>
                    <span className="text-[10px] text-slate-400 font-semibold mt-2 block">{item.timestamp}</span>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.priority === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-slate-500/10 text-slate-500'}`}>
                  {item.priority}
                </span>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-400 text-sm">No notifications found.</div>
        )}
      </div>
    </div>
  );
};
