import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Sun, Flame, ShieldAlert, CloudRain, Wind } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { temperatureTrendData, weatherData } from '../data/mockData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const Temperature = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">
            <Thermometer className="w-4 h-4" />
            <span>Thermal Microclimate Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Soil & Ambient Temperature Analytics
          </h1>
        </div>

        <div className="flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full text-xs font-bold text-amber-600 dark:text-amber-400">
          <span>Heat Index: 26°C (No Frost Risk)</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Ambient Air Temp"
          value="24.2"
          unit="°C"
          change="Normal Range"
          changeType="neutral"
          icon={Thermometer}
          iconBg="from-amber-500 to-orange-500"
        />
        <StatCard
          title="Rootzone Soil Temp"
          value="20.8"
          unit="°C"
          change="Optimal Germination"
          changeType="increase"
          icon={Sun}
          iconBg="from-yellow-500 to-amber-600"
        />
        <StatCard
          title="Peak Heat Index Today"
          value="29.1"
          unit="°C"
          change="15:00 Peak"
          changeType="increase"
          icon={Flame}
          iconBg="from-red-500 to-rose-600"
        />
        <StatCard
          title="Frost Protection Status"
          value="Safe"
          unit=""
          change="Min 14°C Forecast"
          changeType="increase"
          icon={ShieldAlert}
          iconBg="from-blue-500 to-indigo-600"
        />
      </div>

      {/* Main Temp Trends Chart */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              24-Hour Ambient vs Soil Temperature Dynamics
            </h3>
            <p className="text-xs text-slate-500">Thermal buffer delta between ambient air and 30cm soil depth</p>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={temperatureTrendData.hourly}>
              <defs>
                <linearGradient id="ambientGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[12, 35]} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="ambientTemp" name="Ambient Air Temp (°C)" stroke="#f59e0b" strokeWidth={3} fill="url(#ambientGrad)" />
              <Area type="monotone" dataKey="soilTemp" name="Rootzone Soil Temp (°C)" stroke="#10b981" strokeWidth={2} fill="url(#soilGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* 7-Day Temperature Forecast Cards */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">7-Day Thermal Forecast</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {temperatureTrendData.forecast.map((fc, idx) => (
            <GlassCard key={idx} className="p-3 text-center space-y-2 hover:border-amber-500/40">
              <span className="text-xs font-bold text-slate-500 block uppercase">{fc.day}</span>
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 w-10 h-10 mx-auto flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                {fc.maxTemp}° <span className="text-xs text-slate-400 font-normal">/ {fc.minTemp}°</span>
              </div>
              <span className="text-[10px] font-semibold text-slate-400 block truncate">{fc.status}</span>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
