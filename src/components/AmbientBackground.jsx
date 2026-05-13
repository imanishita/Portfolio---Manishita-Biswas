import { motion } from 'framer-motion';

/**
 * Site-wide ambient motion layer.
 * Slow-drifting gradient blobs + noise grain that keeps every section
 * feeling connected to the hero's atmosphere.
 */
export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Primary drifting blob — golden */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(229,149,0,0.07) 0%, transparent 70%)',
          filter: 'blur(120px)',
        }}
        animate={{
          x: ['-10%', '15%', '-5%', '10%', '-10%'],
          y: ['-5%', '10%', '20%', '5%', '-5%'],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        initial={{ top: '10%', left: '60%' }}
      />

      {/* Secondary drifting blob — amaranth */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(132,0,50,0.06) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
        animate={{
          x: ['5%', '-10%', '8%', '-15%', '5%'],
          y: ['10%', '-5%', '15%', '-10%', '10%'],
        }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
        initial={{ top: '50%', left: '10%' }}
      />

      {/* Tertiary blob — deep space blue */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,38,66,0.08) 0%, transparent 70%)',
          filter: 'blur(130px)',
        }}
        animate={{
          x: ['-8%', '12%', '-12%', '5%', '-8%'],
          y: ['15%', '-8%', '5%', '20%', '15%'],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
        initial={{ bottom: '10%', right: '20%' }}
      />

      {/* Subtle breathing gradient overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(229,149,0,0.03) 0%, transparent 50%)',
        }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Noise texture — persistent film grain */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />
    </div>
  );
}
