import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, AlertTriangle, CheckCircle, Play, Sliders, ArrowDown, ArrowUp } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/common/Badge';
import { moistureTrendData, fieldsData } from '../data/mockData';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import toast from 'react-hot-toast';

export const SoilMoisture = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('hourly');

  const handleStartIrrigation = (fieldName) => {
    toast.success(`Automated drip irrigation cycle started for ${fieldName}`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">
            <Droplets className="w-4 h-4" />
            <span>Hydrology Telemetry & Rootzone Moisture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Soil Moisture Analytics
          </h1>
        </div>

        <div className="flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400">
          <span>Avg Moisture: 68.4% (Optimal Range 60-80%)</span>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Current Moisture Level"
          value="68.4"
          unit="%"
          change="Optimal"
          changeType="increase"
          icon={Droplets}
          iconBg="from-blue-600 to-cyan-400"
        />
        <StatCard
          title="Daily Evapotranspiration"
          value="4.2"
          unit="mm/day"
          change="Normal Loss"
          changeType="neutral"
          icon={ArrowDown}
          iconBg="from-amber-500 to-orange-400"
        />
        <StatCard
          title="Water Delivered Today"
          value="14,200"
          unit="Liters"
          change="-18% vs yesterday"
          changeType="decrease"
          icon={ArrowUp}
          iconBg="from-emerald-500 to-teal-400"
        />
        <StatCard
          title="Low Moisture Alerts"
          value="1"
          unit="Field"
          change="Action Required"
          changeType="decrease"
          icon={AlertTriangle}
          iconBg="from-red-500 to-rose-600"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Historical Moisture Trends (2 Cols) */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Historical Moisture Telemetry
              </h3>
              <p className="text-xs text-slate-500">Rootzone sensor nodes depth 15cm & 45cm</p>
            </div>

            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-agrodark-bg p-1 rounded-xl text-xs font-semibold">
              {['hourly', 'weekly', 'monthly'].map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPeriod(p)}
                  className={`px-3 py-1 rounded-lg capitalize transition-all ${
                    selectedPeriod === p
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {selectedPeriod === 'hourly' ? (
                <LineChart data={moistureTrendData.hourly}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} domain={[40, 90]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="fieldA" name="Emerald Sector A (%)" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="fieldB" name="Sunrise Barley (%)" stroke="#f59e0b" strokeWidth={2} />
                  <Line type="monotone" dataKey="fieldC" name="Highland Vineyard (%)" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="target" name="Optimal Threshold (65%)" stroke="#ef4444" strokeDasharray="5 5" strokeWidth={1.5} />
                </LineChart>
              ) : (
                <BarChart data={moistureTrendData.weekly}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="moisture" name="Soil Moisture (%)" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="rainfall" name="Rainfall (mm)" fill="#22c55e" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Moisture Alert & Automated Action Card */}
        <GlassCard className="space-y-4 flex flex-col justify-between border-l-4 border-l-red-500">
          <div>
            <div className="flex items-center space-x-2 text-red-500 font-bold text-xs uppercase tracking-wider mb-2">
              <AlertTriangle className="w-4 h-4 animate-bounce" />
              <span>Moisture Threshold Alert</span>
            </div>

            <h4 className="text-base font-extrabold text-slate-900 dark:text-white mb-1">
              Riverbed Soybean Basin
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Moisture dropped to <strong className="text-red-500 font-bold">42%</strong>. Rootzone drought stress risk detected for high-yield soybean phase.
            </p>

            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-agrodark-bg space-y-2 text-xs font-semibold mb-4">
              <div className="flex justify-between">
                <span className="text-slate-400">Target Moisture:</span>
                <span className="text-emerald-500">65.0%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Water Deficit:</span>
                <span className="text-red-500">23.0% (-14.2 L/m²)</span>
              </div>
            </div>
          </div>

          <Button
            variant="primary"
            icon={Play}
            onClick={() => handleStartIrrigation("Riverbed Soybean Basin")}
            className="w-full"
          >
            Start Drip Irrigation (25mm)
          </Button>
        </GlassCard>
      </div>

      {/* Field Sector Moisture Breakdown List */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Field Sector Moisture Breakdown
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fieldsData.map((f) => (
            <GlassCard key={f.id} className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{f.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold">{f.cropType}</span>
                </div>
                <Badge status={f.moisturePercent < 55 ? "Critical" : "Healthy"}>
                  {f.moisturePercent}% Moisture
                </Badge>
              </div>

              <div className="space-y-1">
                <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      f.moisturePercent < 55
                        ? "bg-red-500"
                        : f.moisturePercent > 75
                        ? "bg-blue-500"
                        : "bg-emerald-500"
                    }`}
                    style={{ width: `${f.moisturePercent}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>Last Watered: {f.lastIrrigated}</span>
                <button
                  onClick={() => handleStartIrrigation(f.name)}
                  className="font-bold text-brand-600 dark:text-emerald-400 hover:underline"
                >
                  Schedule Water →
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
