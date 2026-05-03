import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cloud, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../constants/images';

const Solution = () => {
  const benefits = [
    "Automatisation de l'intégrité",
    "Certification QR Code",
    "Infrastructure Cloud",
    "Audit financier réel"
  ];

  return (
    <section className="solution dots-bg" id="solution">
      <div className="container">
        <div className="grid-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="floating"
            style={{ width: '100%' }}
          >
            <div className="glass-card" style={{ padding: '0.5rem', position: 'relative' }}>
              <img 
                src={IMAGES.payment} 
                alt="Gestion Financière PR-SGS" 
                style={{ width: '100%', borderRadius: '18px' }} 
              />
              <div className="glass-card desktop-only" style={{ position: 'absolute', bottom: '-20px', right: '-20px', padding: '1.25rem', width: '220px', background: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <ShieldCheck className="text-success" />
                  <span style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>Zéro Fraude</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>Paiement certifié instantanément.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gradient">
              Plus qu'un logiciel, une <span className="text-primary">Sérénité.</span>
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Powerful Reach a conçu PR-SGS pour automatiser l'intégrité à chaque niveau de votre établissement, du portail à la caisse.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
              {benefits.map((benefit, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <CheckCircle2 size={18} className="text-primary" />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>{benefit}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--border-glass)', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', flexShrink: 0 }}>
                <Cloud className="text-primary" size={32} />
              </div>
              <div style={{ width: '1px', height: '40px', background: 'var(--border-glass)' }}></div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                Données sécurisées sur <strong>Google Firestore</strong>. Protection totale contre les pannes et les pertes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
