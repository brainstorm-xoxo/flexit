import { Heart, MessageCircle, Send, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import './Post.css';

export default function Post({ post }) {
  const { addTokens, user } = useAuth();
  const { toggleLike } = usePosts();

  const handleBuy = () => {
    // Basic verification: user can't earn tokens from their own links
    const isOwner = user && (user.username === post.username || user.id === post.authorId);
    if (!isOwner) {
      addTokens(post.authorId, 50, `Purchase via affiliate link on: ${post.caption.substring(0, 15)}...`);
    } else {
      alert("You cannot earn tokens from your own links.");
    }
  };

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(post.amazonLink);
    alert('Amazon link copied to clipboard!');
  };

  const hasLiked = user ? post.likedBy.includes(user.id) : false;
  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user-info">
          <div className="avatar-wrapper">
             <img src={post.userAvatar} alt={post.username} className="user-avatar" />
          </div>
          <span className="username">{post.username}</span>
        </div>
        <button className="more-options-btn">•••</button>
      </div>
      
      <div className="post-image-container">
        <img src={post.image} alt="Accessory" className="post-image" />
      </div>

      <div className="post-actions">
        <div className="left-actions">
          <button className="action-btn" onClick={handleLike}>
            <Heart size={26} strokeWidth={hasLiked ? 0 : 1.5} fill={hasLiked ? 'var(--accent-color)' : 'none'} color={hasLiked ? 'var(--accent-color)' : 'currentColor'} />
          </button>
          <button className="action-btn"><MessageCircle size={26} strokeWidth={1.5} /></button>
          <button className="action-btn" onClick={handleShare}><Send size={26} strokeWidth={1.5} /></button>
        </div>
        <div className="right-actions">
          <a href={post.amazonLink} target="_blank" rel="noopener noreferrer" className="buy-btn" onClick={handleBuy}>
            <ShoppingBag size={18} strokeWidth={2} />
            <span>Buy Now</span>
          </a>
        </div>
      </div>

      <div className="post-content">
        <span className="likes-count">{post.likes} flexes</span>
        <div className="post-caption">
          <span className="username" style={{marginRight: '6px'}}>{post.username}</span>
          {post.caption}
        </div>
        <div className="post-time">{post.timeAgo}</div>
      </div>
    </div>
  );
}
