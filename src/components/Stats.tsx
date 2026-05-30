import { Users, CreditCard, Activity, Clock } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: <Users size={24} />,
      value: '1.8M+',
      label: 'Active Accounts',
      desc: 'Trusted globally'
    },
    {
      icon: <CreditCard size={24} />,
      value: '$24B+',
      label: 'Volume Processed',
      desc: 'Secure transactions'
    },
    {
      icon: <Activity size={24} />,
      value: '99.99%',
      label: 'System Uptime',
      desc: 'Highly redundant'
    }, // to do the changes
    {
      icon: <Clock size={24} />,
      value: '12ms',
      label: 'API Response Time',
      desc: 'Ultra-low latency'
    }
  ];

  return (
    <section className="stats-root" id="features">
      <div className="container stats-container">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card glass-card">
            <div className="stat-icon-wrapper">
              {stat.icon}
            </div>
            <div className="stat-info">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-desc">{stat.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .stats-root {
          padding: 40px 0;
          position: relative;
        }

        .stats-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 24px 28px;
          text-align: left;
        }

        .stat-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: rgba(0, 242, 254, 0.08);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.2);
        }

        .stat-value {
          font-family: var(--font-heading);
          font-size: 28px;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-top: 4px;
        }

        .stat-desc {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        @media (max-width: 1024px) {
          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .stats-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
