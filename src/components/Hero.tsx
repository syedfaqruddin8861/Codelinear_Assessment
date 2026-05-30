import { useState } from 'react';
import { ArrowRight, Play, Shield, Globe, Cpu } from 'lucide-react';

type CardTheme = 'obsidian' | 'emerald' | 'cyan';

export default function Hero() {
  const [theme, setTheme] = useState<CardTheme>('obsidian');
  const [isFlipped, setIsFlipped] = useState(false);

  const cardThemes = {
    obsidian: {
      bg: 'linear-gradient(135deg, #111317 0%, #1a1e24 100%)',
      glow: 'rgba(255, 255, 255, 0.05)',
      accent: '#ffffff',
      title: 'Obsidian Black'
    },
    emerald: {
      bg: 'linear-gradient(135deg, #062f22 0%, #0c4a35 100%)',
      glow: 'rgba(16, 185, 129, 0.15)',
      accent: '#10b981',
      title: 'Emerald Green'
    },
    cyan: {
      bg: 'linear-gradient(135deg, #082d37 0%, #0d4656 100%)',
      glow: 'rgba(0, 242, 254, 0.15)',
      accent: '#00f2fe',
      title: 'Neon Cyan'
    }
  };

  return (
    <section className="hero-root">
      <div className="grid-bg"></div>
      <div className="glow-spot" style={{ top: '-10%', left: '50%', transform: 'translateX(-50%)', opacity: 0.8 }}></div>
      
      <div className="container hero-container">
        <div className="hero-left">
          <div className="hero-tag animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="tag-pulse"></span>
            Next-Gen Digital Banking is Here
          </div>
          
          <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.2s' }}>
            The new foundation <br />
            of <span className="gradient-text">modern banking</span>
          </h1>
          
          <p className="hero-description animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Power your financial life with our secure, AI-native cloud ledger. Experience high-speed global transfers, intelligent automated savings, and real-time investment tracking.
          </p>
          
          <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="#get-started" className="btn btn-gradient hero-btn">
              Get Started
              <ArrowRight size={18} />
            </a>
            <a href="#demo" className="btn btn-secondary hero-btn">
              <Play size={16} fill="currentColor" />
              Watch Demo
            </a>
          </div>
          
          <div className="hero-features animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="hero-feat-item">
              <Shield className="feat-icon" size={20} />
              <span>Bank-grade Security</span>
            </div>
            <div className="hero-feat-item">
              <Globe className="feat-icon" size={20} />
              <span>Zero Border Fees</span>
            </div>
            <div className="hero-feat-item">
              <Cpu className="feat-icon" size={20} />
              <span>Instant AI Audits</span>
            </div>
          </div>
        </div>

        <div className="hero-right animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="card-customization-box">
            <div className="theme-selectors">
              {(Object.keys(cardThemes) as CardTheme[]).map((t) => (
                <button
                  key={t}
                  className={`theme-btn ${theme === t ? 'active' : ''} ${t}`}
                  onClick={() => setTheme(t)}
                  aria-label={`Select ${cardThemes[t].title}`}
                />
              ))}
            </div>
            
            <button className="flip-btn" onClick={() => setIsFlipped(!isFlipped)}>
              Flip Card
            </button>
          </div>

          <div className={`credit-card-wrapper animate-float ${isFlipped ? 'flipped' : ''}`}>
            {/* Front of Card */}
            <div 
              className="credit-card front"  
              style={{ 
                background: cardThemes[theme].bg,
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px ${cardThemes[theme].glow}`
              }}
            >
              <div className="card-bg-effect"></div>
              <div className="card-header">
                <span className="card-brand">N7<span style={{ color: cardThemes[theme].accent }}>.</span></span>
                <span className="card-type">WORLD</span>
              </div>
              
              <div className="card-chip-container">
                <div className="card-chip"></div>
                <div className="card-contactless">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 18a8.5 8.5 0 0 1 0-12m3.5 10a5 5 0 0 1 0-8m3.5 6a1.5 1.5 0 0 1 0-4" />
                  </svg>
                </div>
              </div>
              
              <div className="card-number">
                <span>4000</span>
                <span>1289</span>
                <span>5623</span>
                <span>9921</span>
              </div>
              
              <div className="card-footer">
                <div>
                  <div className="card-label">CARDHOLDER</div>
                  <div className="card-val">ALEXANDER D.</div>
                </div>
                <div>
                  <div className="card-label">EXPIRES</div>
                  <div className="card-val">09 / 30</div>
                </div>
              </div>
            </div>

            {/* Back of Card */}
            <div 
              className="credit-card back"
              style={{ 
                background: cardThemes[theme].bg,
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px ${cardThemes[theme].glow}`
              }}
            >
              <div className="card-magnetic-strip"></div>
              <div className="card-signature-area">
                <div className="signature-line">Alexander D.</div>
                <div className="cvv-box">482</div>
              </div>
              <div className="card-back-text">
                This card is issued by N7 Banking under license by World Pay. Use is subject to user agreement rules. Instant support at n7banking.com/support.
              </div>
              <div className="card-brand back-brand">N7<span style={{ color: cardThemes[theme].accent }}>.</span></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-root {
          position: relative;
          padding-top: 160px;
          padding-bottom: 100px;
          display: flex;
          align-items: center;
          min-height: 90vh;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 64px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 24px;
        }

        .tag-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-cyan);
          box-shadow: 0 0 10px var(--accent-cyan);
        }

        .hero-title {
          font-size: 64px;
          line-height: 1.08;
          margin-bottom: 24px;
        }

        .hero-description {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 540px;
          margin-bottom: 40px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }

        .hero-btn {
          padding: 14px 32px;
          font-size: 16px;
        }

        .hero-features {
          display: flex;
          gap: 32px;
        }

        .hero-feat-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .feat-icon {
          color: var(--accent-cyan);
        }

        /* Hero Right Side - Credit Card Styles */
        .hero-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .card-customization-box {
          display: flex;
          gap: 16px;
          align-items: center;
          margin-bottom: 28px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 8px 16px;
          border-radius: 9999px;
        }

        .theme-selectors {
          display: flex;
          gap: 10px;
        }

        .theme-btn {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .theme-btn.obsidian { background: #1a1e24; }
        .theme-btn.emerald { background: #10b981; }
        .theme-btn.cyan { background: #00f2fe; }

        .theme-btn:hover {
          transform: scale(1.15);
        }

        .theme-btn.active {
          border-color: #ffffff;
        }

        .flip-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .flip-btn:hover {
          color: var(--text-primary);
        }

        .credit-card-wrapper {
          position: relative;
          width: 400px;
          height: 250px;
          perspective: 1000px;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .credit-card-wrapper.flipped {
          transform: rotateY(180deg) translateY(-8px) rotate(1deg); /* keeps float animation context */
        }

        .credit-card {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 20px;
          padding: 28px;
          backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .credit-card.front {
          z-index: 2;
          transform: rotateY(0deg);
          overflow: hidden;
        }

        .credit-card.back {
          transform: rotateY(180deg);
          padding: 0;
          justify-content: flex-start;
        }

        .card-bg-effect {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 80%);
          pointer-events: none;
        }

        .card-bg-effect {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 80%);
          pointer-events: none;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-brand {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 26px;
          letter-spacing: -0.04em;
        }

        .card-type {
          font-family: var(--font-heading);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          opacity: 0.7;
        }

        .card-chip-container {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 16px;
        }

        .card-chip {
          width: 42px;
          height: 32px;
          background: linear-gradient(135deg, #d4af37 0%, #aa7c11 100%);
          border-radius: 6px;
          position: relative;
        }

        .card-chip::after {
          content: '';
          position: absolute;
          top: 4px;
          left: 6px;
          right: 6px;
          bottom: 4px;
          border: 1px solid rgba(0,0,0,0.25);
          border-radius: 4px;
        }

        .card-contactless {
          opacity: 0.5;
        }

        .card-number {
          font-family: 'Courier New', Courier, monospace;
          font-size: 21px;
          font-weight: 700;
          letter-spacing: 2px;
          display: flex;
          justify-content: space-between;
          margin-top: 24px;
          color: rgba(255, 255, 255, 0.95);
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 16px;
        }

        .card-label {
          font-size: 8px;
          font-weight: 600;
          letter-spacing: 1px;
          opacity: 0.5;
          margin-bottom: 2px;
        }

        .card-val {
          font-family: var(--font-heading);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        /* Card Back Side Details */
        .card-magnetic-strip {
          width: 100%;
          height: 48px;
          background: #000;
          margin-top: 24px;
        }

        .card-signature-area {
          display: flex;
          align-items: center;
          width: 90%;
          height: 36px;
          background: #e2e8f0;
          margin: 20px auto 0;
          border-radius: 4px;
          padding: 0 12px;
          justify-content: space-between;
        }

        .signature-line {
          font-family: 'Brush Script MT', cursive, sans-serif;
          font-size: 18px;
          color: #0f172a;
          font-style: italic;
        }

        .cvv-box {
          font-family: 'Courier New', monospace;
          font-weight: 700;
          color: #0f172a;
          background: #ffffff;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 14px;
        }

        .card-back-text {
          font-size: 7px;
          line-height: 1.4;
          opacity: 0.4;
          padding: 20px 28px 0;
          text-align: left;
        }

        .back-brand {
          margin-left: 28px;
          margin-bottom: 20px;
          text-align: left;
          margin-top: auto;
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 48px;
          }

          .hero-left {
            align-items: center;
            text-align: center;
          }

          .hero-title {
            font-size: 44px;
          }

          .hero-description {
            margin: 0 auto 32px;
          }

          .hero-actions {
            justify-content: center;
          }

          .hero-features {
            justify-content: center;
            flex-wrap: wrap;
          }

          .credit-card-wrapper {
            width: 340px;
            height: 212px;
          }

          .card-number {
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
}
