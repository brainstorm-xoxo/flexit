import { createContext, useState, useContext, useEffect } from 'react';
import { auth, db } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const docRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUser({ id: firebaseUser.uid, ...docSnap.data() });
          } else {
            setUser({ id: firebaseUser.uid, email: firebaseUser.email, username: firebaseUser.displayName });
          }
        } catch (e) {
          console.error("Error fetching user data", e);
          setUser({ id: firebaseUser.uid, email: firebaseUser.email });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const signup = async (username, email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      await updateProfile(firebaseUser, { displayName: username });

      const newUser = {
        username,
        email,
        avatar: 'https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&w=150',
        followers: 0,
        following: 0,
        posts: 0,
        tokens: 0,
        rewardHistory: [],
        createdAt: Date.now()
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
      setUser({ id: firebaseUser.uid, ...newUser });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const addTokens = async (userId, amount, actionDesc) => {
    try {
      if (!userId) return;
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const uData = docSnap.data();
        const newHistory = [
          { id: Date.now().toString(), action: actionDesc, tokens: `+${amount}`, date: new Date().toLocaleString() },
          ...(uData.rewardHistory || [])
        ];
        await updateDoc(docRef, {
          tokens: (uData.tokens || 0) + amount,
          rewardHistory: newHistory
        });
        
        if (user && user.id === userId) {
          setUser(prev => ({ ...prev, tokens: (prev.tokens || 0) + amount, rewardHistory: newHistory }));
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const redeemTokens = async (amount) => {
    if (!user || user.tokens < amount) return false;
    try {
      const docRef = doc(db, 'users', user.id);
      const newHistory = [
        { id: Date.now().toString(), action: 'Redeemed Tokens', tokens: `-${amount}`, date: new Date().toLocaleString() },
        ...(user.rewardHistory || [])
      ];
      await updateDoc(docRef, {
        tokens: user.tokens - amount,
        rewardHistory: newHistory
      });
      setUser(prev => ({ ...prev, tokens: prev.tokens - amount, rewardHistory: newHistory }));
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, addTokens, redeemTokens, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
