import React from 'react';
import { TestTube, Zap, Activity, CheckCircle, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/ui/Button';
import { npkData } from '../data/mockData';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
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

export const NPKAnalytics = () => {
  const handleApplyFertilizer = (fieldName, formula) => {
    toast.success(`Fertilizer application task created: ${formula} for ${fieldName}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-purple-500 uppercase tracking-widest mb-1">
            <TestTube className="w-4 h-4" />
            <span>Soil Chemical Composition & Macro-Nutrients</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            NPK Nutrient Balance Analytics
          </h1>
        </div>

        <div className="flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-full text-xs font-bold text-purple-600 dark:text-purple-400">
          <span>Overall Ratio: 145N - 48P - 210K (Balanced)</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Nitrogen (N)"
          value="145"
          unit="mg/kg"
          change="Optimal 150 Target"
          changeType="neutral"
          icon={TestTube}
          iconBg="from-purple-600 to-indigo-500"
        />
        <StatCard
          title="Phosphorus (P)"
          value="48"
          unit="mg/kg"
          change="Target 50 mg/kg"
          changeType="increase"
          icon={Activity}
          iconBg="from-emerald-500 to-teal-600"
        />
        <StatCard
          title="Potassium (K)"
          value="210"
          unit="mg/kg"
          change="Rich Balance"
          changeType="increase"
          icon={Zap}
          iconBg="from-amber-500 to-yellow-600"
        />
        <StatCard
          title="Soil pH Index"
          value="6.8"
          unit="pH"
          change="Slightly Acidic (Ideal)"
          changeType="increase"
          icon={ShieldCheck}
          iconBg="from-brand-600 to-emerald-500"
        />
      </div>

      {/* Main NPK Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart: Soil Chemical Equilibrium */}
        <GlassCard className="space-y-4">
          <div className="pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Soil Chemical Equilibrium Radar
            </h3>
            <p className="text-xs text-slate-500">Current macronutrient spectrum vs agronomical ideal</p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={npkData.radarData}>
                <PolarGrid opacity={0.2} />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 250]} stroke="#94a3b8" fontSize={10} />
                <Radar name="Current Soil Level" dataKey="Current" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} />
                <Radar name="Ideal Target" dataKey="Ideal" stroke="#22c55e" fill="#22c55e" fillOpacity={0.2} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Stacked Bar Chart: Field-by-Field NPK Comparison */}
        <GlassCard className="space-y-4">
          <div className="pb-2 border-b border-slate-200/60 dark:border-agrodark-border">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Field Sector NPK Level Comparison
            </h3>
            <p className="text-xs text-slate-500">Nitrogen, Phosphorus, and Potassium across key sectors</p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={npkData.fieldComparison}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="fieldName" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Legend />
                <Bar dataKey="nitrogen" name="Nitrogen (N)" fill="#a855f7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="phosphorus" name="Phosphorus (P)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="potassium" name="Potassium (K)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Customized Fertilizer Recommendation Cards */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          AI Fertilizer Enrichment Recommendations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <GlassCard className="p-5 space-y-3 border-l-4 border-l-purple-500">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-500 uppercase">Nitrogen Deficit</span>
              <span className="text-xs text-slate-400 font-semibold">Priority: Medium</span>
            </div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">Sunrise Golden Barley</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Nitrogen is 26% below target (110 vs 150 mg/kg). Apply liquid Urea (46-0-0) fertigation.
            </p>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => handleApplyFertilizer("Sunrise Golden Barley", "Urea 46-0-0")}
            >
              Apply Liquid N (12 kg/ha)
            </Button>
          </GlassCard>

          <GlassCard className="p-5 space-y-3 border-l-4 border-l-emerald-500">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-500 uppercase">Balanced Optimum</span>
              <span className="text-xs text-slate-400 font-semibold">Priority: Low</span>
            </div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">Emerald Valley Sector A</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              NPK ratio is 160-52-220, perfectly matched for organic corn silking phase.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => toast.success("No fertigation required.")}
            >
              Maintain Current Ratio
            </Button>
          </GlassCard>

          <GlassCard className="p-5 space-y-3 border-l-4 border-l-amber-500">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-500 uppercase">Phosphorus Deficit</span>
              <span className="text-xs text-slate-400 font-semibold">Priority: High</span>
            </div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">Riverbed Soybean Basin</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Phosphorus is low (28 mg/kg). Root growth node development requires DAP (18-46-0).
            </p>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => handleApplyFertilizer("Riverbed Soybean Basin", "DAP 18-46-0")}
            >
              Apply DAP Blend
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
