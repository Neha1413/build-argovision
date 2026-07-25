import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { clsx } from 'clsx';

export const Input = React.forwardRef(
  (
    {
      label,
      type = 'text',
      error,
      icon: Icon,
      rightIcon: RightIcon,
      className,
      placeholder,
      id,
      required = false,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPasswordType = type === 'password';
    const actualType = isPasswordType ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <div className="relative flex items-center">
          {Icon && (
            <div className="absolute left-3.5 pointer-events-none text-slate-400 dark:text-slate-500">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <input
            id={id}
            ref={ref}
            type={actualType}
            placeholder={placeholder}
            className={clsx(
              "w-full px-4 py-2.5 text-sm rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50 glass-input dark:placeholder-slate-500",
              Icon && "pl-10",
              (isPasswordType || RightIcon) && "pr-10",
              error ? "border-red-500 focus:ring-red-500/40" : "hover:border-slate-400 dark:hover:border-brand-500/40",
              className
            )}
            {...props}
          />
          {isPasswordType ? (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-slate-400 hover:text-brand-500 transition-colors focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          ) : RightIcon ? (
            <div className="absolute right-3.5 text-slate-400 pointer-events-none">
              <RightIcon className="w-4 h-4" />
            </div>
          ) : null}
        </div>
        {error && (
          <p className="text-xs text-red-500 font-medium pl-1 animate-pulse">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
