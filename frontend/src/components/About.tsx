'use client';

import React from 'react';
import { SectionHeading } from './SectionHeading';
import { PROFILE_DATA } from '../data/portfolioData';
import { Code2, Brain, Bot, Database, Zap, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <Brain className="w-5 h-5 text-cyan-400" />,
      title: "Generative AI & LLMs",
      desc: "Architecting RAG pipelines, prompt engineering strategies, and domain-specific knowledge bases."
    },
    {
      icon: <Bot className="w-5 h-5 text-indigo-400" />,
      title: "Agentic Workflows",
      desc: "Building multi-agent reasoning tools with LangChain and LangGraph to perform business actions."
    },
    {
      icon: <Zap className="w-5 h-5 text-purple-400" />,
      title: "Intelligent Automation",
      desc: "Connecting Selenium scrapers, custom CNN OCR models, and document pipelines."
    },
    {
      icon: <Code2 className="w-5 h-5 text-emerald-400" />,
      title: "Backend AI APIs",
      desc: "Developing fast, scalable REST APIs using Python, FastAPI, and Pydantic."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Background & Expertise"
          title="About Me"
          subtitle="Passionate about transforming complex machine learning research into production-oriented AI systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* About Text */}
          <div className="lg:col-span-6 space-y-6 text-slate-300">
            <p className="text-lg leading-relaxed font-sans">
              {PROFILE_DATA.about}
            </p>

            <p className="text-base text-slate-400 leading-relaxed font-sans">
              I specialize in bridging the gap between cutting-edge Large Language Models and actual deployment. My core expertise covers <strong className="text-white">Python, LLMs, RAG, LangChain, LangGraph, FastAPI, Computer Vision, NLP, SQL, Vector Databases (ChromaDB, FAISS)</strong>, and automated document extraction frameworks.
            </p>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white mb-1">Production Mindset</h4>
                <p className="text-xs text-slate-400">
                  I prioritize reproducible code, low-latency API response times, zero-hallucination prompt boundaries, and scalable data pipelines designed for real-world enterprise adoption.
                </p>
              </div>
            </div>
          </div>

          {/* Core Pillars Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl glass-card glass-card-hover border border-slate-800/80 flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
