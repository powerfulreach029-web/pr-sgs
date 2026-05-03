import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Zap } from 'lucide-react';
import { IMAGES } from '../constants/images';

const Hero = () => {
  return (
    <section className="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div className="grid-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem 1rem', borderRadius: '100px', color: 'var(--primary)', marginBottom: '1.5rem', border: '1px solid var(--border-glass)' }}>
              <Zap size={14} />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Standard École 4.0</span>
            </div>
            
            <h1 className="text-gradient">
              Sécurisez Votre <span className="text-primary">Excellence</span> Administrative.
            </h1>
            
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '550px' }}>
              Éliminez la fraude et l'opacité. PR-SGS est l'unique système de gestion scolaire certifié par QR Code pour les établissements d'élite.
            </p>
            
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <a href="https://pr-scl.netlify.app/" className="btn-primary">
                Commencer Maintenant
                <ArrowRight size={20} />
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
                <ShieldCheck className="text-primary" size={18} />
                <span>Zéro Fraude Garantie</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="floating"
            style={{ width: '100%' }}
          >
            <div className="glass-card" style={{ padding: '0.5rem', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.4)', position: 'relative' }}>
              <img 
                src={IMAGES.dashboard} 
                alt="PR-SGS Dashboard" 
                style={{ width: '100%', borderRadius: '20px' }} 
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
