'use client';

import { motion } from 'framer-motion';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: { name: string; color: string }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    color: '#00d4ff',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    skills: [
      { name: 'React', color: '#00d4ff' },
      { name: 'Next.js', color: '#00d4ff' },
      { name: 'TypeScript', color: '#00d4ff' },
      { name: 'JavaScript', color: '#ffd700' },
      { name: 'HTML5 / CSS3', color: '#ff6b35' },
      { name: 'GSAP', color: '#88ce02' },
      { name: 'Tailwind CSS', color: '#38bdf8' },
    ],
  },
  {
    title: 'Backend',
    color: '#7928ca',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    skills: [
      { name: 'Node.js', color: '#68a063' },
      { name: 'Express.js', color: '#7928ca' },
      { name: 'Laravel', color: '#ff2d20' },
      { name: 'PHP', color: '#7928ca' },
      { name: 'Python', color: '#ffd43b' },
      { name: 'REST APIs', color: '#7928ca' },
    ],
  },
  {
    title: 'Database & Tools',
    color: '#ff0080',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    skills: [
      { name: 'MongoDB', color: '#4fa94d' },
      { name: 'MySQL', color: '#00758f' },
      { name: 'Git', color: '#f05032' },
      { name: 'GitHub', color: '#ffffff' },
      { name: 'PyQt5', color: '#ffd700' },
      { name: 'Figma basics', color: '#ff0080' },
    ],
  },
  {
    title: 'Languages',
    color: '#ffd700',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    skills: [
      { name: 'JavaScript', color: '#ffd700' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'Python', color: '#ffd43b' },
      { name: 'Java', color: '#f89820' },
      { name: 'PHP', color: '#8993be' },
    ],
  },
];

const learningSkills = ['React Native', 'Docker'];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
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
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Expertise</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
            </div>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
          <p className="text-slate-400 max-w-lg mx-auto">
            Technologies and tools I use to build full-stack applications and interactive experiences.
          </p>
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="glass glass-hover rounded-2xl p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${category.color}18`,
                    color: category.color,
                    border: `1px solid ${category.color}30`,
                  }}
                >
                  {category.icon}
                </div>
                <h3
                  className="font-display font-bold text-lg"
                  style={{ color: category.color }}
                >
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill.name}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{
                      background: `${skill.color}12`,
                      border: `1px solid ${skill.color}28`,
                      color: '#e2e8f0',
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.05, duration: 0.3 }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: skill.color }}
                    />
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Learning */}
        <motion.div
          className="glass rounded-2xl p-6 border border-yellow-500/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-lg">🌱</span>
              <span className="font-display font-semibold text-yellow-400">Currently Learning</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {learningSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5"
                  style={{
                    background: 'rgba(255,215,0,0.08)',
                    border: '1px solid rgba(255,215,0,0.2)',
                    color: '#ffd700',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
