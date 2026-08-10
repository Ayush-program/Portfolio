'use client';

import React from 'react';
import { SectionHeading } from './SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Brain, Layers, Server, Database, Wrench } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  ai_genai: <Brain className="w-5 h-5 text-cyan-400" />,
  machine_learning: <Cpu className="w-5 h-5 text-indigo-400" />,
  deep_learning: <Layers className="w-5 h-5 text-purple-400" />,
  backend: <Server className="w-5 h-5 text-emerald-400" />,
  databases: <Database className="w-5 h-5 text-amber-400" />,
  tools: <Wrench className="w-5 h-5 text-blue-400" />
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Proficiency"
          title="Skills & Technologies"
          subtitle="A comprehensive overview of my technical stack across AI engineering, machine learning, backend APIs, and modern development tools."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="p-6 rounded-2xl glass-card border border-slate-800/80 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800/80">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    {CATEGORY_ICONS[cat.id] || <Brain className="w-5 h-5 text-cyan-400" />}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {cat.categoryTitle}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
