import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sprout, Mail, Lock, User, CheckCircle2, Shield } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

export const Register = () => {
  const { register: registerUser, loading } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    const success = await registerUser(data.name, data.email, data.password);
    if (success) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-emerald-950 via-agrodark-bg to-brand-950 text-slate-100 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl glass-panel dark:bg-agrodark-card/90 rounded-3xl p-8 sm:p-10 shadow-2xl border border-brand-500/20 relative z-10"
      >
        <div className="flex items-center space-x-3 mb-6 justify-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/40">
            <Sprout className="w-7 h-7 animate-pulse" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">AgroVision SaaS</h1>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-center text-white mb-2">
          Create Agronomist Account
        </h2>
        <p className="text-xs text-center text-slate-400 mb-6">
          Start your 30-day trial with full access to AI telemetry and NPK analytics.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Dr. Elena Vance"
            icon={User}
            required
            {...register('name', { required: 'Full name is required' })}
            error={errors.name?.message}
          />

          <Input
            label="Work Email"
            type="email"
            placeholder="elena@agrifarm.io"
            icon={Mail}
            required
            {...register('email', { required: 'Work email is required' })}
            error={errors.email?.message}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              required
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
              error={errors.password?.message}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              required
              {...register('confirmPassword', {
                required: 'Please confirm password',
                validate: (val) => val === password || 'Passwords do not match',
              })}
              error={errors.confirmPassword?.message}
            />
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-400 pt-2">
            <input
              type="checkbox"
              id="terms"
              required
              className="rounded border-slate-700 bg-agrodark-bg text-brand-500 focus:ring-brand-500/40"
              {...register('terms', { required: true })}
            />
            <label htmlFor="terms" className="cursor-pointer">
              I agree to the <a href="#terms" onClick={(e) => e.preventDefault()} className="text-emerald-400 underline">Terms of Service</a> & <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-emerald-400 underline">Privacy Policy</a>
            </label>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={loading}
            className="w-full shadow-glow-green"
          >
            Create Free Account
          </Button>
        </form>

        <div className="text-center text-xs text-slate-400 mt-6 pt-4 border-t border-slate-800">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-emerald-400 hover:underline">
            Sign In Here
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
