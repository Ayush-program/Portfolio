import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS_DATA } from '../../../data/portfolioData';
import { Navbar } from '../../../components/Navbar';
import { Footer } from '../../../components/Footer';
import { ChatWidget } from '../../../components/ChatWidget';
import { GithubIcon } from '../../../components/SocialIcons';
import { ArrowLeft, ExternalLink, GitBranch, Cpu, CheckCircle2, AlertTriangle, Sparkles, Layers } from 'lucide-react';

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative">
      <Navbar />

      <main className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-cyan-400 hover:border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Header Title & Badges */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 text-xs font-semibold text-cyan-400 bg-cyan-950/80 border border-cyan-800/80 rounded-full">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 text-xs font-semibold text-purple-300 bg-purple-950/80 border border-purple-800/80 rounded-full flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                Featured Flagship Project
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            {project.description}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-white font-semibold text-sm transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source Code on GitHub</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm shadow-md hover:scale-[1.02] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Repository / Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* System Architecture Flow Banner */}
        {project.architecture && (
          <div className="mb-12 p-6 rounded-2xl glass-card border border-indigo-900/60 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 font-bold uppercase tracking-wider">
              <GitBranch className="w-4 h-4" />
              <span>System Architecture Flow</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 text-xs sm:text-sm font-mono text-cyan-300 leading-relaxed overflow-x-auto">
              {project.architecture}
            </div>
          </div>
        )}

        {/* Main 2-Column Grid Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Problem, Solution, Features */}
          <div className="lg:col-span-8 space-y-10">
            {/* Problem Statement */}
            <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                The Business Problem
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>

            {/* Solution Architecture */}
            <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                The Technical Solution
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                  Key Features & Technical Modules
                </h3>
                <ul className="space-y-3">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Engineering Challenges & Results */}
            {(project.challenges || project.results) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.challenges && (
                  <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Engineering Challenges
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {project.challenges.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.results && (
                  <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Verified Results
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {project.results.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar: Tech Stack & Overview Metadata */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl glass-card border border-slate-800 space-y-6">
              <h3 className="text-base font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Technologies Used
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-400 font-sans">
                <div>
                  <span className="font-bold text-white block mb-0.5">Author</span>
                  <span>Ayush (Applied AI & LLM Engineer)</span>
                </div>
                <div>
                  <span className="font-bold text-white block mb-0.5">Status</span>
                  <span className="text-emerald-400 font-semibold">Production Ready Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
