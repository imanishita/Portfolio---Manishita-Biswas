import { Suspense, lazy, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MBLogo from './MBLogo';
import MagneticButton from './MagneticButton';

const ShaderGradientCanvas = lazy(() =>
  import('@shadergradient/react').then((mod) => ({ default: mod.ShaderGradientCanvas }))
);
const ShaderGradient = lazy(() =>
  import('@shadergradient/react').then((mod) => ({ default: mod.ShaderGradient }))
);

const techPills = ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker', 'AWS', 'ML'];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Subtle parallax on mouse
  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ShaderGradient Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-deepSpace via-base to-amaranth/20" />}>
          <ShaderGradientCanvas
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
            fov={45}
          >
            <ShaderGradient
              control="props" type="waterPlane" animate="on"
              uTime={0.4} uSpeed={0.3} uStrength={2.5} uDensity={1.5}
              uFrequency={5.5} uAmplitude={4}
              positionX={-0.5} positionY={0} positionZ={0}
              rotationX={0} rotationY={10} rotationZ={50}
              color1="#002642" color2="#840032" color3="#E59500"
              reflection={0.1} wireframe={false} shader="defaults"
              cAzimuthAngle={180} cPolarAngle={115} cDistance={3.6}
              cameraZoom={1} lightType="3d" brightness={1.2}
              envPreset="city" grain="off"
            />
          </ShaderGradientCanvas>
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-b from-base/40 via-transparent to-base z-[1]" />
      </div>

      {/* Content with mouse parallax */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center pt-24"
        style={{ transform: `translate(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.3}px)` }}
      >
        <motion.div variants={itemVariants} className="mb-8">
          <MBLogo size={56} />
        </motion.div>

        <motion.div variants={itemVariants} className="mb-8">
          <span className="glass-panel px-5 py-2 rounded-full text-xs font-mono tracking-widest text-golden/90 uppercase inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-8xl font-heading font-bold text-txtHead mb-4 leading-[1.1] tracking-tight"
        >
          Hi, I'm <span className="golden-gradient-text">Manishita.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-heading font-medium text-txtHead/80 mb-6 flex items-center gap-3 flex-wrap justify-center"
        >
          <span>Backend Engineer</span>
          <span className="text-golden/40">•</span>
          <span>Systems Builder</span>
          <span className="text-golden/40">•</span>
          <span className="amaranth-gradient-text">ML Explorer</span>
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-txtSub max-w-xl font-light leading-relaxed mb-10"
        >
          Building scalable systems, intelligent applications, and immersive digital experiences.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <MagneticButton href="https://drive.google.com/file/d/1SCZgkKF43Kg4xbnwrFDwJxvjZj6uuviq/view?usp=drivesdk" target="_blank" variant="primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            Resume
          </MagneticButton>
          <MagneticButton href="https://github.com/imanishita" target="_blank" variant="secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            GitHub
          </MagneticButton>
          <MagneticButton href="https://linkedin.com/in/imanishita" target="_blank" variant="secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            LinkedIn
          </MagneticButton>
        </motion.div>

        {/* Floating Tech Pills with parallax offset */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 max-w-lg"
          style={{ transform: `translate(${mouseOffset.x * -0.5}px, ${mouseOffset.y * -0.3}px)` }}
        >
          {techPills.map((tech, i) => (
            <motion.span key={tech} className="tech-pill"
              animate={{ y: [0, -6 - (i % 3) * 2, 0] }}
              transition={{ duration: 3 + (i % 2), repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-txtMuted">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-[1px] h-8 bg-gradient-to-b from-golden/40 to-transparent" />
      </motion.div>
    </section>
  );
}
