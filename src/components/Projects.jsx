import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const ParticleField = lazy(() => import('./ParticleField'));

const featuredProjects = [
  {
    id: 1,
    title: 'FitNovaAI',
    subtitle: 'AI-Powered Fitness Platform',
    description: 'A full-stack microservices fitness application providing AI-driven personalized coaching, diet tracking, and workout management through an intelligent, unified ecosystem.',
    tech: ['Spring Boot', 'Eureka', 'Gateway', 'Firebase', 'RabbitMQ', 'MySQL', 'MongoDB', 'Gemini API', 'React', 'Tailwind'],
    github: 'https://github.com/imanishita/FitNovaAI',
    live: 'https://github.com/imanishita/FitNovaAI',
    gradient: 'from-golden/20 via-transparent to-amaranth/10',
  },
  {
    id: 2,
    title: 'Raindrop Analysis',
    subtitle: 'Tropical Rainfall Microphysics',
    description: 'Analyzed complex rainfall microphysics datasets using RD-80 disdrometer data, delivering key scientific insights into the size distribution of tropical region raindrops and developing Z-R relationships.',
    tech: ['Python', 'NumPy', 'Pandas', 'Data Analysis', 'Disdrometer', 'Matplotlib'],
    github: 'https://github.com/imanishita/Raindrop-Size-Distribution-Analysis-at-a-Tropical-Region',
    live: 'https://github.com/imanishita/Raindrop-Size-Distribution-Analysis-at-a-Tropical-Region',
    gradient: 'from-deepSpace/30 via-transparent to-golden/10',
  },
];

const otherProjects = [
  {
    id: 3,
    title: 'Zoorvyn',
    description: 'A modern financial dashboard application with real-time transaction management and analytics.',
    tech: ['React', 'Tailwind', 'Vite', 'REST APIs'],
    github: 'https://github.com/imanishita',
    live: '#',
  },
  {
    id: 4,
    title: 'Breast Cancer Classification',
    description: 'ML project using Logistic Regression to classify tumors with high accuracy, aiding healthcare professionals in early diagnosis.',
    tech: ['Python', 'Scikit-learn', 'ML'],
    github: 'https://github.com/imanishita/Breast-Cancer-Prediction',
    live: 'https://github.com/imanishita/Breast-Cancer-Prediction',
  },
  {
    id: 5,
    title: 'Banking System',
    description: 'A command-line Java application managing banking operations with secure account creation, login, and terminal transactions.',
    tech: ['Java', 'OOP', 'CLI'],
    github: 'https://github.com/imanishita/Banking-System-Using-Java',
    live: 'https://github.com/imanishita/Banking-System-Using-Java',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <SectionHeading label="Portfolio" title="Featured" highlight="Projects" />

        {/* Featured Projects */}
        <div className="space-y-16 mb-32 relative">
          {/* Particle field behind featured projects */}
          <div className="absolute inset-0 -z-10">
            <Suspense fallback={null}>
              <ParticleField />
            </Suspense>
          </div>

          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="group"
            >
              <div className={`glass-panel-strong p-8 md:p-14 relative overflow-hidden hover:border-golden/30 transition-all duration-700`}>
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                {/* Watermark number */}
                <span className="absolute -right-4 -top-10 text-[180px] md:text-[250px] font-heading font-black opacity-[0.03] text-white select-none pointer-events-none z-0">
                  0{project.id}
                </span>

                <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-16">
                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="mb-8">
                      <span className="text-golden font-mono text-xs tracking-[0.2em] uppercase mb-2 block">
                        Featured Project
                      </span>
                      <h3 className="text-3xl md:text-5xl font-heading font-bold text-txtHead mb-2">{project.title}</h3>
                      <p className="text-amaranth font-mono text-sm tracking-wider font-medium">{project.subtitle}</p>
                    </div>

                    <p className="text-txtSub/90 leading-relaxed mb-8 text-sm md:text-base font-light">{project.description}</p>

                    <div className="flex gap-4 mt-auto">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="magnetic px-8 py-3.5 bg-gradient-to-r from-golden to-amber-500 text-base text-sm font-mono font-semibold rounded-full hover:shadow-[0_0_30px_rgba(229,149,0,0.4)] transition-all tracking-wide uppercase"
                        data-cursor="pointer"
                      >
                        View Project
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="magnetic px-8 py-3.5 border border-white/15 text-txtHead text-sm font-mono rounded-full hover:bg-white/5 hover:border-golden/40 transition-all tracking-wide uppercase"
                        data-cursor="pointer"
                      >
                        Source Code
                      </a>
                    </div>
                  </div>

                  {/* Tech Stack Panel */}
                  <div className="lg:w-[35%] flex flex-col justify-end">
                    <div className="bg-base/60 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden group-hover:border-golden/15 transition-colors">
                      <h4 className="text-white/50 font-mono text-xs uppercase tracking-[0.2em] mb-5">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1.5 bg-golden/5 border border-golden/10 rounded-full text-xs font-mono text-golden/70 group-hover:text-golden group-hover:border-golden/25 transition-all duration-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {/* Corner glow */}
                      <div className="absolute right-0 bottom-0 w-32 h-32 bg-golden/10 blur-[60px] pointer-events-none group-hover:bg-golden/20 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="mb-8">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-heading font-semibold text-txtHead mb-12 text-center"
          >
            Other <span className="text-golden">Projects</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group perspective-1000"
            >
              <div className="glass-panel p-8 h-full flex flex-col hover:border-golden/25 transition-all duration-500 relative overflow-hidden group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-golden/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-golden/10 flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E59500" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <div className="flex gap-3">
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-txtMuted hover:text-golden transition-colors" data-cursor="pointer">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                      <a href={project.live} target="_blank" rel="noreferrer" className="text-txtMuted hover:text-golden transition-colors" data-cursor="pointer">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                    </div>
                  </div>

                  <h4 className="text-xl font-heading font-bold text-txtHead mb-3 group-hover:text-golden transition-colors">{project.title}</h4>
                  <p className="text-txtSub/90 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono tracking-wider text-txtMuted">{t}</span>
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
