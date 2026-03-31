import { useEffect } from 'react';
import Lenis from 'lenis';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Focus from './components/Focus';
import TerminalUI from './components/Terminal';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-base min-h-screen text-txtSub relative">
      <Cursor />
      <Hero />
      <Journey />
      <Skills />
      <Projects />
      <Focus />
      <TerminalUI />
      <Contact />
    </div>
  );
}

export default App;
