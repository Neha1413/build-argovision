import React, { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Globe, Bell, Shield, Key, User } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState('GENERAL');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  const handleSaveSettings = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-500 uppercase tracking-widest mb-1">
            <SettingsIcon className="w-4 h-4" />
            <span>Platform Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Settings & System Preferences
          </h1>
        </div>

        <Button variant="primary" onClick={handleSaveSettings}>
          Save Preferences
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200/60 dark:border-agrodark-border pb-2 text-xs font-bold">
        {['GENERAL', 'NOTIFICATIONS', 'SECURITY', 'API KEYS'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === t
                ? 'bg-brand-500 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      {activeTab === 'GENERAL' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
              {isDark ? <Moon className="w-5 h-5 mr-2 text-amber-400" /> : <Sun className="w-5 h-5 mr-2 text-slate-700" />}
              Appearance Theme
            </h3>
            <p className="text-xs text-slate-500">Select your preferred SaaS interface theme mode.</p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => isDark && toggleTheme()}
                className={`p-4 rounded-2xl border text-center font-bold text-xs transition-all ${
                  !isDark ? 'border-brand-500 bg-brand-500/10 text-brand-600' : 'border-slate-800 text-slate-400'
                }`}
              >
                ☀️ Light Mode
              </button>
              <button
                onClick={() => !isDark && toggleTheme()}
                className={`p-4 rounded-2xl border text-center font-bold text-xs transition-all ${
                  isDark ? 'border-brand-500 bg-brand-500/10 text-brand-400' : 'border-slate-200 text-slate-600'
                }`}
              >
                🌙 Dark Emerald Glass
              </button>
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
              <Globe className="w-5 h-5 mr-2 text-brand-500" />
              Localization & Units
            </h3>
            <p className="text-xs text-slate-500">Configure measurement units and regional timezone.</p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs font-semibold text-slate-500">Temperature Scale</label>
                <select className="w-full mt-1 p-2.5 rounded-xl glass-input text-xs font-bold text-slate-800 dark:text-slate-200">
                  <option>Celsius (°C)</option>
                  <option>Fahrenheit (°F)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500">Area Units</label>
                <select className="w-full mt-1 p-2.5 rounded-xl glass-input text-xs font-bold text-slate-800 dark:text-slate-200">
                  <option>Hectares (ha)</option>
                  <option>Acres (ac)</option>
                </select>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'NOTIFICATIONS' && (
        <GlassCard className="space-y-4 max-w-2xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
            <Bell className="w-5 h-5 mr-2 text-brand-500" />
            Alert Delivery Preferences
          </h3>

          <div className="space-y-3 pt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-agrodark-bg cursor-pointer">
              <span>Send Critical Moisture Email Alerts</span>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="rounded border-slate-700 text-brand-500 focus:ring-brand-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-agrodark-bg cursor-pointer">
              <span>SMS Emergency Drought Shock Notifications</span>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="rounded border-slate-700 text-brand-500 focus:ring-brand-500"
              />
            </label>
          </div>
        </GlassCard>
      )}

      {activeTab === 'SECURITY' && (
        <GlassCard className="space-y-4 max-w-xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
            <Shield className="w-5 h-5 mr-2 text-brand-500" />
            Password & Two-Factor Authentication
          </h3>

          <form onSubmit={(e) => { e.preventDefault(); toast.success("Password updated!"); }} className="space-y-4 pt-2">
            <Input label="Current Password" type="password" placeholder="••••••••" />
            <Input label="New Password" type="password" placeholder="••••••••" />
            <Button variant="primary" type="submit">Update Password</Button>
          </form>
        </GlassCard>
      )}

      {activeTab === 'API KEYS' && (
        <GlassCard className="space-y-4 max-w-2xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
            <Key className="w-5 h-5 mr-2 text-brand-500" />
            Agritech REST API Tokens
          </h3>
          <p className="text-xs text-slate-500">Access key for connecting John Deere, WeatherFlow, and LoRaWAN gateways.</p>

          <div className="p-3 rounded-xl bg-slate-900 text-emerald-400 text-xs font-mono flex items-center justify-between">
            <span>ag_live_99482810482019481a8c</span>
            <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText("ag_live_99482810482019481a8c"); toast.success("API Token copied!"); }}>
              Copy Token
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
