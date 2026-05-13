import { motion } from 'framer-motion';

export default function SectionHeading({ label, title, highlight, className = '' }) {
  return (
    <div className={`text-center mb-20 ${className}`}>
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-golden font-mono text-xs uppercase tracking-[0.3em] font-medium mb-4 block"
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl md:text-6xl font-heading font-bold text-txtHead tracking-tight"
      >
        {title}{' '}
        {highlight && (
          <span className="golden-gradient-text">{highlight}</span>
        )}
      </motion.h2>
      {/* Decorative underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="h-[2px] w-20 mx-auto mt-6 bg-gradient-to-r from-transparent via-golden/50 to-transparent origin-center"
      />
    </div>
  );
}
