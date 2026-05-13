import { motion } from 'framer-motion';

export default function MBLogo({ size = 40, className = '' }) {
  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_10px_rgba(229,149,0,0.3)]"
      >
        {/* Background circle with gradient */}
        <defs>
          <linearGradient id="mb-gradient" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E59500" />
            <stop offset="50%" stopColor="#840032" />
            <stop offset="100%" stopColor="#002642" />
          </linearGradient>
          <linearGradient id="mb-text-gradient" x1="0" y1="15" x2="60" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="100%" stopColor="#E59500" />
          </linearGradient>
        </defs>

        {/* Outer ring */}
        <circle cx="30" cy="30" r="28" stroke="url(#mb-gradient)" strokeWidth="1.5" fill="none" opacity="0.6" />

        {/* Inner fill */}
        <circle cx="30" cy="30" r="26" fill="rgba(3, 7, 18, 0.8)" />

        {/* MB Letters */}
        <text
          x="30"
          y="35"
          textAnchor="middle"
          fill="url(#mb-text-gradient)"
          fontFamily="Outfit, sans-serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="1"
        >
          MB
        </text>
      </svg>

      {/* Ambient glow */}
      <div className="absolute inset-0 rounded-full bg-golden/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
