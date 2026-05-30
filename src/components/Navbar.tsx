import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`navbar-root ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <div className="navbar-left">
          <div className="navbar-logo">
            <span className="logo-icon">N</span>
            <span className="logo-text">N7<span className="logo-dot">.</span></span>
          </div>
          
          <div className="navbar-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#core-banking" className="nav-link">Solutions</a>
            <a href="#digital" className="nav-link">Digital</a>
            <a href="#case-studies" className="nav-link">Case Studies</a>
            <a href="#testimonials" className="nav-link">Reviews</a>
          </div>
        </div>

        <div className="navbar-right">
          <a href="#login" className="nav-btn-link">Login</a>
          <a href="#open-account" className="btn btn-primary nav-cta">
            Open Account
            <ArrowUpRight size={16} />
          </a>
          
          <button className="nav-mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`nav-mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          <a href="#features" className="mobile-link" onClick={toggleMenu}>Features</a>
          <a href="#core-banking" className="mobile-link" onClick={toggleMenu}>Solutions</a>
          <a href="#digital" className="mobile-link" onClick={toggleMenu}>Digital</a>
          <a href="#case-studies" className="mobile-link" onClick={toggleMenu}>Case Studies</a>
          <a href="#testimonials" className="mobile-link" onClick={toggleMenu}>Reviews</a>
          
          <div className="mobile-cta-group">
            <a href="#login" className="btn btn-secondary mobile-cta-btn" onClick={toggleMenu}>Login</a>
            <a href="#open-account" className="btn btn-gradient mobile-cta-btn" onClick={toggleMenu}>Open Account</a>
          </div>
        </div>
      </div>

      <style>{`
        .navbar-root {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: all var(--transition-normal);
          border-bottom: 1px solid transparent;
        }
        
        .navbar-root.scrolled {
          height: 70px;
          background: rgba(7, 8, 10, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom-color: var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 48px;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--gradient-primary);
          color: var(--bg-primary);
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 18px;
          border-radius: 8px;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 22px;
          letter-spacing: -0.03em;
        }

        .logo-dot {
          color: var(--accent-cyan);
        }

        .navbar-links {
          display: flex;
          gap: 32px;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          transition: color var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-btn-link {
          color: var(--text-primary);
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          transition: opacity var(--transition-fast);
        }

        .nav-btn-link:hover {
          opacity: 0.8;
        }

        .nav-cta {
          padding: 8px 20px;
          font-size: 14px;
        }

        .nav-mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        /* Mobile Drawer */
        .nav-mobile-drawer {
          position: fixed;
          top: 80px;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-primary);
          z-index: 999;
          transform: translateY(-100%);
          opacity: 0;
          pointer-events: none;
          transition: all var(--transition-normal);
          padding: 32px 24px;
          border-top: 1px solid var(--border-color);
        }

        .navbar-root.scrolled + .nav-mobile-drawer {
          top: 70px;
        }

        .nav-mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: 24px;
          height: 100%;
        }

        .mobile-link {
          color: var(--text-primary);
          text-decoration: none;
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 600;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 12px;
        }

        .mobile-cta-group {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-cta-btn {
          width: 100%;
          padding: 16px;
        }

        @media (max-width: 1024px) {
          .navbar-links {
            display: none;
          }
          
          .nav-btn-link, .nav-cta {
            display: none;
          }

          .nav-mobile-toggle {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}
