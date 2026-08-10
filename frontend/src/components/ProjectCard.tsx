import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Cpu, Layers, GitBranch } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featured = false }) => {
  return (
    <div
      className={`rounded-2xl glass-card border border-slate-800/80 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between overflow-hidden group ${
        featured ? 'p-6 md:p-8 bg-slate-900/60' : 'p-6 bg-slate-950/40'
      }`}
    >
      <div>
        {/* Category Badge & Links */}
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 text-xs font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 rounded-full">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="View GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
              title="View Project Architecture & Details"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        {/* Short Description */}
        <p className="text-sm text-slate-300 mb-4 line-clamp-3 leading-relaxed font-sans">
          {project.description}
        </p>

        {/* Problem / Solution Summary for Featured Projects */}
        {featured && (
          <div className="space-y-2 mb-5 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/90 text-xs font-sans">
            <div className="flex items-start gap-2 text-slate-300">
              <span className="font-bold text-red-400 shrink-0">Problem:</span>
              <span className="text-slate-400 line-clamp-2">{project.problem}</span>
            </div>
            <div className="flex items-start gap-2 text-slate-300">
              <span className="font-bold text-emerald-400 shrink-0">Solution:</span>
              <span className="text-slate-300 line-clamp-2">{project.solution}</span>
            </div>
          </div>
        )}

        {/* Architecture flow snippet if present */}
        {project.architecture && (
          <div className="mb-4 p-2.5 rounded-lg bg-slate-950/90 border border-indigo-900/40 text-[11px] font-mono text-indigo-300 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <GitBranch className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
            <span className="whitespace-nowrap">{project.architecture}</span>
          </div>
        )}
      </div>

      {/* Tech Stack Pills & CTA */}
      <div className="pt-4 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-mono rounded bg-slate-900 text-slate-300 border border-slate-800"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-1 text-[11px] font-mono rounded bg-slate-900 text-slate-400">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 hover:underline"
        >
          <span>Architecture & Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
