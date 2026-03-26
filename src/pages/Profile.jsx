import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import { Settings, LogOut, Grid, Bookmark, Trash2 } from 'lucide-react';
import './Profile.css';
import './Pages.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const { posts, deletePost } = usePosts();

  const userPosts = posts.filter(p => p.username === user?.username || p.authorId === user?.id);

  return (
    <div className="page-container profile-page">
      <div className="profile-header">
        <h2 className="profile-username">{user?.username || 'user'}</h2>
        <div style={{display: 'flex', gap: '15px'}}>
          <Settings size={24} className="settings-btn" />
          <LogOut size={24} className="settings-btn" style={{color: '#ff4d4d'}} onClick={logout} />
        </div>
      </div>

      <div className="profile-info">
        <img src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150"} alt="Avatar" className="profile-avatar" />
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-count">{userPosts.length}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-count">{user?.followers || 0}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-item">
            <span className="stat-count">{user?.following || 0}</span>
            <span className="stat-label">Following</span>
          </div>
        </div>
      </div>

      <div className="profile-bio">
        <strong>Alex Rivera</strong>
        <p>Curating the best minimalist accessories ✨</p>
        <p>Fashion | Watches | Chains</p>
        <a href="https://amazon.com" target="_blank" rel="noreferrer" className="bio-link">amazon.to/alex</a>
      </div>

      <div className="profile-actions">
         <button className="edit-profile-btn" onClick={() => alert("Edit Profile modal coming soon!")}>Edit Profile</button>
         <button className="share-profile-btn" onClick={() => {
           navigator.clipboard.writeText(`https://flexit.app/${user?.username}`);
           alert("Profile link copied!");
         }}>Share Profile</button>
      </div>

      <div className="profile-tabs">
        <div className="tab active"><Grid size={24} /></div>
        <div className="tab"><Bookmark size={24} /></div>
      </div>

      <div className="profile-grid">
        {userPosts.length > 0 ? (
          userPosts.map((post) => (
            <div key={post.id} className="grid-item">
              <img src={post.image} alt="User Post" loading="lazy" />
              <button 
                className="delete-post-btn"
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this flex?")) {
                    deletePost(post.id, post.image);
                  }
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        ) : (
          <div style={{gridColumn: '1 / -1', padding: '20px', textAlign: 'center', color: 'var(--text-secondary)'}}>
            No posts yet. Start flexing!
          </div>
        )}
      </div>
    </div>
  );
}
