import Post from '../components/Post';
import { usePosts } from '../context/PostContext';

export default function Feed() {
  const { posts } = usePosts();

  return (
    <div className="feed-page" style={{ paddingBottom: '20px', animation: 'fadeIn 0.4s ease forwards', opacity: 0 }}>
      {posts.map(post => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
