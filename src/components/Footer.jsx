import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '6rem 0 4rem', borderTop: '1px solid var(--border-glass)', background: 'var(--bg-card)' }}>
      <div className="container">
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <a 
              href="https://powerfulreach.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', marginBottom: '1.5rem' }}
            >
              <img 
                src="https://i.ibb.co/QFp0NRy0/LOGO-Powerful-Reach-removebg-preview.png" 
                alt="Powerful Reach Logo" 
                style={{ height: '50px', width: 'auto' }}
              />
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>PR-SGS</span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '400px', lineHeight: '1.7' }}>
              La solution ultime de gestion scolaire inviolable. Développé par{' '}
              <a 
                href="https://powerfulreach.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--primary)', fontWeight: 800, textDecoration: 'none' }}
              >
                POWERFUL REACH
              </a>
              , pour propulser l'excellence éducative.
            </p>
          </div>
          
          <div>
            <p style={{ fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.15em', marginBottom: '2rem' }}>Produit</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="#features" className="nav-link" style={{ fontSize: '0.9rem' }}>Fonctionnalités</a>
              <a href="#pricing" className="nav-link" style={{ fontSize: '0.9rem' }}>Tarifs</a>
              <a href="#solution" className="nav-link" style={{ fontSize: '0.9rem' }}>Sécurité</a>
            </div>
          </div>

          <div>
            <p style={{ fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.15em', marginBottom: '2rem' }}>Legal</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="#" className="nav-link" style={{ fontSize: '0.9rem' }}>Confidentialité</a>
              <a href="#" className="nav-link" style={{ fontSize: '0.9rem' }}>CGU</a>
            </div>
          </div>
        </div>
        
        <div style={{ paddingTop: '3rem', borderTop: '1px solid var(--border-glass)', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
            © 2026{' '}
            <a 
              href="https://powerfulreach.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 800 }}
            >
              POWERFUL REACH
            </a>
            . Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
