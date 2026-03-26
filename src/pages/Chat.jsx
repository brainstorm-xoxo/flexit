import { ArrowLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Chat.css';
import './Pages.css';

const CHATS = [
  { id: 1, name: 'hype_beast101', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150', lastMessage: 'Yoo where did you get those?', time: '2m', unread: true },
  { id: 2, name: 'sarah_jewels', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150', lastMessage: 'Thanks for the link!', time: '1h', unread: false },
  { id: 3, name: 'david_watches', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150', lastMessage: 'Sent an attachment.', time: '5h', unread: false },
];

export default function Chat() {
  const navigate = useNavigate();

  return (
    <div className="page-container chat-page">
      <div className="chat-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={28} />
        </button>
        <span className="chat-title">Messages</span>
        <div style={{width: 28}}></div>
      </div>

      <div className="search-bar chat-search">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search messages..." />
      </div>

      <div className="chat-list">
        {CHATS.map(chat => (
          <div key={chat.id} className="chat-preview">
            <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
            <div className="chat-info">
              <span className={`chat-name ${chat.unread ? 'unread-name' : ''}`}>{chat.name}</span>
              <span className={`chat-last-msg ${chat.unread ? 'unread-msg' : ''}`}>
                {chat.lastMessage} · {chat.time}
              </span>
            </div>
            {chat.unread && <div className="unread-dot"></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
