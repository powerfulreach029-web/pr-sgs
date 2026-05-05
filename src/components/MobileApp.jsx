import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Zap, Battery, Globe, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../constants/images';

const MobileApp = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const screens = [
    {
      title: "Tableau de Bord",
      pc: IMAGES.dashboard,
      mobile: IMAGES.dashboardMobile
    },
    {
      title: "Comptabilité",
      pc: IMAGES.accounting,
      mobile: IMAGES.accountingMobile
    },
    {
      title: "Paramètres",
      pc: IMAGES.settings,
      mobile: IMAGES.settingsMobile
    }
  ];

  const benefits = [
    {
      icon: <Zap className="text-primary" size={20} />,
      title: "Continuité Totale",
      description: "Retrouvez 100% de vos fonctionnalités PC sur votre smartphone. Aucune transition, juste de la fluidité."
    },
    {
      icon: <Battery className="text-primary" size={20} />,
      title: "Zéro Limite Énergétique",
      description: "Une coupure d'électricité ? Une panne de matériel ? Votre smartphone prend le relais instantanément."
    },
    {
      icon: <Globe className="text-primary" size={20} />,
      title: "Gestion Nomade",
      description: "Pilotez votre établissement depuis chez vous, en déplacement ou directement dans les couloirs."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screens.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [screens.length]);

  return (
    <section className="mobile-app section-padding dots-bg" id="mobile-app" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div className="grid-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge" style={{ marginBottom: '1.5rem' }}>
              <Smartphone size={14} style={{ marginRight: '0.5rem' }} />
              Liberté de mouvement
            </div>
            <h2 className="text-gradient">
              Votre établissement <span className="text-primary">partout avec vous.</span>
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Ne soyez plus enchaîné à un bureau. PR-SGS s'adapte à votre mode de vie et aux réalités du terrain pour une gestion sans interruption.
            </p>

            <div className="benefits-list" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{ display: 'flex', gap: '1.25rem' }}
                >
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    background: 'rgba(59, 130, 246, 0.1)', 
                    borderRadius: '14px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    flexShrink: 0,
                    border: '1px solid rgba(59, 130, 246, 0.2)'
                  }}>
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', fontWeight: 800 }}>{benefit.title}</h4>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            style={{ position: 'relative', marginTop: '3rem' }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ position: 'relative' }}
              >
                {/* Desktop Mockup */}
                <div className="mockup-pc" style={{ 
                  position: 'relative', 
                  width: '85%', 
                  marginLeft: '0', 
                  zIndex: 1
                }}>
                  <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    background: '#1a1a1a'
                  }}>
                    <div style={{ 
                      height: '24px', 
                      background: '#2d2d2d', 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '0 10px', 
                      gap: '6px' 
                    }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }}></div>
                      <span style={{ fontSize: '10px', color: '#888', marginLeft: 'auto' }}>PR-SGS - {screens[activeIndex].title}</span>
                    </div>
                    <img 
                      src={screens[activeIndex].pc} 
                      alt={`Interface Desktop ${screens[activeIndex].title}`} 
                      style={{ width: '100%', display: 'block' }} 
                    />
                  </div>
                </div>

                {/* Mobile Mockup */}
                <motion.div 
                  className="mockup-mobile"
                  style={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '0',
                    width: '35%',
                    zIndex: 2
                  }}
                >
                  <div style={{
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.7)',
                    border: '4px solid #2d2d2d',
                    background: '#000'
                  }}>
                    <img 
                      src={screens[activeIndex].mobile} 
                      alt={`Interface Mobile ${screens[activeIndex].title}`} 
                      style={{ width: '100%', display: 'block' }} 
                    />
                  </div>
                  
                  {/* Floating Badge */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{
                      position: 'absolute',
                      top: '-15%',
                      right: '-10%',
                      background: 'var(--primary)',
                      color: 'white',
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      boxShadow: '0 10px 20px rgba(59, 130, 246, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      zIndex: 3
                    }}
                  >
                    <CheckCircle2 size={16} />
                    Responsive
                  </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '0.5rem', 
              marginTop: '4rem',
              position: 'relative',
              zIndex: 10
            }}>
              {screens.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    width: idx === activeIndex ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background: idx === activeIndex ? 'var(--primary)' : 'var(--border-glass)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>

            {/* Background elements */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
              zIndex: 0,
              pointerEvents: 'none'
            }}></div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mockup-pc {
            width: 100% !important;
            margin-bottom: 3rem;
          }
          .mockup-mobile {
            width: 45% !important;
            bottom: -5% !important;
          }
        }
      `}</style>
    </section>
  );
};

export default MobileApp;
