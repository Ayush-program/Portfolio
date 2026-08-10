'use client';

import React, { useState } from 'react';
import { SectionHeading } from './SectionHeading';
import { ProjectCard } from './ProjectCard';
import { PROJECTS_DATA } from '../data/portfolioData';

export const FeaturedProjects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'genai' | 'automation' | 'ml'>('all');

  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);
  const otherProjects = PROJECTS_DATA.filter((p) => !p.featured);

  const filteredFeatured = featuredProjects.filter((p) => {
    if (filter === 'genai') return p.category.includes('GenAI');
    if (filter === 'automation') return p.category.includes('Automation') || p.category.includes('Vision');
    if (filter === 'ml') return p.category.includes('Machine Learning');
    return true;
  });

  return (
    <section id="projects" className="py-20 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Production Case Studies"
          title="Featured AI Projects"
          subtitle="Real-world AI systems, document intelligence tools, computer vision scrapers, and predictive machine learning models built for industry applications."
        />

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'genai', label: 'GenAI & RAG' },
            { id: 'automation', label: 'CV & Automation' },
            { id: 'ml', label: 'Machine Learning' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === item.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Main Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredFeatured.map((project) => (
            <ProjectCard key={project.id} project={project} featured={true} />
          ))}
        </div>

        {/* Machine Learning & Side Projects Section */}
        <div className="pt-10 border-t border-slate-900">
          <h3 className="text-xl font-bold text-white mb-6 text-left flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
            Machine Learning & Predictive Modeling Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
