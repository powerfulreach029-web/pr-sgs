import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CreditCard, GraduationCap, Users2, ChevronRight } from 'lucide-react';
import { IMAGES } from '../constants/images';

const roles = [
  {
    id: 'dirigeant',
    title: 'Dirigeant',
    hook: 'Contrôle Total',
    desc: 'Supervisez toute l\'école depuis votre bureau. Paramétrage global et vision 360°.',
    icon: <Shield />,
    image: IMAGES.dashboard
  },
  {
    id: 'gestionnaire',
    title: 'Gestionnaire',
    hook: 'Audit Réel',
    desc: 'Comptabilité automatisée et suivi des impayés par cycle et classe.',
    icon: <CreditCard />,
    image: IMAGES.accounting
  },
  {
    id: 'professeur',
    title: 'Professeur',
    hook: 'Focus Pédagogique',
    desc: 'Saisie ultra-rapide des notes limitée aux matières assignées.',
    icon: <GraduationCap />,
    image: IMAGES.profileTeacher
  },
  {
    id: 'parent',
    title: 'Parent',
    hook: 'Transparence',
    desc: 'Suivi en temps réel des notes et des paiements via matricule unique.',
    icon: <Users2 />,
    image: IMAGES.studentPage
  }
];

const Features = () => {
  const [activeTab, setActiveTab] = useState('dirigeant');

  return (
    <section className="features dots-bg" id="features" style={{ background: 'rgba(59, 130, 246, 0.02)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="text-gradient">À chaque profil son interface.</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>Une séparation hermétique pour une sécurité maximale.</p>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Tabs Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} className="feature-tabs">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setActiveTab(role.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: activeTab === role.id ? 'var(--primary)' : 'var(--border-glass)',
                  background: activeTab === role.id ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-glass)',
                  color: activeTab === role.id ? 'var(--text-main)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: '0.3s'
                }}
              >
                <div style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '8px', 
                  background: activeTab === role.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: activeTab === role.id ? 'white' : 'var(--text-muted)',
                  flexShrink: 0
                }}>
                  {React.cloneElement(role.icon, { size: 18 })}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.1rem' }}>{role.title}</h3>
                  <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>{role.hook}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Content Preview */}
          <div className="glass-card" style={{ padding: '1.5rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--primary)', fontWeight: 800 }}>{roles.find(r => r.id === activeTab).hook}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>{roles.find(r => r.id === activeTab).desc}</p>
                </div>
                
                <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: '0 15px 30px rgba(0,0,0,0.2)' }}>
                  <img 
                    src={roles.find(r => r.id === activeTab).image} 
                    alt={roles.find(r => r.id === activeTab).title}
                    style={{ width: '100%', display: 'block' }}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        <style>{`
          @media (max-width: 768px) {
            .feature-tabs {
              display: grid !important;
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 480px) {
            .feature-tabs {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Features;
