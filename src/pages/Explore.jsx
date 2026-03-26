import { Search as SearchIcon } from 'lucide-react';
import './Pages.css';
import './Explore.css';

const EXPLORE_POSTS = [
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400',
  'https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?auto=format&fit=crop&w=400',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400',
  'https://images.unsplash.com/photo-1512496015851-a1cfb38f4803?auto=format&fit=crop&w=400',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400',
];

export default function Explore() {
  return (
    <div className="page-container">
      <div className="search-bar">
        <SearchIcon size={20} className="search-icon" />
        <input type="text" placeholder="Search profiles, accessories..." />
      </div>

      <div className="explore-grid">
        {EXPLORE_POSTS.map((url, index) => (
          <div key={index} className="explore-item">
            <img src={url} alt={`Explore ${index}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
