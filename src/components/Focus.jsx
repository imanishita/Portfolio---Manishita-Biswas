import { motion } from 'framer-motion';

const focuses = [
  { name: 'Microservices Architecture', progress: 85 },
  { name: 'Data Structures & Algorithms', progress: 70 },
  { name: 'Machine Learning Basics', progress: 50 },
  { name: 'Advanced React Patterns', progress: 85 },
];

export default function Focus() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-full glass-panel flex items-center justify-center mb-4 text-2xl shadow-[0_0_20px_rgba(128,0,32,0.4)]"
          >
            🚀
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading text-txtHead tracking-wide text-center"
          >
            Currently Building
          </motion.h2>
        </div>

        <div className="glass-panel p-8 md:p-12 space-y-10 border-t-2 border-t-primary/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none group-hover:bg-primary/10 transition-colors duration-700" />

          {focuses.map((focus, index) => (
            <div key={index} className="relative z-10">
              <div className="flex justify-between items-end mb-3">
                <span className="text-lg font-medium text-txtHead tracking-wide">{focus.name}</span>
                <span className="text-sm font-mono text-primary">{focus.progress}%</span>
              </div>
              <div className="h-2 w-full bg-sec rounded-full overflow-hidden border border-white/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-glow rounded-full shadow-[0_0_10px_rgba(176,58,72,0.8)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${focus.progress}%` }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
