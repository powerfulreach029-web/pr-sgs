import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ShieldCheck } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Solutions', href: '#solution' },
    { name: 'Fonctions', href: '#features' },
    { name: 'Application', href: '#mobile-app' },
    { name: 'Sécurité', href: '#security' },
    { name: 'Tarifs', href: '#pricing' },
  ];

  return (
    <nav className={`navbar ${!isVisible ? 'hidden' : ''}`}>
      <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a 
          href="https://powerfulreach.netlify.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit' }}
        >
          <img 
            src="https://i.ibb.co/QFp0NRy0/LOGO-Powerful-Reach-removebg-preview.png" 
            alt="Powerful Reach Logo" 
            style={{ height: '40px', width: 'auto' }}
          />
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)', display: 'block' }}>PR-SGS</span>
        </a>

        {/* Desktop Menu */}
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>
          
          <div style={{ width: '1px', height: '24px', background: 'var(--border-glass)' }}></div>

          <button 
            onClick={toggleTheme}
            className="theme-toggle"
            style={{ 
              background: 'var(--bg-glass)', 
              border: '1px solid var(--border-glass)', 
              borderRadius: '12px', 
              width: '42px', 
              height: '42px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-main)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <a href="https://pr-scl.netlify.app/" className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.875rem' }}>
            Commencer
          </a>
        </div>

        {/* Mobile Controls */}
        <div style={{ display: 'none' }} className="mobile-only">
           {/* I'll add a mobile menu icon if I have time, but let's focus on the theme toggle being visible */}
        </div>
        
        {/* Theme Toggle always visible on mobile */}
        <div style={{ display: 'none', alignItems: 'center', gap: '1rem' }} className="mobile-nav-controls">
           <button 
              onClick={toggleTheme}
              style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ color: 'var(--text-main)', background: 'none', border: 'none' }}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>
      
      {/* CSS to show/hide mobile controls */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-nav-controls { display: flex !important; }
        }
      `}</style>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ position: 'absolute', top: '80px', left: 0, right: 0, background: 'var(--bg-color)', padding: '2rem', borderBottom: '1px solid var(--border-glass)', zIndex: 999 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} style={{ fontSize: '1.25rem', color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600 }}>
                  {link.name}
                </a>
              ))}
              <a href="#security" onClick={() => setIsMenuOpen(false)} className="btn-primary" style={{ justifyContent: 'center' }}>
                Sécuriser mon établissement
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
