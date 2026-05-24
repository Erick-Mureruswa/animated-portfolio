'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';

type FilterType = 'All' | 'Frontend' | 'Full Stack' | 'Desktop';

const filters: FilterType[] = ['All', 'Frontend', 'Full Stack', 'Desktop'];

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Frontend: { bg: 'rgba(0,212,255,0.1)', text: '#00d4ff', border: 'rgba(0,212,255,0.3)' },
  'Full Stack': { bg: 'rgba(121,40,202,0.1)', text: '#7928ca', border: 'rgba(121,40,202,0.3)' },
  Desktop: { bg: 'rgba(255,0,128,0.1)', text: '#ff0080', border: 'rgba(255,0,128,0.3)' },
  Mobile: { bg: 'rgba(255,165,0,0.1)', text: '#ffa500', border: 'rgba(255,165,0,0.3)' },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const catColor = categoryColors[project.category] || categoryColors['Frontend'];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={clsx(
        'glass glass-hover rounded-2xl p-6 flex flex-col h-full relative group',
        'transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10'
      )}
    >
      {/* Top row: category badge + featured star */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{
            background: catColor.bg,
            color: catColor.text,
            border: `1px solid ${catColor.border}`,
          }}
        >
          {project.category}
        </span>
        {project.featured && (
          <span className="text-yellow-400 text-sm" title="Featured project">
            ★
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">
            {t}
          </span>
        ))}
      </div>

      {/* Footer: links */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-slate-400 hover:text-primary text-sm font-medium transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          View Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-accent text-sm font-medium transition-colors duration-200 ml-auto"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const filtered =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Portfolio</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
            </div>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
          <p className="text-slate-400 max-w-xl mx-auto">
            A collection of projects spanning web, full-stack, desktop, and animated experiences.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={clsx(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeFilter === f
                  ? 'btn-primary'
                  : 'glass glass-hover text-slate-300 hover:text-white'
              )}
            >
              {activeFilter === f ? <span>{f}</span> : f}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer note */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-slate-500 text-sm">
            More projects on{' '}
            <a
              href="https://github.com/Erick-Mureruswa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
