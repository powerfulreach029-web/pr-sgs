import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="contact dots-bg" id="contact">
      <div className="container">
        <div className="glass-card" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <div className="grid-2" style={{ gap: '3rem' }}>
            <div>
              <h2 className="text-gradient" style={{ marginBottom: '1rem' }}>Prêt pour le futur ?</h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
                Contactez nos experts pour une démonstration personnalisée et sécurisez votre établissement dès aujourd'hui.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { icon: <MessageCircle />, label: 'WhatsApp Expert', value: '+242 05 013 3271', link: 'https://wa.me/242050133271' },
                  { icon: <Phone />, label: 'Ligne Directe', value: '06 769 6157', link: 'tel:067696157' },
                  { icon: <Mail />, label: 'Email', value: 'powerfulreach029@gmail.com', link: 'mailto:powerfulreach029@gmail.com' }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                      {React.cloneElement(item.icon, { size: 22 })}
                    </div>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</p>
                      <a href={item.link} style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', textDecoration: 'none' }}>{item.value}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', background: 'var(--bg-card)' }}>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Établissement" style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <input type="text" placeholder="Votre Nom" style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <input type="tel" placeholder="Téléphone" style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <button className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Envoyer
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
