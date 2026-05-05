import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Features from './components/Features';
import MobileApp from './components/MobileApp';
import Security from './components/Security';
import ThemePreview from './components/ThemePreview';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  const [theme, setTheme] = useState('dark');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="app">
      <motion.div
        className="progress-bar"
        style={{
          scaleX,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--primary)',
          transformOrigin: '0%',
          zIndex: 1000
        }}
      />
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <MobileApp />
      <Security />
      <ThemePreview />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
