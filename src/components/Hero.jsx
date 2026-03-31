import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-32 md:py-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(128,0,32,0.1)_0,transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-block"
        >
          <span className="glass-panel px-6 py-2 rounded-full text-sm tracking-widest text-primary uppercase shadow-[0_0_15px_rgba(128,0,32,0.2)] border-primary/20">
            Full Stack Developer
          </span>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-8xl font-heading font-semibold text-txtHead mb-8 leading-tight tracking-tight max-w-5xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} 
        >
          Crafting Digital 
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-glow to-primary mt-2 block animate-pulse">Masterpieces.</span>
        </motion.h1>
        
        <motion.p
          className="text-lg md:text-2xl text-txtSub max-w-2xl font-light leading-relaxed mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Hi, I'm Manishita Biswas. I don't just write code; I weave stories through elegant and efficient web experiences.
        </motion.p>
        
        <motion.button
          onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
          className="magnetic group relative glass-panel px-10 py-5 rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(176,58,72,0.4)] border-white/5 hover:border-primary/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 font-medium text-txtHead tracking-wide text-lg flex items-center gap-3">
            Explore My World
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="transform transition-transform group-hover:translate-x-1">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-glow/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
        </motion.button>
      </div>

      {/* Floating Elements for 3D feel without Threejs load */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
      />
    </section>
  );
}
