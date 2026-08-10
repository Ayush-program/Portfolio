'use client';

import React from 'react';
import Link from 'next/link';
import { SectionHeading } from './SectionHeading';
import { SERVICES_DATA } from '../data/portfolioData';
import { Bot, Database, Zap, Mic, Eye, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-6 h-6 text-cyan-400" />,
  Database: <Database className="w-6 h-6 text-indigo-400" />,
  Zap: <Zap className="w-6 h-6 text-purple-400" />,
  Mic: <Mic className="w-6 h-6 text-emerald-400" />,
  Eye: <Eye className="w-6 h-6 text-amber-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-rose-400" />
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Enterprise Solutions"
          title="AI Solutions I Build"
          subtitle="From autonomous agent workflows to context-rich document search and custom OCR models."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl glass-card glass-card-hover border border-slate-800/80 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-5 shadow-inner">
                  {SERVICE_ICONS[service.icon] || <Sparkles className="w-6 h-6 text-cyan-400" />}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-cyan-400">
                <span>Production Ready</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-900/50 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Have an AI idea? Let&apos;s build it.
            </h3>
            <p className="text-sm sm:text-base text-slate-300">
              Whether you need a custom RAG solution, document intelligence parser, or automated workflow agent, I can bring your vision into production.
            </p>
            <div className="pt-2">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
