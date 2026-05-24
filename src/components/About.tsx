'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '7+', label: 'Projects Built' },
  { value: '3+', label: 'Languages' },
  { value: '2+', label: 'Years Coding' },
  { value: '1', label: 'Goal: Impact' },
];

const codeProfile = {
  name: '"Erick Mureruswa"',
  role: '"Software Developer"',
  location: '"Zimbabwe"',
  available: 'true',
  passion: '"Building impactful software"',
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Label */}
        <motion.div
          className="flex justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Me</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Code Block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="glass rounded-2xl overflow-hidden border border-white/8">
              {/* Terminal bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-slate-500 text-xs font-mono">profile.json</span>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-sm leading-7">
                <span className="text-slate-400">{'{'}</span>
                <br />
                {Object.entries(codeProfile).map(([key, value], i) => (
                  <div key={key} className="pl-6">
                    <span className="text-primary">&quot;{key}&quot;</span>
                    <span className="text-slate-400">: </span>
                    {key === 'available' ? (
                      <span className="text-secondary">{value}</span>
                    ) : (
                      <span className="text-accent">{value}</span>
                    )}
                    {i < Object.keys(codeProfile).length - 1 && (
                      <span className="text-slate-400">,</span>
                    )}
                  </div>
                ))}
                <br />
                <span className="text-slate-400">{'}'}</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass glass-hover rounded-xl p-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                >
                  <div className="font-display text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">
              About <span className="gradient-text">Me</span>
            </h2>
            {/* Gradient underline */}
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary mb-8" />

            <div className="space-y-5 text-slate-400 leading-relaxed">
              <p>
                I&apos;m a passionate Software Engineering student at Bindura University of Science Education, specializing in full-stack web
                development, with a deep love for crafting engaging digital experiences. From
                building fluid GSAP-animated frontends to architecting robust Laravel and MERN
                backends, I bring a holistic perspective to software development.
              </p>
              <p>
                My work spans web, desktop, and mobile platforms — and I&apos;m always exploring
                new technologies to push creative and technical boundaries. I&apos;m actively
                seeking an{' '}
                <span className="text-primary font-medium">internship or attachment opportunity</span>{' '}
                where I can contribute meaningfully to a real-world product while growing as an
                engineer.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m studying animation principles, exploring open
                source projects, and dreaming up solutions to real problems in my community.
              </p>
            </div>

            {/* Education Card */}
            <motion.div
              className="glass glass-hover rounded-xl p-5 mt-8 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div>
                <div className="font-display font-semibold text-white">BSc Software Engineering</div>
                <div className="text-slate-400 text-sm mt-0.5">Bindura University of Science Education · 2024 – Present</div>
              </div>
              <div className="ml-auto">
                <span className="tech-tag">Current</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
