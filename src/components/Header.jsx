import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';

const Header = () => {
  return (
    <header style={{
      padding: '2rem 0',
      borderBottom: '1px solid rgba(0,0,0,0.05)',
      position: 'sticky',
      top: 0,
      backgroundColor: 'var(--bg-color)',
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <nav style={{ gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <a href="#shop" style={{ fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Shop</a>
          <a href="#story" style={{ fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Our Story</a>
        </nav>

        <div className="logo" style={{ textAlign: 'center' }}>
          <a href="/" style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            color: 'var(--text-main)'
          }}>
            From Small Things
          </a>
        </div>

        <div className="actions" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Search size={20} strokeWidth={1} />
          <div style={{ position: 'relative' }}>
            <ShoppingBag size={20} strokeWidth={1} />
            <span style={{
              position: 'absolute',
              top: -5,
              right: -5,
              background: 'var(--accent-primary)',
              color: 'white',
              fontSize: '0.6rem',
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>0</span>
          </div>
          <Menu size={24} strokeWidth={1} className="mobile-menu" style={{ display: 'none' }} />
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu { display: block !important; }
        }
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </header>
  );
};

export default Header;
