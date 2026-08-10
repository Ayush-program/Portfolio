'use client';

import React from 'react';
import { ACHIEVEMENTS_STATS } from '../data/portfolioData';

export const Stats: React.FC = () => {
  return (
    <section className="py-12 bg-slate-950/80 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-slate-900/50 border border-slate-800/80 text-center space-y-1"
            >
              <div className="text-3xl sm:text-4xl font-black text-gradient">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-white tracking-tight">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 font-mono">
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
