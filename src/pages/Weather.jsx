import React from 'react';
import { motion } from 'framer-motion';
import {
  CloudSun,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Eye,
  Compass,
  Sunrise,
  Sunset,
  Zap,
} from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { weatherData } from '../data/mockData';

export const Weather = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-sky-500 uppercase tracking-widest mb-1">
            <CloudSun className="w-4 h-4" />
            <span>Hyper-Local Agronomical Meteorology</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Weather Telemetry & Forecast
          </h1>
          <p className="text-xs text-slate-500">{weatherData.location}</p>
        </div>

        <div className="flex items-center space-x-2 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-full text-xs font-bold text-sky-600 dark:text-sky-400">
          <span>Air Quality: {weatherData.airQuality}</span>
        </div>
      </div>

      {/* Main Live Weather Widget Card */}
      <GlassCard className="p-8 bg-gradient-to-br from-brand-950/90 via-agrodark-card to-emerald-950 text-white border border-brand-500/30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Main Temperature */}
          <div className="flex items-center space-x-6">
            <div className="p-4 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
              <Sun className="w-16 h-16 animate-spin-slow" />
            </div>
            <div>
              <div className="text-5xl font-extrabold tracking-tight">{weatherData.currentTemp}°C</div>
              <p className="text-base font-semibold text-emerald-400 mt-1">{weatherData.condition}</p>
              <span className="text-xs text-slate-400 font-medium">Feels like 25°C</span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-slate-400 flex items-center"><Droplets className="w-3.5 h-3.5 mr-1 text-blue-400" /> Humidity</span>
              <p className="text-lg font-bold text-white">{weatherData.humidity}%</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-slate-400 flex items-center"><Wind className="w-3.5 h-3.5 mr-1 text-teal-400" /> Wind Speed</span>
              <p className="text-lg font-bold text-white">{weatherData.windSpeed}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-slate-400 flex items-center"><CloudRain className="w-3.5 h-3.5 mr-1 text-sky-400" /> Rain Chance</span>
              <p className="text-lg font-bold text-white">{weatherData.rainChance}%</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-slate-400 flex items-center"><Sun className="w-3.5 h-3.5 mr-1 text-amber-400" /> UV Index</span>
              <p className="text-lg font-bold text-white">{weatherData.uvIndex}</p>
            </div>
          </div>

          {/* Sun Times & Barometer */}
          <div className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-semibold">
            <div className="flex items-center justify-between">
              <span className="flex items-center text-slate-300"><Sunrise className="w-4 h-4 mr-2 text-amber-400" /> Sunrise</span>
              <span className="text-white font-bold">{weatherData.sunrise}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center text-slate-300"><Sunset className="w-4 h-4 mr-2 text-orange-400" /> Sunset</span>
              <span className="text-white font-bold">{weatherData.sunset}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="flex items-center text-slate-300"><Compass className="w-4 h-4 mr-2 text-purple-400" /> Barometer</span>
              <span className="text-white font-bold">{weatherData.pressure}</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Hourly Forecast Carousel / Grid */}
      <div className="space-y-4 pt-2">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Today's Hourly Telemetry</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weatherData.hourlyForecast.map((h, idx) => (
            <GlassCard key={idx} className="p-3 text-center space-y-2 hover:border-sky-500/40">
              <span className="text-xs font-bold text-slate-400 block">{h.time}</span>
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500 w-10 h-10 mx-auto flex items-center justify-center">
                {h.icon === 'Sun' && <Sun className="w-5 h-5" />}
                {h.icon === 'CloudSun' && <CloudSun className="w-5 h-5" />}
                {h.icon === 'Cloud' && <CloudRain className="w-5 h-5 text-slate-400" />}
                {h.icon === 'CloudRain' && <CloudRain className="w-5 h-5 text-blue-500" />}
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-white">{h.temp}°C</div>
              <span className="text-[10px] font-bold text-blue-500 block">Rain {h.rain}</span>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* 7-Day Agronomical Forecast */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">7-Day Meteorological Outlook</h3>

        <div className="space-y-2">
          {weatherData.weeklyForecast.map((wf, idx) => (
            <GlassCard key={idx} className="p-4 flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-4 w-1/4">
                <span className="font-bold text-slate-900 dark:text-white text-sm w-16">{wf.day}</span>
                <span className="text-slate-400 font-medium hidden sm:inline">{wf.condition}</span>
              </div>

              <div className="flex items-center space-x-2 text-blue-500">
                <CloudRain className="w-4 h-4" />
                <span>{wf.rain}% Rain Chance</span>
              </div>

              <div className="flex items-center space-x-3 text-sm font-extrabold text-slate-900 dark:text-white">
                <span className="text-amber-500">{wf.high}°C</span>
                <span className="text-slate-400">/</span>
                <span className="text-blue-400">{wf.low}°C</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
