import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, Mail, Lock, LogIn, Sparkles, CheckCircle2 } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { FaMicrosoft } from 'react-icons/fa';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

export const Login = () => {
  const { login, loginWithOAuth, loading } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: 'marcus.vance@agrovision.io',
      password: 'password123',
      rememberMe: true,
    },
  });

  const onSubmit = async (data) => {
    const success = await login(data.email, data.password);
    if (success) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      navigate('/');
    }
  };

  const handleOAuth = async (provider) => {
    const success = await loginWithOAuth(provider);
    if (success) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-emerald-950 via-agrodark-bg to-brand-950 text-slate-100 relative overflow-hidden">
      {/* Background Animated Floating Glow Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-5xl glass-panel dark:bg-agrodark-card/90 rounded-3xl overflow-hidden shadow-2xl border border-brand-500/20 grid grid-cols-1 lg:grid-cols-2 relative z-10"
      >
        {/* Left Side: Login Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-between space-y-6">
          <div>
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/40">
                <Sprout className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">AgroVision</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              Welcome back
            </h2>
            <p className="text-sm text-slate-400 font-medium mb-6">
              Sign in to your precision agronomy dashboard to inspect real-time field telemetry.
            </p>

            {/* OAuth Single Click Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => handleOAuth('Google')}
                className="flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl glass-input hover:bg-white/10 border border-slate-700 text-xs font-semibold text-white transition-all"
              >
                <FcGoogle className="w-4 h-4" />
                <span>Google Login</span>
              </button>
              <button
                type="button"
                onClick={() => handleOAuth('Microsoft')}
                className="flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl glass-input hover:bg-white/10 border border-slate-700 text-xs font-semibold text-white transition-all"
              >
                <FaMicrosoft className="w-4 h-4 text-blue-400" />
                <span>Microsoft Login</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-slate-800 w-full" />
              <span className="bg-agrodark-card px-3 text-xs font-bold text-slate-500 uppercase absolute">
                Or with email
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Work Email"
                type="email"
                placeholder="name@farm.com"
                icon={Mail}
                required
                {...register('email', { required: 'Email is required' })}
                error={errors.email?.message}
              />

              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                required
                {...register('password', { required: 'Password is required' })}
                error={errors.password?.message}
              />

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-slate-700 bg-agrodark-bg text-brand-500 focus:ring-brand-500/40"
                    {...register('rememberMe')}
                  />
                  <span className="text-slate-400 font-medium">Remember me</span>
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to email."); }} className="font-semibold text-emerald-400 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                className="w-full shadow-glow-green"
              >
                Sign In to Dashboard
              </Button>
            </form>
          </div>

          <div className="text-center text-xs text-slate-400">
            Don't have an AgroVision account?{' '}
            <Link to="/register" className="font-bold text-emerald-400 hover:underline">
              Create an Account
            </Link>
          </div>
        </div>

        {/* Right Side: Animated Illustration Banner */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-brand-950/80 via-agrodark-card to-emerald-950 border-l border-brand-500/20 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-6">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Next-Gen Agricultural AI</span>
            </div>
            <h3 className="text-3xl font-extrabold text-white leading-tight mb-4">
              Real-Time Soil Telemetry & Microclimate Intelligence
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Monitor soil moisture vectors, NPK chemical balances, and predictive weather shock alerts across all farm sectors with 99.4% sensor precision.
            </p>
          </div>

          {/* Graphic Elements */}
          <div className="relative my-8 flex justify-center">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel p-6 rounded-3xl border border-brand-500/30 shadow-2xl max-w-sm w-full space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Sector A - Corn Rootzone</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">OPTIMAL</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-300 font-semibold">
                  <span>Soil Moisture</span>
                  <span>72.4%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 w-[72%]" />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span className="flex items-center text-emerald-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> 142 Nodes Syncing
                </span>
                <span>Updated 1m ago</span>
              </div>
            </motion.div>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Trusted by 2,400+ commercial agronomists and research institutions globally.
          </div>
        </div>
      </motion.div>
    </div>
  );
};
