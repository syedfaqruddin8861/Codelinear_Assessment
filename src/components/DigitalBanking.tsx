import React, { useState } from 'react';
import { Send, Plus, ArrowUpRight, ArrowDownLeft, Landmark, Check } from 'lucide-react';

interface Transaction {
  id: string;
  name: string;
  type: 'in' | 'out';
  amount: number;
  date: string;
  category: string;
}

export default function DigitalBanking() {
  const [balance, setBalance] = useState(48250.00);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', name: 'Stripe Payout', type: 'in', amount: 3500.00, date: 'Today, 2:15 PM', category: 'Income' },
    { id: '2', name: 'Figma Subscription', type: 'out', amount: 15.00, date: 'Yesterday, 8:00 AM', category: 'SaaS' },
    { id: '3', name: 'AWS Cloud Hosting', type: 'out', amount: 482.50, date: 'May 28', category: 'Infrastructure' },
    { id: '4', name: 'Netflix Premium', type: 'out', amount: 20.00, date: 'May 25', category: 'Entertainment' }
  ]);

  // Form states for Transfer
  const [showTransfer, setShowTransfer] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [amountInput, setAmountInput] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amountInput);
    if (!recipient || isNaN(amt) || amt <= 0 || amt > balance) return;

    // Deduct balance
    setBalance(prev => prev - amt);
    
    // Add transaction
    const newTx: Transaction = {
      id: Math.random().toString(),
      name: recipient,
      type: 'out',
      amount: amt,
      date: 'Just now',
      category: 'Transfer'
    };

    setTransactions(prev => [newTx, ...prev]);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setShowTransfer(false);
      setRecipient('');
      setAmountInput('');
    }, 2000);
  };

  return (
    <section className="digital-root" id="digital">
      <div className="glow-spot" style={{ top: '20%', left: '-5%', opacity: 0.7 }}></div>
      
      <div className="container digital-container">
        <div className="digital-left">
          <div className="phone-outer-frame">
            <div className="phone-screen">
              {/* Phone Status Bar */}
              <div className="phone-status-bar">
                <span className="phone-time">12:30</span>
                <div className="phone-status-icons">
                  <span>5G</span>
                  <div className="phone-battery"></div>
                </div>
              </div>

              {/* Mini App Header */}
              <div className="app-header">
                <div>
                  <div className="app-greeting">Welcome back,</div>
                  <h4 className="app-username">Alexander D.</h4>
                </div>
                <div className="app-avatar">AD</div>
              </div>

              {/* App Balance Card */}
              <div className="app-balance-card">
                <div className="app-balance-label">TOTAL BALANCE</div>
                <h3 className="app-balance-val">
                  ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
                <div className="app-card-number">•••• •••• •••• 9921</div>
              </div>

              {/* Quick Actions */}
              <div className="app-actions">
                <button 
                  className={`app-action-btn ${showTransfer ? 'active' : ''}`}
                  onClick={() => setShowTransfer(true)}
                >
                  <div className="action-btn-circle">
                    <Send size={18} />
                  </div>
                  <span>Transfer</span>
                </button>
                <button className="app-action-btn" onClick={() => setBalance(prev => prev + 500)}>
                  <div className="action-btn-circle">
                    <Plus size={18} />
                  </div>
                  <span>Quick Deposit</span>
                </button>
                <button className="app-action-btn">
                  <div className="action-btn-circle">
                    <Landmark size={18} />
                  </div>
                  <span>Invest</span>
                </button>
              </div>

              {/* Conditional Transfer Form inside screen */}
              {showTransfer && (
                <div className="transfer-overlay">
                  <div className="transfer-modal">
                    {isSuccess ? (
                      <div className="transfer-success">
                        <div className="success-checkmark">
                          <Check size={28} />
                        </div>
                        <h4>Transfer Complete!</h4>
                        <p>Funds successfully sent to {recipient}</p>
                      </div>
                    ) : (
                      <form onSubmit={handleTransfer}>
                        <div className="form-header">
                          <h5>New Transfer</h5>
                          <button type="button" className="close-form" onClick={() => setShowTransfer(false)}>×</button>
                        </div>
                        
                        <div className="form-group">
                          <label>Recipient Name</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Jane Doe"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                            required
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>Amount ($)</label>
                          <input 
                            type="number" 
                            placeholder="0.00"
                            min="1"
                            max={balance}
                            value={amountInput}
                            onChange={(e) => setAmountInput(e.target.value)}
                            required
                          />
                        </div>
                        
                        <button type="submit" className="btn btn-primary form-submit-btn">
                          Confirm Send
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}

              {/* Transactions Title */}
              <div className="app-section-header">
                <h5>Recent Transactions</h5>
                <span className="view-all">View all</span>
              </div>

              {/* App Transactions Feed */}
              <div className="app-transactions-list">
                {transactions.map((tx) => (
                  <div key={tx.id} className="app-tx-item">
                    <div className={`tx-icon-wrapper ${tx.type}`}>
                      {tx.type === 'in' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div className="tx-details">
                      <div className="tx-name">{tx.name}</div>
                      <div className="tx-date">{tx.date}</div>
                    </div>
                    <div className={`tx-amount ${tx.type}`}>
                      {tx.type === 'in' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="digital-right">
          <h2 className="section-title">
            Digital banking <br />
            <span className="gradient-text">out of the box</span>
          </h2>
          
          <p className="section-subtitle">
            Provide clients with an unparalleled mobile banking experience. The N7 white-label mobile app features state-of-the-art UI/UX, biometric access, and integrated payment gateways.
          </p>

          <div className="interactive-promo-box glass-card">
            <h4>💡 Try the Interactive Mockup!</h4>
            <p>
              Use the simulated phone interface on the left to test live account flows. Click <strong>Transfer</strong> to send custom funds, or click <strong>Quick Deposit</strong> to add funds instantly!
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .digital-root {
          padding: 100px 0;
          border-bottom: 1px solid var(--border-color);
          position: relative;
        }

        .digital-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .digital-right {
          text-align: left;
        }

        .interactive-promo-box {
          margin-top: 36px;
          border-left: 3px solid var(--accent-cyan);
          padding: 24px;
        }

        .interactive-promo-box h4 {
          margin-bottom: 8px;
          font-size: 18px;
        }

        .interactive-promo-box p {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Phone Frame CSS */
        .digital-left {
          display: flex;
          justify-content: center;
        }

        .phone-outer-frame {
          width: 320px;
          height: 640px;
          background: #1e293b;
          border-radius: 40px;
          padding: 12px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 40px rgba(0, 242, 254, 0.1);
          border: 4px solid #334155;
          position: relative;
        }

        .phone-outer-frame::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 24px;
          background: #334155;
          border-bottom-left-radius: 16px;
          border-bottom-right-radius: 16px;
          z-index: 10;
        }

        .phone-screen {
          width: 100%;
          height: 100%;
          background: #0f172a;
          border-radius: 30px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding: 32px 16px 16px;
          position: relative;
          color: #ffffff;
        }

        .phone-status-bar {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 600;
          opacity: 0.8;
          margin-bottom: 16px;
        }

        .phone-status-icons {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .phone-battery {
          width: 16px;
          height: 9px;
          border: 1px solid #ffffff;
          border-radius: 2px;
          position: relative;
        }

        .phone-battery::after {
          content: '';
          position: absolute;
          top: 1px;
          left: 1px;
          bottom: 1px;
          right: 3px;
          background: #ffffff;
        }

        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          text-align: left;
        }

        .app-greeting {
          font-size: 11px;
          color: #94a3b8;
        }

        .app-username {
          font-size: 16px;
          font-family: var(--font-heading);
          font-weight: 700;
        }

        .app-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--gradient-primary);
          color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
        }

        .app-balance-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          text-align: left;
          margin-bottom: 20px;
        }

        .app-balance-label {
          font-size: 9px;
          letter-spacing: 1px;
          color: #94a3b8;
          font-weight: 700;
        }

        .app-balance-val {
          font-family: var(--font-heading);
          font-size: 26px;
          font-weight: 800;
          margin-top: 4px;
        }

        .app-card-number {
          font-family: monospace;
          font-size: 11px;
          opacity: 0.5;
          margin-top: 12px;
          letter-spacing: 1px;
        }

        .app-actions {
          display: flex;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .app-action-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: transparent;
          border: none;
          color: #ffffff;
          gap: 6px;
          cursor: pointer;
        }

        .action-btn-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .app-action-btn:hover .action-btn-circle {
          background: #334155;
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .app-action-btn.active .action-btn-circle {
          background: var(--accent-cyan);
          color: var(--bg-primary);
          box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
        }

        .app-action-btn span {
          font-size: 10px;
          font-weight: 600;
          color: #94a3b8;
        }

        .app-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .app-section-header h5 {
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 700;
        }

        .view-all {
          font-size: 11px;
          color: var(--accent-cyan);
          cursor: pointer;
        }

        .app-transactions-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-y: auto;
          flex: 1;
          padding-right: 2px;
        }

        .app-tx-item {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 10px;
          border-radius: 12px;
          text-align: left;
        }

        .tx-icon-wrapper {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tx-icon-wrapper.in {
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-emerald);
        }

        .tx-icon-wrapper.out {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .tx-details {
          flex: 1;
        }

        .tx-name {
          font-size: 12px;
          font-weight: 600;
        }

        .tx-date {
          font-size: 9px;
          color: #64748b;
          margin-top: 1px;
        }

        .tx-amount {
          font-size: 12px;
          font-weight: 700;
        }

        .tx-amount.in { color: var(--accent-emerald); }
        .tx-amount.out { color: #ffffff; }

        /* Transfer Overlay modal inside phone screen */
        .transfer-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 16px;
        }

        .transfer-modal {
          width: 100%;
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
          text-align: left;
        }

        .form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .form-header h5 {
          font-size: 14px;
          font-weight: 700;
        }

        .close-form {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 20px;
          cursor: pointer;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          font-size: 10px;
          color: #94a3b8;
          margin-bottom: 6px;
          font-weight: 600;
        }

        .form-group input {
          width: 100%;
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 8px 12px;
          color: #ffffff;
          font-size: 12px;
        }

        .form-group input:focus {
          outline: none;
          border-color: var(--accent-cyan);
        }

        .form-submit-btn {
          width: 100%;
          padding: 10px;
          font-size: 12px;
          border-radius: 8px;
          margin-top: 8px;
        }

        .transfer-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 20px 0;
        }

        .success-checkmark {
          width: 52px;
          height: 52px;
          background: rgba(16, 185, 129, 0.15);
          color: var(--accent-emerald);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .transfer-success h4 {
          font-size: 16px;
          margin-bottom: 6px;
        }

        .transfer-success p {
          font-size: 11px;
          color: #94a3b8;
        }

        @media (max-width: 1024px) {
          .digital-container {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          
          .digital-left {
            order: 2;
          }
        }
      `}</style>
    </section>
  );
}
