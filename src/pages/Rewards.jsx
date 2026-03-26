import { Coins, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Rewards.css';

export default function Rewards() {
  const { user, redeemTokens } = useAuth();
  
  const history = user?.rewardHistory || [];
  
  const handleRedeem = () => {
    if (user?.tokens < 100) {
      alert("You need at least 100 tokens to redeem.");
      return;
    }
    const success = redeemTokens(100);
    if (success) {
      alert("Successfully redeemed 100 tokens!");
    } else {
      alert("Error redeeming tokens.");
    }
  };
  return (
    <div className="page-container">
      <h2 className="page-title text-gradient">Your Rewards</h2>
      
      <div className="balance-card glass">
        <span className="balance-label">Total Flex Tokens</span>
        <div className="balance-amount">
          <Coins size={36} color="#f9ce34" />
          <span>{user?.tokens || 0}</span>
        </div>
        <button className="redeem-btn" onClick={handleRedeem}>Redeem Tokens</button>
      </div>

      <div className="stats-container">
        <div className="stat-box">
          <Activity size={20} color="#ee2a7b" />
          <span className="stat-value">24</span>
          <span className="stat-name">Link Clicks</span>
        </div>
        <div className="stat-box">
          <Coins size={20} color="#28a745" />
          <span className="stat-value">3</span>
          <span className="stat-name">Purchases</span>
        </div>
      </div>

      <div className="history-section">
        <h3 className="section-title">Recent Activity</h3>
        <div className="history-list">
          {history.length > 0 ? (
            history.map(item => (
              <div key={item.id} className="history-item">
                <div className="history-details">
                  <p className="history-action">{item.action}</p>
                  <p className="history-date">{item.date}</p>
                </div>
                <div className={`history-tokens ${item.tokens.startsWith('+') ? 'amount-positive' : ''}`}>
                  {item.tokens}
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">No activity yet. Start sharing links!</div>
          )}
        </div>
      </div>
    </div>
  );
}
