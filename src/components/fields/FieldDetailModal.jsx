import React from 'react';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../ui/Button';
import { GaugeMeter } from '../common/GaugeMeter';
import { Droplets, Thermometer, TestTube, MapPin, Calendar, Cpu, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FieldDetailModal = ({ field, isOpen, onClose }) => {
  const { deleteField } = useApp();

  if (!field) return null;

  const handleDelete = () => {
    deleteField(field.id);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={field.name} maxWidth="max-w-2xl">
      <div className="space-y-6">
        {/* Banner Image & Status */}
        <div className="relative h-44 rounded-2xl overflow-hidden shadow-lg">
          <img src={field.image} alt={field.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end justify-between p-4">
            <div>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">{field.cropType}</span>
              <h3 className="text-xl font-extrabold text-white">{field.name}</h3>
              <p className="text-xs text-slate-300 flex items-center mt-0.5">
                <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-400" /> {field.location} ({field.areaHectares} ha)
              </p>
            </div>
            <Badge status={field.status}>{field.status}</Badge>
          </div>
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="glass-card p-3.5 rounded-xl border border-slate-200/60 dark:border-brand-500/20 text-center">
            <Droplets className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Moisture</span>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{field.moisturePercent}%</p>
          </div>

          <div className="glass-card p-3.5 rounded-xl border border-slate-200/60 dark:border-brand-500/20 text-center">
            <Thermometer className="w-5 h-5 text-amber-500 mx-auto mb-1" />
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Soil Temp</span>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{field.tempCelsius}°C</p>
          </div>

          <div className="glass-card p-3.5 rounded-xl border border-slate-200/60 dark:border-brand-500/20 text-center">
            <TestTube className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
            <span className="text-[10px] text-slate-400 font-semibold uppercase">NPK Ratio</span>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              {field.nitrogenLevel}/{field.phosphorusLevel}/{field.potassiumLevel}
            </p>
          </div>

          <div className="glass-card p-3.5 rounded-xl border border-slate-200/60 dark:border-brand-500/20 text-center">
            <Cpu className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Sensors</span>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{field.sensorCount} Active</p>
          </div>
        </div>

        {/* Health Meter & Specs */}
        <div className="flex flex-col sm:flex-row items-center justify-around glass-card p-4 rounded-2xl">
          <GaugeMeter score={field.healthScore} label="Field Health Index" size={160} />

          <div className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-brand-500" />
              <span>Last Irrigated: <strong className="text-slate-900 dark:text-white">{field.lastIrrigated}</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>pH Balance: <strong className="text-slate-900 dark:text-white">{field.phLevel} (Optimal)</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>GPS: <strong className="text-slate-900 dark:text-white">{field.coordinates}</strong></span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200/60 dark:border-agrodark-border flex justify-between items-center">
          <Button variant="danger" size="sm" icon={Trash2} onClick={handleDelete}>
            Remove Field
          </Button>
          <Button variant="primary" onClick={onClose}>
            Close Inspection
          </Button>
        </div>
      </div>
    </Modal>
  );
};
