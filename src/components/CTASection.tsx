import { ArrowUpRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="cta-root" id="open-account">
      <div className="glow-spot" style={{ top: '-10%', left: '50%', transform: 'translateX(-50%)', opacity: 0.6 }}></div>
      <div className="grid-bg"></div>
      
      <div className="container cta-container animate-fade-in">
        <div className="cta-box glass-card">
          <h2 className="cta-title">
            Ready to deploy <br />
            <span className="gradient-text">next-gen banking?</span>
          </h2>
          
          <p className="cta-description">
            Sign up for a free developer sandbox, test CB7 ledgers, deploy virtual credit cards, and scale instantly. No credit card required to start.
          </p>

          <div className="cta-actions">
            <a href="#start" className="btn btn-gradient cta-btn">
              Get Started Now
              <ArrowUpRight size={18} />
            </a>
            <a href="#sales" className="btn btn-secondary cta-btn">
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .cta-root {
          padding: 100px 0;
          position: relative;
          background: var(--gradient-dark);
          border-bottom: 1px solid var(--border-color);
        }

        .cta-container {
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 1;
        }

        .cta-box {
          width: 100%;
          max-width: 900px;
          text-align: center;
          padding: 80px 40px;
          background: rgba(16, 18, 22, 0.7);
          border-color: rgba(0, 242, 254, 0.15);
          box-shadow: 0 0 40px rgba(0, 242, 254, 0.05);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cta-title {
          font-size: 48px;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .cta-description {
          font-size: 16px;
          color: var(--text-secondary);
          max-width: 580px;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .cta-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-btn {
          padding: 14px 32px;
          font-size: 16px;
        }

        @media (max-width: 768px) {
          .cta-box {
            padding: 48px 24px;
          }
          
          .cta-title {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}
