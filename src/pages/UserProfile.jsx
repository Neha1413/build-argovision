import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Camera, Mail, Phone, MapPin, Award, Trophy, Zap, ShieldCheck, Edit3 } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const UserProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [title, setTitle] = useState(user?.title || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || '');

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, title, phone, location });
    setIsEditing(false);
  };

  const handleAvatarUpload = () => {
    toast.success("New avatar uploaded!");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner Card */}
      <GlassCard className="p-8 bg-gradient-to-r from-brand-950/90 via-agrodark-card to-emerald-950 text-white border border-brand-500/30">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          {/* Avatar Upload Container */}
          <div className="relative group">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-brand-500/50 shadow-2xl"
            />
            <button
              onClick={handleAvatarUpload}
              className="absolute inset-0 rounded-3xl bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
            >
              <Camera className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center sm:text-left flex-1 space-y-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold">{user?.name}</h1>
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <p className="text-sm font-semibold text-emerald-400">{user?.title}</p>
            <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start">
              <MapPin className="w-3.5 h-3.5 mr-1 text-brand-400" /> {user?.location}
            </p>
          </div>

          <Button variant="primary" icon={Edit3} onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
          </Button>
        </div>
      </GlassCard>

      {/* Editable Form or View Mode */}
      {isEditing ? (
        <GlassCard className="p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Edit Personal Information</h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input label="Job Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <Input label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div className="flex justify-end space-x-3 pt-2">
              <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Save Changes</Button>
            </div>
          </form>
        </GlassCard>
      ) : null}

      {/* Statistics & Badges Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bio Card */}
        <GlassCard className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Agronomist Bio</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {user?.bio}
          </p>
          <div className="pt-3 border-t border-slate-200/60 dark:border-agrodark-border space-y-2 text-xs font-semibold">
            <div className="flex justify-between">
              <span className="text-slate-400">Organization:</span>
              <span className="text-slate-900 dark:text-white">{user?.organization}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Work Email:</span>
              <span className="text-emerald-500">{user?.email}</span>
            </div>
          </div>
        </GlassCard>

        {/* Badges / Achievements */}
        <GlassCard className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Certifications & Badges</h3>
          <div className="space-y-2">
            {user?.achievements?.map((ach, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center space-x-3">
                <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{ach.title}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Activity Timeline */}
        <GlassCard className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recent Activity Log</h3>
          <div className="space-y-3 text-xs">
            {user?.activityLog?.map((act, idx) => (
              <div key={idx} className="flex items-start space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{act.action}</p>
                  <span className="text-[10px] text-slate-400">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
