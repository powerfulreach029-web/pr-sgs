import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="contact dots-bg" id="contact">
      <div className="container">
        <div className="glass-card contact-wrapper" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)', overflow: 'hidden' }}>
          <div className="grid-2 contact-grid-inner" style={{ gap: '3rem' }}>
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
                      <a href={item.link} className="contact-link" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', textDecoration: 'none' }}>{item.value}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem', background: 'var(--bg-card)', width: '100%', maxWidth: '100%' }}>
              <form 
                action="https://formsubmit.co/powerfulreach029@gmail.com" 
                method="POST"
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {/* Honeypot */}
                <input type="text" name="_honey" style={{ display: 'none' }} />
                {/* Disable Captcha */}
                <input type="hidden" name="_captcha" value="false" />
                
                <input type="text" name="etablissement" placeholder="Établissement" required style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <input type="text" name="nom" placeholder="Votre Nom" required style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <input type="tel" name="telephone" placeholder="Téléphone" required style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)' }} />
                <textarea name="message" placeholder="Votre Message (optionnel)" style={{ width: '100%', padding: '0.875rem', borderRadius: '10px', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', color: 'var(--text-main)', minHeight: '100px', resize: 'vertical' }}></textarea>
                
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  Envoyer
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <style>{`
          @media (max-width: 768px) {
            .contact-grid-inner {
              grid-template-columns: 1fr !important;
              gap: 2rem !important;
            }
            .contact-wrapper {
              padding: 1.5rem !important;
            }
            .contact-link {
              font-size: 0.95rem !important;
              word-break: break-word !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Contact;
