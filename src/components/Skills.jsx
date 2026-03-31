import { motion } from 'framer-motion';
import { useState } from 'react';

const skills = [
  { name: 'Languages', angle: 0, radius: 150, info: 'Java, Python, JavaScript' },
  { name: 'Backend', angle: 72, radius: 180, info: 'Spring Boot, REST APIs, Microservices' },
  { name: 'Databases', angle: 144, radius: 160, info: 'MySQL, PostgreSQL, MongoDB' },
  { name: 'Tools', angle: 216, radius: 200, info: 'Docker, AWS, Git, RabbitMQ, Eureka' },
  { name: 'ML/Data', angle: 288, radius: 140, info: 'NumPy, Pandas, scikit-learn' },
];

export default function Skills() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-32 relative overflow-hidden flex flex-col items-center min-h-[80vh] justify-center">
      <h2 className="text-4xl md:text-6xl font-heading text-txtHead mb-24 z-10 text-center tracking-wide">
        My Tech Orbit
      </h2>

      <div className="relative w-full max-w-2xl h-[400px] flex items-center justify-center">
        {/* Center Node */}
        <motion.div 
          className="absolute z-20 w-32 h-32 rounded-full glass-panel flex items-center justify-center flex-col shadow-[0_0_30px_rgba(128,0,32,0.3)] bg-gradient-to-tr from-base to-sec"
          whileHover={{ scale: 1.1, boxShadow: '0 0 50px rgba(176,58,72,0.6)' }}
        >
          <span className="text-txtHead font-heading text-2xl font-bold">YOU</span>
          <span className="text-primary text-xs uppercase tracking-widest mt-1 text-center font-mono">My Code<br/>Core</span>
        </motion.div>

        {/* Orbit Path 1 */}
        <div className="absolute w-[300px] h-[300px] border border-white/5 rounded-full z-0" />
        {/* Orbit Path 2 */}
        <div className="absolute w-[400px] h-[400px] border border-white/5 rounded-full z-0" />

        {/* Orbiting Elements */}
        {skills.map((skill, i) => {
          // Calculate positions purely for initial render, Framer motion handles floating
          const rad = (skill.angle * Math.PI) / 180;
          const x = skill.radius * Math.cos(rad);
          const y = skill.radius * Math.sin(rad);

          return (
            <motion.div
              key={skill.name}
              className="absolute flex flex-col items-center justify-center"
              initial={{ x: 0, y: 0, opacity: 0 }}
              whileInView={{ x, y, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 50 }}
              style={{ left: '50%', top: '50%', originX: 0, originY: 0, zIndex: hovered === i ? 50 : 10 }}
            >
              <motion.div 
                className={`relative group cursor-pointer glass-panel px-6 py-3 rounded-full flex items-center justify-center bg-base/80 backdrop-blur-md transform -translate-x-1/2 -translate-y-1/2 ${hovered === i ? 'ring-2 ring-primary bg-sec' : 'ring-1 ring-white/10'}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                animate={{
                  y: [0, -10, 0],
                  scale: hovered === i ? 1.1 : 1
                }}
                transition={{
                  y: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 0.2 }
                }}
              >
                <span className={`text-sm font-mono tracking-wider transition-colors duration-300 ${hovered === i ? 'text-white' : 'text-txtSub'}`}>
                  {skill.name}
                </span>

                {/* Info Tooltip */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: hovered === i ? 1 : 0, scale: hovered === i ? 1 : 0.8, y: hovered === i ? 20 : 10 }}
                  className="absolute top-full text-center mt-2 w-48 p-3 glass-panel text-xs text-txtSub pointer-events-none z-50 shadow-[0_0_20px_rgba(128,0,32,0.2)] border-primary/20 bg-sec"
                >
                  <span className="block text-primary mb-1 font-semibold border-b border-white/10 pb-1">Context</span>
                  {skill.info}
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
