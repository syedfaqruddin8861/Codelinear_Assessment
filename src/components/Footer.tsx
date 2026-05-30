import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <footer className="footer-root">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <span className="logo-icon">N</span>
              <span className="logo-text">N7<span style={{ color: 'var(--accent-cyan)' }}>.</span></span>
            </div>
            <p className="footer-brand-desc">
              The next-generation distributed core banking ledger for modern neo-banks, fintech hubs, and global commerce.
            </p>
            <div className="footer-socials">
              <a href="#twitter" aria-label="Twitter" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#github" aria-label="Github" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a href="#linkedin" aria-label="Linkedin" className="social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="footer-links-col">
            <h5>Product</h5>
            <ul>
              <li><a href="#ledger">CB7 Ledger</a></li>
              <li><a href="#cards">Virtual Cards</a></li>
              <li><a href="#payouts">Global Payouts</a></li>
              <li><a href="#compliance">Auto Compliance</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="footer-links-col">
            <h5>Solutions</h5>
            <ul>
              <li><a href="#neo-banks">Neo-banks</a></li>
              <li><a href="#credit-unions">Credit Unions</a></li>
              <li><a href="#retailers">Retail Ledgers</a></li>
              <li><a href="#lenders">Micro-Lenders</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-news-col">
            <h5>Stay updated</h5>
            <p>Subscribe to our developers newsletter for security updates, API releases, and documentation patches.</p>
            
            {submitted ? (
              <div className="news-success">
                🎉 Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="news-form">
                <input 
                  type="email" 
                  placeholder="developer@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" aria-label="Subscribe">
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} N7 Banking Inc. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#security">Security SLA</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-root {
          background-color: #07080a;
          border-top: 1px solid var(--border-color);
          padding: 80px 0 40px;
          position: relative;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 0.8fr 1.2fr;
          gap: 48px;
          margin-bottom: 60px;
          text-align: left;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .footer-brand-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
          max-width: 260px;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
        }

        .social-link {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .social-link:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-2px);
        }

        /* Links Columns */
        .footer-links-col h5, .footer-news-col h5 {
          font-family: var(--font-heading);
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .footer-links-col ul {
          list-style: none;
        }

        .footer-links-col ul li {
          margin-bottom: 12px;
        }

        .footer-links-col ul li a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          transition: color var(--transition-fast);
        }

        .footer-links-col ul li a:hover {
          color: var(--text-primary);
        }

        /* News Column */
        .footer-news-col p {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .news-form {
          display: flex;
          position: relative;
          width: 100%;
          max-width: 320px;
        }

        .news-form input {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 12px 48px 12px 16px;
          color: #ffffff;
          font-size: 14px;
          transition: border-color var(--transition-fast);
        }

        .news-form input:focus {
          outline: none;
          border-color: rgba(0, 242, 254, 0.5);
        }

        .news-form button {
          position: absolute;
          right: 4px;
          top: 4px;
          bottom: 4px;
          width: 36px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .news-form button:hover {
          background: var(--text-primary);
          color: var(--bg-primary);
        }

        .news-success {
          font-size: 14px;
          color: var(--accent-emerald);
          font-weight: 600;
        }

        /* Footer Bottom */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 32px;
          margin-top: 40px;
          font-size: 13px;
          color: var(--text-muted);
        }

        .footer-bottom-links {
          display: flex;
          gap: 24px;
        }

        .footer-bottom-links a {
          color: var(--text-muted);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-bottom-links a:hover {
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
