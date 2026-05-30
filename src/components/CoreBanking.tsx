import { useState, useEffect } from 'react';
import { Database, CheckCircle, Zap, Cpu } from 'lucide-react';

type TabType = 'requests' | 'latency' | 'nodes';

export default function CoreBanking() {
  const [activeTab, setActiveTab] = useState<TabType>('requests');
  const [dataPoints, setDataPoints] = useState<number[]>([40, 55, 45, 60, 50, 75, 80, 65, 85, 90]);
  const [currentVal, setCurrentVal] = useState(90);

  // Simulate real-time server activity updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints(prev => {
        const nextPoints = [...prev.slice(1)];
        let newVal = 0;
        
        if (activeTab === 'requests') {
          newVal = Math.floor(60 + Math.random() * 35);
        } else if (activeTab === 'latency') {
          newVal = Math.floor(10 + Math.random() * 5); // 10-15ms
        } else {
          newVal = Math.floor(95 + Math.random() * 4); // 95-99%
        }
        
        nextPoints.push(newVal);
        setCurrentVal(newVal);
        return nextPoints;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [activeTab]);

  return (
    <section className="core-root" id="core-banking">
      <div className="glow-spot" style={{ bottom: '10%', right: '-5%', opacity: 0.6 }}></div>
      
      <div className="container core-container">
        <div className="core-left">
          <h2 className="section-title">
            Cloud-based <br />
            <span className="gradient-text">core banking</span>
          </h2>
          
          <p className="section-subtitle">
            Say goodbye to legacy mainframes. N7 core banking operates on a modern, distributed ledger architecture that scales instantly with zero downtime.
          </p>
          
          <div className="core-bullets">
            <div className="core-bullet-item">
              <CheckCircle className="bullet-icon" size={22} />
              <div>
                <h4>API-First Architecture</h4>
                <p>Deploy integrations and banking workflows in minutes with REST and GraphQL APIs.</p>
              </div>
            </div>
            
            <div className="core-bullet-item">
              <Zap className="bullet-icon" size={22} />
              <div>
                <h4>Real-Time Ledger</h4>
                <p>Enjoy double-entry ledger bookkeeping with atomic updates and instant audits.</p>
              </div>
            </div>
            
            <div className="core-bullet-item">
              <Cpu className="bullet-icon" size={22} />
              <div>
                <h4>Zero-Trust Security</h4>
                <p>Protect financial ledgers with hardware security modules (HSM) and encryption.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="core-right">
          <div className="dashboard-mockup glass-card cyan-glow">
            <div className="dashboard-header">
              <div className="status-indicator">
                <span className="status-dot"></span>
                <span>CB7 CORE INFRASTRUCTURE</span>
              </div>
              <div className="server-uptime">Uptime: 99.998%</div>
            </div>
            
            <div className="dashboard-metric-banner">
              <div>
                <span className="banner-label">
                  {activeTab === 'requests' ? 'THROUGHPUT' : activeTab === 'latency' ? 'LATENCY' : 'HEALTH'}
                </span>
                <h3 className="banner-value">
                  {currentVal}
                  {activeTab === 'requests' ? ' req/s' : activeTab === 'latency' ? ' ms' : '%'}
                </h3>
              </div>
              
              <div className="dashboard-tabs">
                <button 
                  className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
                  onClick={() => setActiveTab('requests')}
                >
                  Requests
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'latency' ? 'active' : ''}`}
                  onClick={() => setActiveTab('latency')}
                >
                  Latency
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'nodes' ? 'active' : ''}`}
                  onClick={() => setActiveTab('nodes')}
                >
                  Nodes
                </button>
              </div>
            </div>

            {/* Sparkline Canvas Chart */}
            <div className="chart-container">
              <div className="chart-grid-lines">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <svg className="sparkline" viewBox="0 0 400 120">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                
                {/* Area under line */}
                <path 
                  d={`M 0 120 
                     ${dataPoints.map((val, idx) => `L ${idx * 44.4} ${120 - val * 1.1}`).join(' ')} 
                     L 400 120 Z`}
                  fill="url(#chartGradient)"
                />

                {/* Sparkline path */}
                <path 
                  d={dataPoints.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${idx * 44.4} ${120 - val * 1.1}`).join(' ')}
                  fill="none"
                  stroke="var(--accent-cyan)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Glowing endpoint */}
                <circle 
                  cx={9 * 44.4} 
                  cy={120 - dataPoints[9] * 1.1} 
                  r="5" 
                  fill="#ffffff" 
                  stroke="var(--accent-cyan)" 
                  strokeWidth="2"
                  className="pulsing-circle"
                />
              </svg>
            </div>

            <div className="server-nodes-grid">
              <div className="node-item">
                <Database size={16} />
                <span>DB-US-EAST</span>
                <span className="node-status active">ONLINE</span>
              </div>
              <div className="node-item">
                <Database size={16} />
                <span>DB-EU-WEST</span>
                <span className="node-status active">ONLINE</span>
              </div>
              <div className="node-item">
                <Database size={16} />
                <span>DB-AP-SOUTH</span>
                <span className="node-status active">ONLINE</span>
              </div>
              <div className="node-item">
                <Database size={16} />
                <span>DB-US-WEST</span>
                <span className="node-status maintenance">ALERT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .core-root {
          position: relative;
          padding: 100px 0;
          border-bottom: 1px solid var(--border-color);
        }

        .core-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .core-left {
          text-align: left;
        }

        .section-title {
          font-size: 48px;
          line-height: 1.15;
          margin-bottom: 20px;
        }

        .section-subtitle {
          font-size: 16px;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 500px;
        }

        .core-bullets {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .core-bullet-item {
          display: flex;
          gap: 16px;
        }

        .bullet-icon {
          color: var(--accent-cyan);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .core-bullet-item h4 {
          font-family: var(--font-heading);
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .core-bullet-item p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Core Right Side - Server Dashboard Mockup */
        .core-right {
          display: flex;
          justify-content: center;
        }

        .dashboard-mockup {
          width: 100%;
          max-width: 480px;
          padding: 24px;
          background: rgba(16, 18, 22, 0.8);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 16px;
          margin-bottom: 20px;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--accent-emerald);
          box-shadow: 0 0 10px var(--accent-emerald);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .dashboard-metric-banner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .banner-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: 0.1em;
        }

        .banner-value {
          font-family: var(--font-heading);
          font-size: 28px;
          font-weight: 800;
          color: var(--text-primary);
        }

        .dashboard-tabs {
          display: flex;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-radius: 8px;
          gap: 4px;
        }

        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 6px 12px;
          font-family: var(--font-heading);
          font-size: 12px;
          font-weight: 600;
          border-radius: 6px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--text-primary);
        }

        .tab-btn.active {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          box-shadow: var(--shadow-sm);
        }

        /* Sparkline styling */
        .chart-container {
          position: relative;
          height: 120px;
          margin-bottom: 28px;
          overflow: hidden;
        }

        .chart-grid-lines {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          pointer-events: none;
        }

        .chart-grid-lines span {
          width: 100%;
          border-top: 1px dashed rgba(255, 255, 255, 0.03);
        }

        .sparkline {
          width: 100%;
          height: 100%;
          position: relative;
          z-index: 1;
        }

        .pulsing-circle {
          transform-origin: center;
          animation: pulseCircle 1.5s infinite;
        }

        @keyframes pulseCircle {
          0% { r: 4; opacity: 1; }
          100% { r: 10; opacity: 0; }
        }

        /* Server Nodes Grid */
        .server-nodes-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 20px;
        }

        .node-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .node-status {
          margin-left: auto;
          font-weight: 700;
          font-size: 9px;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .node-status.active {
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-emerald);
        }

        .node-status.maintenance {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        @media (max-width: 1024px) {
          .core-container {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }
      `}</style>
    </section>
  );
}
