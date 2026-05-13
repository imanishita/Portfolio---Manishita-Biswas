import { useRef, useEffect, useCallback, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const sectionColors = {
  hero:       { ring: 'rgba(229, 149, 0, 0.4)', dot: '#E59500', shadow: 'rgba(229, 149, 0, 0.8)' },
  experience: { ring: 'rgba(132, 0, 50, 0.4)',  dot: '#840032', shadow: 'rgba(132, 0, 50, 0.8)' },
  skills:     { ring: 'rgba(229, 149, 0, 0.4)', dot: '#E59500', shadow: 'rgba(229, 149, 0, 0.8)' },
  projects:   { ring: 'rgba(0, 38, 66, 0.5)',   dot: '#4DA8DA', shadow: 'rgba(77, 168, 218, 0.8)' },
  focus:      { ring: 'rgba(229, 149, 0, 0.4)', dot: '#E59500', shadow: 'rgba(229, 149, 0, 0.8)' },
  terminal:   { ring: 'rgba(52, 211, 153, 0.4)', dot: '#34D399', shadow: 'rgba(52, 211, 153, 0.8)' },
  contact:    { ring: 'rgba(229, 149, 0, 0.4)', dot: '#E59500', shadow: 'rgba(229, 149, 0, 0.8)' },
};
const defaultColors = sectionColors.hero;

export default function Cursor() {
  const dotRef = useRef(null);
  const requestRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const isVisible = useRef(false);
  const [colors, setColors] = useState(defaultColors);

  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const ringScale = useMotionValue(1);
  const ringOpacity = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(ringX, springConfig);
  const smoothY = useSpring(ringY, springConfig);
  const smoothScale = useSpring(ringScale, { damping: 20, stiffness: 400 });
  const smoothOpacity = useSpring(ringOpacity, { damping: 20, stiffness: 300 });

  const updateDot = useCallback(() => {
    if (dotRef.current && isVisible.current) {
      dotRef.current.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px)`;
    }
    requestRef.current = requestAnimationFrame(updateDot);
  }, []);

  useEffect(() => {
    if ('ontouchstart' in window) return;

    const handleMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      ringX.set(e.clientX - 20);
      ringY.set(e.clientY - 20);

      if (!isVisible.current) {
        isVisible.current = true;
        ringOpacity.set(1);
      }

      // Detect section for color
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el) {
        const section = el.closest('section[id]');
        if (section && sectionColors[section.id]) {
          setColors(sectionColors[section.id]);
        } else {
          setColors(defaultColors);
        }
      }

      const target = e.target;
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('magnetic') ||
        target.dataset.cursor === 'pointer';

      ringScale.set(isClickable ? 2 : 1);
    };

    const handleLeave = () => { isVisible.current = false; ringOpacity.set(0); };
    const handleEnter = () => { isVisible.current = true; ringOpacity.set(1); };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    requestRef.current = requestAnimationFrame(updateDot);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [ringX, ringY, ringScale, ringOpacity, updateDot]);

  return (
    <>
      {/* Trailing ring — section-aware color */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-screen"
        style={{
          x: smoothX,
          y: smoothY,
          scale: smoothScale,
          opacity: smoothOpacity,
          border: `1.5px solid ${colors.ring}`,
          boxShadow: `0 0 15px ${colors.ring}, inset 0 0 15px ${colors.ring.replace('0.4', '0.05')}`,
          transition: 'border-color 0.5s, box-shadow 0.5s',
        }}
      />
      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          background: colors.dot,
          boxShadow: `0 0 10px ${colors.shadow}, 0 0 20px ${colors.shadow.replace('0.8', '0.4')}`,
          transition: 'background 0.5s, box-shadow 0.5s',
        }}
      />
    </>
  );
}
