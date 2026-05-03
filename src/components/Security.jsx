import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, ShieldAlert, Lock } from 'lucide-react';
import { IMAGES } from '../constants/images';

const Security = () => {
  return (
    <section className="security dots-bg" id="security" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div className="grid-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>
              <Lock size={18} />
              <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem' }}>Technologie Inviolable</span>
            </div>
            <h2 className="text-gradient">
              L'Empreinte Numérique <span className="text-primary">Infaillible.</span>
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Chaque document porte un <strong>QR Code de certification unique</strong>. Toute tentative de falsification est détectée instantanément au scan.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'start' }}>
                <div style={{ width: '44px', height: '44px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <QrCode className="text-primary" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem', fontWeight: 800 }}>Données Cryptées</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Le code crypte l'identité de l'élève et sa performance réelle.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'start' }}>
                <div style={{ width: '44px', height: '44px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShieldAlert className="text-primary" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem', fontWeight: 800 }}>Vérification Parentale</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Les parents scannent pour vérifier l'authenticité sur le serveur officiel.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ width: '100%' }}
          >
            <div className="glass-card" style={{ padding: '0.5rem', position: 'relative', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.4)' }}>
              <img 
                src={IMAGES.reportCard} 
                alt="Bulletin Sécurisé PR-SGS" 
                style={{ width: '100%', borderRadius: '16px' }} 
              />
              
              {/* Scan Overlay Animation */}
              <motion.div 
                animate={{ top: ['0%', '95%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'var(--primary)',
                  boxShadow: '0 0 15px var(--primary), 0 0 30px var(--primary)',
                  zIndex: 2
                }}
              />
              
              {/* QR Code Highlight Overlay */}
              <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: 'clamp(60px, 15vw, 100px)', height: 'clamp(60px, 15vw, 100px)', border: '2px solid var(--primary)', borderRadius: '8px', boxShadow: '0 0 20px var(--primary-glow)', zIndex: 1 }}></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Security;
