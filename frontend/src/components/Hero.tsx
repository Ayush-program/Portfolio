'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Cpu, Database, Sparkles, FileText, CheckCircle2, Bot, Layers, Zap, Eye, Mic } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'eligibility' | 'meeto' | 'captcha'>('eligibility');

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-grid-pattern overflow-hidden">
      {/* Subtle Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider shadow-inner">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>{PROFILE_DATA.fullName} — {PROFILE_DATA.title}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Building <span className="text-gradient">Intelligent AI Systems</span> for Real-World Problems.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed font-sans">
              {PROFILE_DATA.bio}
            </p>

            {/* Keyword Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['AI Agents', 'RAG Pipelines', 'LLMs', 'Computer Vision', 'FastAPI', 'Automation'].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-md text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-800">
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-white font-semibold hover:bg-slate-800 transition-all"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Let&apos;s Work Together</span>
              </Link>

              <a
                href={PROFILE_DATA.resumeUrl}
                download="Ayush_Gaudani_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white font-medium transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Hero Right Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/90 via-slate-950/90 to-slate-900/90 p-6 border border-cyan-500/30 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Top Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    AG
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
                      Production AI Hub
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono">Ayush Gaudani Engine</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-950/80 rounded-full border border-emerald-800/80">
                  SYSTEM READY
                </span>
              </div>

              {/* Metrics Badge Grid */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400">
                    <Bot className="w-3.5 h-3.5" />
                    <span>LLM / GenAI</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-mono">Groq LLaMA 3.3 & LangChain</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-400">
                    <Database className="w-3.5 h-3.5" />
                    <span>Vector RAG</span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-mono">ChromaDB + FAISS (&lt;95ms)</p>
                </div>
              </div>

              {/* Interactive System Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1">
                  <span>Live Production Systems</span>
                  <span className="text-[10px] text-cyan-400 font-mono">Click to preview</span>
                </div>

                <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveTab('eligibility')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      activeTab === 'eligibility'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Eligibility AI
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('meeto')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      activeTab === 'meeto'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Meeto AI
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('captcha')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      activeTab === 'captcha'
                        ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    CNN OCR
                  </button>
                </div>

                {/* Tab Content Box */}
                {activeTab === 'eligibility' && (
                  <div className="p-4 rounded-xl bg-slate-950/90 border border-cyan-500/40 space-y-2.5 font-sans text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white flex items-center gap-1.5 text-xs">
                        <FileText className="w-4 h-4 text-cyan-400" />
                        AI Tender Eligibility Checker
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                        QUALIFIED 98.4%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      Extracts compliance clauses from 300+ page PDFs using RAG & FastAPI to evaluate corporate eligibility.
                    </p>
                    <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Stack: Python, LLM, FastAPI, RAG</span>
                      <span className="text-cyan-400">Deployed @ Tender Solution LLP</span>
                    </div>
                  </div>
                )}

                {activeTab === 'meeto' && (
                  <div className="p-4 rounded-xl bg-slate-950/90 border border-purple-500/40 space-y-2.5 font-sans text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white flex items-center gap-1.5 text-xs">
                        <Mic className="w-4 h-4 text-purple-400" />
                        Meeting Assistant (Meeto)
                      </span>
                      <span className="text-[10px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                        WHISPER + SARVAM
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      Transcribes YouTube/local videos, generates meeting summaries & action items, and runs RAG chat over transcripts.
                    </p>
                    <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Stack: LangChain, Mistral AI, ChromaDB</span>
                      <span className="text-purple-400">Multilingual Intelligence</span>
                    </div>
                  </div>
                )}

                {activeTab === 'captcha' && (
                  <div className="p-4 rounded-xl bg-slate-950/90 border border-indigo-500/40 space-y-2.5 font-sans text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white flex items-center gap-1.5 text-xs">
                        <Eye className="w-4 h-4 text-indigo-400" />
                        CAPTCHA OCR & Auto Downloader
                      </span>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                        ACCURACY 99.2%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      Deep learning CNN model solving portal CAPTCHAs with Selenium headless automation to download tender archives into MySQL.
                    </p>
                    <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Stack: CNN, OpenCV, Selenium, MySQL</span>
                      <span className="text-indigo-400">Automated Pipeline</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
