import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="app-header glass">
      <h1 className="logo text-gradient">Flexit</h1>
      <div className="header-actions" style={{ display: 'flex', gap: '15px' }}>
        <Sparkles size={24} strokeWidth={2} color="#f9ce34" className="sparkle-icon" />
        <Link to="/chat" className="chat-icon">
           <MessageCircle size={26} strokeWidth={1.5} color="var(--text-primary)" />
        </Link>
      </div>
    </header>
  );
}
