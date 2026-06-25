import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';

import EntryDoor from './components/EntryDoor/EntryDoor';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import ProjectPage from './components/ProjectPage/ProjectPage';
import { AudioProvider } from './context/AudioContext';

gsap.registerPlugin(ScrollTrigger);

function PortfolioMain() {
  return (
    <main key="main-content" className="app-container">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (!loading) {
      const lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    }
  }, [loading, location.pathname]);

  return (
    <AudioProvider>
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {loading ? (
          <EntryDoor key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PortfolioMain />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
          </Routes>
        )}
      </AnimatePresence>
    </AudioProvider>
  );
}

export default App;
