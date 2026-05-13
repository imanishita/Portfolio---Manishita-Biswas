import { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Code2, Layout, Server, Database, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';

const categories = [
  { name: 'Languages', icon: Code2, skills: ['Java', 'Python', 'JavaScript'] },
  { name: 'Frontend', icon: Layout, skills: ['React', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3'] },
  { name: 'Backend', icon: Server, skills: ['Spring Boot', 'REST APIs', 'Microservices', 'Node.js', 'JPA/Hibernate'] },
  { name: 'Databases', icon: Database, skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Hazelcast'] },
  { name: 'Tools & DevOps', icon: Rocket, skills: ['Docker', 'AWS', 'Git', 'RabbitMQ', 'Eureka', 'Kafka', 'Linux'] },
];

const containerV = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const cardV = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

function SkillCard({ cat }) {
  const [focused, setFocused] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const Icon = cat.icon;

  return (
    <motion.div
      variants={cardV}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setFocused(true)}
      onMouseLeave={() => setFocused(false)}
      className="group perspective-1000 relative"
    >
      <div className="glass-panel p-8 relative overflow-hidden transition-all duration-500 hover:border-golden/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3),0_0_40px_rgba(229,149,0,0.06)] h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Cursor-following light effect */}
        <motion.div
          className="absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 pointer-events-none z-0"
          style={{
            background: useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(229,149,0,0.12), transparent 80%)`,
            opacity: focused ? 1 : 0
          }}
        />

        {/* Hover gradient sweep */}
        <div className="absolute inset-0 bg-gradient-to-br from-golden/5 via-transparent to-amaranth/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Animated border trace (shimmer) */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <motion.div
            className="absolute -inset-full"
            style={{ background: 'conic-gradient(from 0deg, transparent 0%, rgba(229,149,0,0.2) 8%, transparent 16%)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-golden/40 group-hover:shadow-[0_0_20px_rgba(229,149,0,0.15)] transition-all duration-400 bg-white/[0.02]">
              <Icon size={20} strokeWidth={1.5} className="text-txtSub group-hover:text-golden transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-txtHead">{cat.name}</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <motion.span
                key={skill}
                className="tech-pill text-[11px] relative overflow-hidden"
                whileHover={{
                  borderColor: 'rgba(229, 149, 0, 0.6)',
                  color: '#E59500',
                  boxShadow: '0 0 20px rgba(229, 149, 0, 0.15)',
                  y: -3,
                  scale: 1.05,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading label="Arsenal" title="Skills &" highlight="Technologies" />

        <motion.div variants={containerV} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <SkillCard key={cat.name} cat={cat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
