import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Droplets,
  Thermometer,
  TestTube,
  Activity,
  CloudSun,
  Zap,
  TrendingUp,
  RefreshCw,
  Plus,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { GaugeMeter } from '../components/common/GaugeMeter';
import { GlassCard } from '../components/common/GlassCard';
import { AIRecommendationBanner } from '../components/dashboard/AIRecommendationBanner';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/common/Badge';
import { farmOverviewStats, moistureTrendData, fieldsData } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { AddFieldModal } from '../components/fields/AddFieldModal';
import { FieldDetailModal } from '../components/fields/FieldDetailModal';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const { fields, selectedFieldId } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedInspectField, setSelectedInspectField] = useState(null);
  const [timeRange, setTimeRange] = useState('24h');

  const filteredFields = selectedFieldId === 'ALL'
    ? fields
    : fields.filter((f) => f.id === selectedFieldId);

  const handleSyncSensors = () => {
    toast.success("Syncing 142 Telemetry Nodes...");
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 uppercase tracking-widest mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Live Agricultural Command Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Farm Overview & AI Telemetry
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="secondary" size="sm" icon={RefreshCw} onClick={handleSyncSensors}>
            Sync Telemetry
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
            Add Field
          </Button>
        </div>
      </div>

      {/* 8 Overview Metric Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Managed Fields"
          value={fields.length}
          unit="Sectors"
          change="+2 new this month"
          changeType="increase"
          icon={MapPin}
          iconBg="from-brand-600 to-emerald-400"
          delay={0.05}
        />
        <StatCard
          title="Average Soil Moisture"
          value={farmOverviewStats.avgSoilMoisture}
          unit="%"
          change="Optimal +4.2%"
          changeType="increase"
          icon={Droplets}
          iconBg="from-blue-600 to-cyan-400"
          delay={0.1}
        />
        <StatCard
          title="Average Soil Temp"
          value={farmOverviewStats.avgTemperature}
          unit="°C"
          change="Microclimate Normal"
          changeType="neutral"
          icon={Thermometer}
          iconBg="from-amber-500 to-orange-400"
          delay={0.15}
        />
        <StatCard
          title="Nitrogen Level (N)"
          value={farmOverviewStats.avgNitrogen}
          unit="mg/kg"
          change="-6.1% Target"
          changeType="decrease"
          icon={TestTube}
          iconBg="from-purple-600 to-indigo-400"
          delay={0.2}
        />
        <StatCard
          title="Phosphorus (P)"
          value={farmOverviewStats.avgPhosphorus}
          unit="mg/kg"
          change="Optimal"
          changeType="increase"
          icon={Activity}
          iconBg="from-emerald-600 to-teal-400"
          delay={0.25}
        />
        <StatCard
          title="Potassium (K)"
          value={farmOverviewStats.avgPotassium}
          unit="mg/kg"
          change="+12mg Bal."
          changeType="increase"
          icon={Zap}
          iconBg="from-yellow-500 to-amber-600"
          delay={0.3}
        />
        <StatCard
          title="Soil Health Index"
          value={farmOverviewStats.overallHealthScore}
          unit="/100"
          change="High Biological"
          changeType="increase"
          icon={ShieldCheck}
          iconBg="from-brand-500 to-green-600"
          delay={0.35}
        />
        <StatCard
          title="Weather Condition"
          value="Optimal"
          unit="Growth"
          change="12% Rain Chance"
          changeType="neutral"
          icon={CloudSun}
          iconBg="from-sky-500 to-blue-400"
          delay={0.4}
        />
      </div>

      {/* AI Recommendation Banner */}
      <AIRecommendationBanner />

      {/* Main Charts & Health Score Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Dual-Axis Telemetry Line/Area Chart (2 Cols) */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <Activity className="w-5 h-5 text-brand-500 mr-2" />
                Soil Moisture vs Temperature Telemetry
              </h3>
              <p className="text-xs text-slate-500">Live 24-hour telemetry stream from rootzone sensor nodes</p>
            </div>

            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-agrodark-bg p-1 rounded-xl text-xs font-semibold">
              {['24h', '7d', '30d', '1y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    timeRange === range
                      ? 'bg-brand-500 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moistureTrendData.hourly}>
                <defs>
                  <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="fieldA"
                  name="Soil Moisture (%)"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#moistureGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="fieldB"
                  name="Rootzone Temp (°C)"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#tempGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Soil Health Index Gauge Card (1 Col) */}
        <GlassCard className="flex flex-col justify-between items-center text-center">
          <div className="w-full text-left pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Soil Health Index</h3>
            <p className="text-xs text-slate-500">Biological activity & microbial balance</p>
          </div>

          <div className="py-4">
            <GaugeMeter
              score={farmOverviewStats.overallHealthScore}
              label="Overall Farm Index"
              sublabel="Excellent Bio-Activity"
              size={210}
            />
          </div>

          <div className="w-full pt-4 border-t border-slate-200/60 dark:border-agrodark-border grid grid-cols-2 gap-2 text-left text-xs font-semibold">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
              <span className="text-slate-400 block text-[10px]">WATER EFFICIENCY</span>
              <span className="text-brand-500 font-bold">94.8% Optimal</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
              <span className="text-slate-400 block text-[10px]">YIELD INCREMENT</span>
              <span className="text-emerald-500 font-bold">+18.4% Est.</span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Field Overview Sector Cards */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Field Sectors</h3>
          <span className="text-xs font-semibold text-slate-500">Showing {filteredFields.length} Sectors</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFields.map((f, idx) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => setSelectedInspectField(f)}
              className="glass-card rounded-2xl overflow-hidden hover:border-brand-500/50 cursor-pointer group transition-all"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <Badge status={f.status}>{f.status}</Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">{f.cropType}</span>
                  <h4 className="text-base font-bold truncate">{f.name}</h4>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">MOISTURE</span>
                    <span className="font-extrabold text-blue-500">{f.moisturePercent}%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">TEMP</span>
                    <span className="font-extrabold text-amber-500">{f.tempCelsius}°C</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">HEALTH</span>
                    <span className="font-extrabold text-emerald-500">{f.healthScore}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>{f.areaHectares} Hectares</span>
                  <span className="font-semibold text-brand-600 dark:text-emerald-400 flex items-center group-hover:translate-x-1 transition-transform">
                    Inspect Field <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <AddFieldModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <FieldDetailModal
        field={selectedInspectField}
        isOpen={!!selectedInspectField}
        onClose={() => setSelectedInspectField(null)}
      />
    </div>
  );
};
