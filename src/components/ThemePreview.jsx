import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { IMAGES } from '../constants/images';

const ThemePreview = () => {
  return (
    <section className="theme-preview" style={{ background: 'var(--bg-color)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }} className="text-gradient">
            L'Élégance à Chaque Instant.
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
            Passez du mode clair au mode sombre d'un simple geste pour un confort visuel optimal.
          </p>
        </div>

        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: '1rem', position: 'relative' }}
          >
            <div style={{ position: 'absolute', top: '2rem', left: '2rem', background: 'white', color: 'black', padding: '0.5rem 1rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, zIndex: 10 }}>
              <Sun size={16} />
              MODE CLAIR
            </div>
            <img 
              src={IMAGES.dashboard} 
              alt="PR-SGS Light Mode" 
              style={{ width: '100%', borderRadius: '16px' }} 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: '1rem', position: 'relative', border: '1px solid var(--primary)' }}
          >
            <div style={{ position: 'absolute', top: '2rem', left: '2rem', background: 'var(--primary)', color: 'white', padding: '0.5rem 1rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, zIndex: 10 }}>
              <Moon size={16} />
              MODE SOMBRE
            </div>
            <img 
              src={IMAGES.darkMode} 
              alt="PR-SGS Dark Mode" 
              style={{ width: '100%', borderRadius: '16px' }} 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ThemePreview;
