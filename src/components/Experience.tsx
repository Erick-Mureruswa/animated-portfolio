'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'ICT Intern',
    company: 'Mimosa Mining Company',
    period: 'Feb 2026 – Present',
    current: true,
    bullets: [
      'Supported daily ICT operations across networking and systems environments in an industrial mining context',
      'Assisted in fibre optic splicing and structured network installations using star topology and RJ45 termination',
      'Participated in CCTV installation and configuration across multiple operational environments',
      'Configured and aligned Starlink satellite internet systems for remote site connectivity',
      'Assisted in configuring data monitoring systems (Lynx DLS serial converter) for industrial devices',
      'Introduced to Microsoft Power Apps for building low-code internal business applications',
      'Gained exposure to infrastructure automation concepts using Terraform',
    ],
    tags: ['Networking', 'Fibre Optics', 'CCTV', 'Starlink', 'Power Apps', 'Terraform', 'Linux'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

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
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Experience</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
            </div>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent md:-translate-x-px hidden md:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="relative md:grid md:grid-cols-2 md:gap-12 mb-12"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Left: meta info */}
              <div className="md:text-right md:pr-12 mb-6 md:mb-0 flex md:flex-col md:items-end gap-4 md:gap-2">
                <div>
                  <div className="font-display text-xl font-bold text-white">{exp.role}</div>
                  <div className="text-primary font-semibold text-sm mt-1">{exp.company}</div>
                  <div className="text-slate-500 text-sm mt-1 flex items-center md:justify-end gap-2">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {exp.period}
                  </div>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Current
                    </span>
                  )}
                </div>
              </div>

              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-1/2 top-2 -translate-x-1/2 items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-dark shadow-lg shadow-primary/30" />
              </div>

              {/* Right: content */}
              <div className="md:pl-12">
                <div className="glass glass-hover rounded-2xl p-6 hover:shadow-xl hover:shadow-primary/10 transition-shadow duration-300">
                  <ul className="space-y-3 mb-5">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
