'use client';

import React from 'react';
import { SectionHeading } from './SectionHeading';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export const Workflow: React.FC = () => {
  return (
    <section className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Engineering Lifecycle"
          title="From Idea to Production"
          subtitle="A systematic, battle-tested methodology for engineering robust AI systems, document intelligence tools, and APIs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-card border border-slate-800/80 hover:border-slate-700 transition-all duration-300 relative group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-slate-700 group-hover:text-cyan-400 font-mono transition-colors">
                  {item.step}
                </span>
                <div className="w-2 h-2 rounded-full bg-cyan-400 opacity-60 group-hover:opacity-100" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
