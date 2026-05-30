import React, { useState } from 'react';
import { ArrowUpRight, BarChart3, ShieldCheck, HeartPulse } from 'lucide-react';

interface CaseStudy {
  id: number;
  company: string;
  industry: string;
  headline: string;
  metric: string;
  metricLabel: string;
  icon: React.ReactNode;
  desc: string;
  graphData: number[];
}

export default function CaseStudies() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const cases: CaseStudy[] = [
    {
      id: 1,
      company: 'ACME CORP',
      industry: 'Core Migration',
      headline: 'Migrating 4M legacy accounts to the cloud with zero minutes downtime.',
      metric: '4.2M',
      metricLabel: 'ACCOUNTS MIGRATED',
      icon: <BarChart3 size={20} />,
      desc: 'Acme transitioned their core retail ledger from on-premise mainframe servers to N7 Cloud ledger in under 3 months, realizing a 40% reduction in database execution costs.',
      graphData: [20, 30, 45, 60, 55, 75, 90]
    },
    {
      id: 2,
      company: 'BOLT PAYMENTS',
      industry: 'Auth Optimization',
      headline: 'Reducing payment auth latency to 15ms for high-frequency merchants.',
      metric: '15ms',
      metricLabel: 'AVG AUTH SPEED',
      icon: <HeartPulse size={20} />,
      desc: 'Bolt Payments integrated N7 global transaction endpoints, achieving transaction times below 15ms. Active security protocols detected and blocked 99.8% of fraudulent attempts.',
      graphData: [85, 70, 60, 40, 25, 18, 15] // decreasing latency graph
    },
    {
      id: 3,
      company: 'APEX CORP',
      industry: 'Compliance & Audit',
      headline: 'Establishing real-time audit ledger with zero trust cryptography.',
      metric: '100%',
      metricLabel: 'COMPLIANCE AUDITED',
      icon: <ShieldCheck size={20} />,
      desc: 'Apex automated their compliance reports using N7 cryptographic auditing. Every ledger transaction is fully verified and compliant, allowing for instantaneous auditing reports.',
      graphData: [60, 70, 80, 85, 95, 99, 100]
    }
  ];

  return (
    <section className="cases-root" id="case-studies">
      <div className="glow-spot" style={{ top: '10%', right: '10%', opacity: 0.5 }}></div>
      
      <div className="container cases-container">
        <div className="cases-header">
          <div className="section-tag">CASE STUDIES</div>
          <h2 className="section-title">
            Real results for <br />
            <span className="gradient-text">global businesses</span>
          </h2>
        </div>

        <div className="cases-grid">
          {cases.map((study) => (
            <div 
              key={study.id} 
              className="case-card glass-card"
              onMouseEnter={() => setHoveredId(study.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="case-card-header">
                <div className="case-tag-group">
                  <span className="case-tag-company">{study.company}</span>
                  <span className="case-tag-sep">•</span>
                  <span className="case-tag-industry">{study.industry}</span>
                </div>
                <div className="case-arrow-link">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <h3 className="case-headline">{study.headline}</h3>
              <p className="case-desc">{study.desc}</p>

              {/* Dynamic Mock Metrics & Mini Chart */}
              <div className="case-footer-box">
                <div className="case-metric-info">
                  <div className="case-metric-val">{study.metric}</div>
                  <div className="case-metric-label">{study.metricLabel}</div>
                </div>

                {/* Miniature sparkline representing client metrics */}
                <div className="case-mini-chart">
                  <svg viewBox="0 0 100 35" className="mini-chart-svg">
                    <path 
                      d={study.graphData.map((val, idx) => 
                        `${idx === 0 ? 'M' : 'L'} ${idx * 16.6} ${35 - (val * 30 / 100)}`
                      ).join(' ')}
                      fill="none"
                      stroke={hoveredId === study.id ? 'var(--accent-cyan)' : 'var(--text-muted)'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transition: 'stroke 0.3s ease' }}
                    />
                    
                    {/* Glowing point on hover */}
                    {hoveredId === study.id && (
                      <circle 
                        cx={100} 
                        cy={35 - (study.graphData[6] * 30 / 100)} 
                        r="3.5" 
                        fill="#ffffff" 
                        stroke="var(--accent-cyan)" 
                        strokeWidth="1.5"
                        className="pulse-circle-mini"
                      />
                    )}
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .cases-root {
          padding: 100px 0;
          border-bottom: 1px solid var(--border-color);
          position: relative;
        }

        .cases-container {
          display: flex;
          flex-direction: column;
        }

        .cases-header {
          text-align: left;
          margin-bottom: 60px;
        }

        .section-tag {
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 700;
          color: var(--accent-cyan);
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }

        .cases-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .case-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          cursor: pointer;
        }

        .case-card-header {
          display: flex;
          justify-content: space-between;
          width: 100%;
          align-items: center;
          margin-bottom: 24px;
        }

        .case-tag-group {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .case-tag-company {
          color: var(--text-primary);
        }

        .case-tag-sep {
          color: var(--text-muted);
        }

        .case-tag-industry {
          color: var(--text-secondary);
        }

        .case-arrow-link {
          color: var(--text-muted);
          transition: all var(--transition-fast);
        }

        .case-card:hover .case-arrow-link {
          color: var(--accent-cyan);
          transform: translate(2px, -2px);
        }

        .case-headline {
          font-family: var(--font-heading);
          font-size: 20px;
          font-weight: 700;
          line-height: 1.3;
          color: var(--text-primary);
          margin-bottom: 16px;
          min-height: 78px;
        }

        .case-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 32px;
          flex: 1;
        }

        .case-footer-box {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 24px;
          margin-top: auto;
        }

        .case-metric-info {
          display: flex;
          flex-direction: column;
        }

        .case-metric-val {
          font-family: var(--font-heading);
          font-size: 32px;
          font-weight: 800;
          line-height: 1;
          color: var(--text-primary);
        }

        .case-metric-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .case-mini-chart {
          width: 100px;
          height: 35px;
        }

        .mini-chart-svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .pulse-circle-mini {
          animation: pulseMini 1s infinite alternate;
        }

        @keyframes pulseMini {
          0% { r: 3.5; opacity: 0.8; }
          100% { r: 6; opacity: 0.3; }
        }

        @media (max-width: 1024px) {
          .cases-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          
          .case-headline {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}
