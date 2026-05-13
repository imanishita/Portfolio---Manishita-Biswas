import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from './SectionHeading';

const focuses = [
  { name: 'Microservices Architecture', progress: 85, color: 'from-golden to-amber-400' },
  { name: 'Data Structures & Algorithms', progress: 70, color: 'from-amaranth to-pink-500' },
  { name: 'Machine Learning Basics', progress: 50, color: 'from-deepSpace to-blue-400' },
  { name: 'Advanced React Patterns', progress: 85, color: 'from-golden to-amber-400' },
];

function AnimatedCounter({ target, duration = 1.5, inView }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const stepTime = (duration * 1000) / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span>{count}%</span>;
}

export default function Focus() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="focus" className="py-32 relative" ref={containerRef}>
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeading label="In Progress" title="Currently" highlight="Building" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel-strong p-8 md:p-12 space-y-10 relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-golden/5 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amaranth/5 blur-[80px] pointer-events-none" />

          {focuses.map((focus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative z-10 group"
            >
              <div className="flex justify-between items-end mb-3">
                <span className="text-base md:text-lg font-medium text-txtHead tracking-wide group-hover:text-golden transition-colors duration-300">{focus.name}</span>
                <span className="text-sm font-mono text-golden tabular-nums">
                  <AnimatedCounter target={focus.progress} inView={isInView} />
                </span>
              </div>

              {/* Progress bar container */}
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden relative border border-white/5">
                {/* Animated fill */}
                <motion.div
                  className={`h-full bg-gradient-to-r ${focus.color} rounded-full relative`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${focus.progress}%` }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 1.5, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Moving light streak */}
                  <div className="absolute inset-0 overflow-hidden rounded-full">
                    <div
                      className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-streak"
                      style={{ animationDelay: `${index * 0.3}s` }}
                    />
                  </div>

                  {/* Glow at the tip */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/60 blur-sm" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
