import { createContext, useState, useContext, useEffect } from 'react';
import { db, storage } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, arrayRemove, arrayUnion, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { useAuth } from './AuthContext';

const PostContext = createContext();

export function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();
  
  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
    });
    return unsubscribe;
  }, []);

  const createPost = async (caption, file, amazonLink) => {
    if (!user) return;
    
    // Default image if no file is uploaded
    let imageUrl = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800'; 
    
    if (file) {
      try {
        const storageRef = ref(storage, `posts/${user.id}_${Date.now()}_${file.name}`);
        const uploadTask = await uploadBytesResumable(storageRef, file);
        imageUrl = await getDownloadURL(uploadTask.ref);
      } catch (err) {
        console.error("Upload failed", err);
        alert("Image upload failed! Using a fallback image for now.");
      }
    }

    try {
      await addDoc(collection(db, 'posts'), {
        authorId: user.id, // Needed for dynamically awarding tokens!
        username: user.username || user.email,
        userAvatar: user.avatar || '',
        image: imageUrl,
        amazonLink: amazonLink || 'https://amazon.com',
        likes: 0,
        likedBy: [],
        caption,
        timeAgo: 'Just now',
        timestamp: Date.now()
      });

      // Update user post count in Firestore
      const userRef = doc(db, 'users', user.id);
      await updateDoc(userRef, {
        posts: (user.posts || 0) + 1
      });
    } catch (e) {
      console.error("Error adding post", e);
    }
  };

  const toggleLike = async (postId) => {
    if (!user) return;
    
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const hasLiked = post.likedBy && post.likedBy.includes(user.id);
    const postRef = doc(db, 'posts', postId);

    try {
      if (hasLiked) {
        await updateDoc(postRef, {
          likes: post.likes - 1,
          likedBy: arrayRemove(user.id)
        });
      } else {
        await updateDoc(postRef, {
          likes: post.likes + 1,
          likedBy: arrayUnion(user.id)
        });
      }
    } catch (e) {
      console.error("Error toggling like", e);
    }
  };

  const deletePost = async (postId, imageUrl) => {
    if (!user) return;
    try {
      // 1. Delete document from Firestore
      await deleteDoc(doc(db, 'posts', postId));

      // 2. Decrement user's post count
      const userRef = doc(db, 'users', user.id);
      await updateDoc(userRef, {
        posts: Math.max((user.posts || 1) - 1, 0)
      });

      // 3. Delete from Storage if it's an uploaded file (not the default Unsplash placeholder)
      if (imageUrl && !imageUrl.includes("unsplash.com")) {
        try {
          // Parse the exact storage path from the URL. 
          // An easier and safer native approach in modular SDK is creating ref from URL:
          const imageRef = ref(storage, imageUrl);
          await deleteObject(imageRef);
        } catch(storageErr) {
          console.error("Error deleting image from storage", storageErr);
        }
      }
    } catch (e) {
      console.error("Error deleting post", e);
    }
  };

  return (
    <PostContext.Provider value={{ posts, createPost, toggleLike, deletePost }}>
      {children}
    </PostContext.Provider>
  );
}

export const usePosts = () => useContext(PostContext);
