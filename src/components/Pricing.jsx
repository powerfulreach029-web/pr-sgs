import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Mensuel",
      price: "20 000",
      period: "par mois",
      features: ["Tous les modules", "Support standard", "Mises à jour"],
      cta: "Essayer",
      highlight: false
    },
    {
      name: "Annuel",
      price: "180 000",
      period: "par an",
      features: [
        "Économie de 60 000 FCFA",
        "Support Prioritaire 24/7",
        "Formation Offerte",
        "Infrastructure Google"
      ],
      cta: "Devenir Élite",
      highlight: true
    },
    {
      name: "Trimestriel",
      price: "50 000",
      period: "par trimestre",
      features: ["Économie de 10 000 FCFA", "Support prioritaire", "Tous les modules"],
      cta: "Choisir",
      highlight: false
    }
  ];

  return (
    <section className="pricing dots-bg" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="text-gradient">Investissez dans la Confiance.</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>Des tarifs transparents pour sécuriser votre avenir.</p>
        </div>

        <div className="grid-3" style={{ alignItems: 'stretch' }}>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card"
              style={{
                padding: '2.5rem 1.5rem',
                position: 'relative',
                border: plan.highlight ? '2px solid var(--primary)' : '1px solid var(--border-glass)',
                display: 'flex',
                flexDirection: 'column',
                background: plan.highlight ? 'rgba(59, 130, 246, 0.05)' : 'var(--bg-glass)'
              }}
            >
              {plan.highlight && (
                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '4px 12px', borderRadius: '100px', fontSize: '0.65rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '0.25rem', boxShadow: '0 5px 15px var(--primary-glow)' }}>
                  <Sparkles size={12} />
                  OFFRE ÉLITE
                </div>
              )}
              
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.2rem' }}>
                  <span style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-main)' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.8rem' }}>FCFA</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>{plan.period}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '2.5rem', flex: 1 }}>
                {plan.features.map((feature, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', alignItems: 'center' }}>
                    <Check size={14} className="text-primary" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href={`https://wa.me/242050133271?text=${encodeURIComponent(`Bonjour, je souhaite prendre un abonnement pour mon établissement scolaire au prix de ${plan.price} FCFA (${plan.name})`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary" 
                style={{ width: '100%', background: plan.highlight ? 'var(--primary)' : 'var(--bg-card)', border: plan.highlight ? 'none' : '1px solid var(--border-glass)', fontSize: '0.875rem' }}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
