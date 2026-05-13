import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  onClick,
  href,
  target,
  variant = 'primary',
  className = '',
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;
    setPosition({ x, y });
  };

  const handleLeave = () => setPosition({ x: 0, y: 0 });

  const variants = {
    primary: 'bg-gradient-to-r from-golden to-amber-500 text-base font-semibold hover:shadow-[0_0_30px_rgba(229,149,0,0.4)]',
    secondary: 'bg-white/5 border border-white/10 text-txtHead hover:border-golden/40 hover:bg-white/10',
    ghost: 'text-golden hover:bg-golden/10 border border-transparent hover:border-golden/20',
  };

  const Tag = href ? 'a' : 'button';

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
      className="inline-block"
    >
      <Tag
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={`
          magnetic inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full
          text-sm tracking-wide font-mono uppercase
          transition-all duration-300 relative overflow-hidden
          ${variants[variant]}
          ${className}
        `}
        {...props}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
