import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Plus,
  Search,
  Filter,
  Grid,
  List,
  Droplets,
  Thermometer,
  TestTube,
  ArrowUpRight,
  Trash2,
} from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';
import { AddFieldModal } from '../components/fields/AddFieldModal';
import { FieldDetailModal } from '../components/fields/FieldDetailModal';

export const Fields = () => {
  const { fields, deleteField } = useApp();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedField, setSelectedField] = useState(null);

  const filteredFields = fields.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.cropType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-500 uppercase tracking-widest mb-1">
            <MapPin className="w-4 h-4" />
            <span>Farm Sector Portfolio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Field Management & Telemetry
          </h1>
        </div>

        <Button variant="primary" icon={Plus} onClick={() => setIsAddOpen(true)}>
          Register Field Sector
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Filter by field, crop, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl glass-input focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
          />
        </div>

        {/* Filters & View Switches */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
          {/* Status Filter */}
          <div className="flex items-center space-x-1 glass-input px-3 py-1.5 rounded-xl text-xs font-semibold">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer text-slate-700 dark:text-slate-200"
            >
              <option value="ALL" className="dark:bg-agrodark-card">All Statuses</option>
              <option value="Healthy" className="dark:bg-agrodark-card">Healthy</option>
              <option value="Attention" className="dark:bg-agrodark-card">Attention</option>
              <option value="Critical" className="dark:bg-agrodark-card">Critical</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-agrodark-bg p-1 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid or Table View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFields.map((f, idx) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => setSelectedField(f)}
              className="glass-card rounded-2xl overflow-hidden hover:border-brand-500/50 cursor-pointer group transition-all"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={f.image} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3">
                  <Badge status={f.status}>{f.status}</Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">{f.cropType}</span>
                  <h3 className="text-base font-bold truncate">{f.name}</h3>
                  <p className="text-xs text-slate-300 truncate">{f.location} ({f.areaHectares} ha)</p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">MOISTURE</span>
                    <span className="font-extrabold text-blue-500">{f.moisturePercent}%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">SOIL TEMP</span>
                    <span className="font-extrabold text-amber-500">{f.tempCelsius}°C</span>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-agrodark-bg">
                    <span className="text-[10px] text-slate-400 block font-semibold">HEALTH</span>
                    <span className="font-extrabold text-emerald-500">{f.healthScore}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-200/60 dark:border-agrodark-border">
                  <span>{f.sensorCount} Active Sensors</span>
                  <span className="font-semibold text-brand-600 dark:text-emerald-400 flex items-center group-hover:translate-x-1 transition-transform">
                    View Telemetry <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Table View */
        <GlassCard className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold">
              <thead className="bg-slate-100/70 dark:bg-agrodark-bg text-slate-500 uppercase tracking-wider border-b border-slate-200/60 dark:border-agrodark-border">
                <tr>
                  <th className="p-4">Field Sector</th>
                  <th className="p-4">Crop Type</th>
                  <th className="p-4">Area</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Moisture</th>
                  <th className="p-4">Temp</th>
                  <th className="p-4">Health Index</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-agrodark-border">
                {filteredFields.map((f) => (
                  <tr key={f.id} className="hover:bg-brand-500/5 transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center space-x-3">
                      <img src={f.image} alt={f.name} className="w-9 h-9 rounded-xl object-cover" />
                      <span>{f.name}</span>
                    </td>
                    <td className="p-4 text-slate-500">{f.cropType}</td>
                    <td className="p-4 text-slate-500">{f.areaHectares} ha</td>
                    <td className="p-4"><Badge status={f.status}>{f.status}</Badge></td>
                    <td className="p-4 font-bold text-blue-500">{f.moisturePercent}%</td>
                    <td className="p-4 font-bold text-amber-500">{f.tempCelsius}°C</td>
                    <td className="p-4 font-bold text-emerald-500">{f.healthScore}%</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedField(f)}
                        className="px-3 py-1.5 rounded-xl bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 font-bold"
                      >
                        Inspect
                      </button>
                      <button
                        onClick={() => deleteField(f.id)}
                        className="p-1.5 rounded-xl text-red-500 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Modals */}
      <AddFieldModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
      <FieldDetailModal field={selectedField} isOpen={!!selectedField} onClose={() => setSelectedField(null)} />
    </div>
  );
};
