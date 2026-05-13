import { useEffect } from 'react';
import Lenis from 'lenis';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import AmbientBackground from './components/AmbientBackground';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Focus from './components/Focus';
import TerminalUI from './components/Terminal';
import Contact from './components/Contact';
import Footer from './components/Footer';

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
      {/* Site-wide ambient motion — drifting blobs, grain, breathing light */}
      <AmbientBackground />

      <Cursor />
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Focus />
        <TerminalUI />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
