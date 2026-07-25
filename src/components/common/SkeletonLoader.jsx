import React from 'react';

export const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderItem = (key) => {
    if (type === 'card') {
      return (
        <div key={key} className="glass-card p-5 rounded-2xl animate-pulse space-y-4">
          <div className="flex justify-between items-center">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
            <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
          </div>
          <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
        </div>
      );
    }
    if (type === 'table') {
      return (
        <div key={key} className="py-3 flex space-x-4 animate-pulse items-center">
          <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
        </div>
      );
    }
    return (
      <div key={key} className="h-40 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse w-full"></div>
    );
  };

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, idx) => renderItem(idx))}
    </div>
  );
};
