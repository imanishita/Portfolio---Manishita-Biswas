import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      const target = e.target;
      // Check if hovering over clickable elements
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('magnetic') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const mouseOut = () => setIsVisible(false);

    window.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseleave', mouseOut);
    
    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseleave', mouseOut);
    };
  }, []);

  if (!isVisible) return null;

  // Hollow Trailing Ring
  const variantsRing = {
    default: {
      x: mousePosition.x - 24, 
      y: mousePosition.y - 24,
      scale: 1,
      opacity: 0.6,
      backgroundColor: 'rgba(128, 0, 32, 0)', // transparent
      border: '2px solid rgba(176, 58, 72, 0.4)', // faint glow color
      transition: { type: 'spring', mass: 0.15, stiffness: 200, damping: 20 }
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      opacity: 0.2, // subtle hover block
      backgroundColor: 'rgba(128, 0, 32, 1)', // primary
      border: '0px solid rgba(128, 0, 32, 0)',
      transition: { type: 'spring', mass: 0.15, stiffness: 200, damping: 20 }
    }
  };

  // Solid Center Dot (Precise tracking)
  const variantsDot = {
    default: {
      x: mousePosition.x - 4, 
      y: mousePosition.y - 4,
      scale: 1,
      opacity: 1,
      backgroundColor: 'rgba(176, 58, 72, 1)', // glow/accent color
      transition: { type: 'tween', duration: 0, ease: 'linear' } 
    },
    hover: {
      x: mousePosition.x - 4,
      y: mousePosition.y - 4,
      scale: 0, 
      opacity: 0,
      transition: { type: 'tween', duration: 0.15 }
    }
  };

  return (
    <>
      <motion.div
        variants={variantsRing}
        animate={isHovering ? "hover" : "default"}
        className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[9999] hidden md:block"
      />
      <motion.div
        variants={variantsDot}
        animate={isHovering ? "hover" : "default"}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_rgba(176,58,72,0.8)] hidden md:block"
      />
    </>
  );
}
