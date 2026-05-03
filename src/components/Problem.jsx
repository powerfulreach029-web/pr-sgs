import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, FileWarning } from 'lucide-react';

const Problem = () => {
  const points = [
    {
      icon: <FileWarning className="text-danger" />,
      title: "Fraude Administrative",
      desc: "Bulletins falsifiés, notes modifiées manuellement... La réputation de votre école est en jeu."
    },
    {
      icon: <TrendingDown className="text-danger" />,
      title: "Fuite de Revenus",
      desc: "Impayés non identifiés et reçus parallèles. Chaque centime non tracé est une perte sèche."
    },
    {
      icon: <AlertTriangle className="text-danger" />,
      title: "Chaos Comptable",
      desc: "La gestion manuelle est le terreau de l'inefficacité et des erreurs juridiques graves."
    }
  ];

  return (
    <section className="problem dots-bg" style={{ background: 'rgba(239, 68, 68, 0.02)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>
            Gérez-vous une école ou une <span style={{ color: 'var(--danger)' }}>administration en plein chaos ?</span>
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            Le coût de l'inaction est mortel. Une seule faille administrative peut ruiner des années d'efforts pédagogiques et engager votre responsabilité juridique.
          </p>
        </motion.div>

        <div className="problem-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card"
              style={{ padding: '2.5rem', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.1)' }}
            >
              <div style={{ width: '60px', height: '60px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                {point.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>{point.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{point.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <style>{`
          @media (max-width: 768px) {
            .problem-grid {
              display: flex !important;
              overflow-x: auto !important;
              padding: 1rem 0.5rem 2rem !important;
              scroll-snap-type: x mandatory !important;
              gap: 1.5rem !important;
              scrollbar-width: none;
            }
            .problem-grid::-webkit-scrollbar { display: none; }
            .problem-grid .glass-card {
              min-width: 85vw !important;
              scroll-snap-align: center !important;
            }
          }
        `}</style>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginTop: '5rem', padding: '2rem', borderRadius: '24px', background: 'rgba(239, 68, 68, 0.05)', border: '1px dashed var(--danger)', textAlign: 'center' }}
        >
          <p style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--danger)' }}>
            ⚠️ "Ne soyez pas le dernier directeur à découvrir la fraude au sein de votre propre établissement."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
