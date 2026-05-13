import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    period: 'Dec 2025 – Jan 2026',
    title: 'Freelance Backend Developer',
    description: 'Developed scalable Spring Boot backend services with layered architecture and SOLID principles, building 10+ optimized REST APIs with PostgreSQL, JPA, and Hazelcast caching to improve performance and reduce latency.',
    tags: ['Spring Boot', 'PostgreSQL', 'REST APIs', 'Hazelcast'],
  },
  {
    period: 'Jul 2025',
    title: 'Summer Trainee, Eastern Railway',
    description: 'Configured interlocking route logic using Invensys Rail software while analyzing communication protocols to enhance system safety, reliability, and validation workflows.',
    tags: ['Railway Systems', 'Invensys Rail', 'Protocol Analysis'],
  },
  {
    period: '2023',
    title: 'Physics → Engineering',
    description: 'Started my journey realizing my passion goes beyond the physical world into the digital.',
    tags: ['New Beginnings', 'Passion', 'Engineering'],
  },
];

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end center'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={containerRef} id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading label="My Path" title="Experience" highlight="& Journey" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              className="w-full rounded-full"
              style={{
                height: lineHeight,
                background: 'linear-gradient(to bottom, #E59500, #840032, #E59500)',
                boxShadow: '0 0 20px rgba(229, 149, 0, 0.6), 0 0 40px rgba(229, 149, 0, 0.2)',
              }}
            />
          </div>

          {/* Pulsing ambient light on the line */}
          <motion.div
            className="absolute left-6 md:left-1/2 -translate-x-1/2 w-6 rounded-full pointer-events-none z-0"
            style={{ height: lineHeight, top: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-full h-full bg-golden/20 blur-xl rounded-full" />
          </motion.div>

          <div className="space-y-20 md:space-y-28">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="group relative md:grid md:grid-cols-[1fr_40px_1fr] md:items-center">
                  {/* Left card (even, desktop) */}
                  <div className="hidden md:flex md:col-start-1 md:justify-end md:pr-8">
                    {isEven && (
                      <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="w-full">
                        <TimelineCard item={item} />
                      </motion.div>
                    )}
                  </div>

                  {/* Glowing timeline node */}
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 md:static md:col-start-2 md:translate-y-0 md:flex md:justify-center md:items-center md:h-full">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className="-translate-x-1/2 md:translate-x-0 relative"
                    >
                      {/* Outer pulse ring */}
                      <motion.div
                        className="absolute inset-0 w-4 h-4 rounded-full border border-golden/30"
                        animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
                      />
                      {/* Core dot */}
                      <div className="w-4 h-4 rounded-full bg-base border-2 border-golden/60 shadow-[0_0_12px_rgba(229,149,0,0.5)] group-hover:bg-golden group-hover:border-golden group-hover:shadow-[0_0_20px_rgba(229,149,0,0.8)] transition-all duration-300" />
                    </motion.div>
                  </div>

                  {/* Right card */}
                  <div className="ml-12 md:ml-0 md:col-start-3 md:pl-8">
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="md:hidden">
                      <TimelineCard item={item} />
                    </motion.div>
                    {!isEven && (
                      <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="hidden md:block">
                        <TimelineCard item={item} />
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item }) {
  return (
    <div className="glass-panel p-8 group/card hover:border-golden/30 transition-all duration-500 relative overflow-hidden hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
      <div className="absolute inset-0 bg-gradient-to-br from-golden/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <span className="text-golden font-mono text-sm tracking-widest mb-3 block relative z-10">{item.period}</span>
      <h3 className="text-xl md:text-2xl text-txtHead font-heading font-semibold mb-4 relative z-10">{item.title}</h3>
      <p className="text-txtSub leading-relaxed text-sm relative z-10 mb-4">{item.description}</p>
      <div className="flex flex-wrap gap-2 relative z-10">
        {item.tags.map((tag) => (
          <span key={tag} className="text-[10px] font-mono tracking-wider text-golden/60 bg-golden/5 px-2.5 py-1 rounded-full border border-golden/10">{tag}</span>
        ))}
      </div>
    </div>
  );
}
