import { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../services/firebase';

const AuthContext = createContext();
const LOCAL_USER_KEY = 'alshaabi_local_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => !localStorage.getItem(LOCAL_USER_KEY));
  const [deviceMode, setDeviceMode] = useState(() => {
    return localStorage.getItem('alshaabi_device_mode') || 'mobile';
  });

  const changeDeviceMode = (mode) => {
    setDeviceMode(mode);
    localStorage.setItem('alshaabi_device_mode', mode);
  };

  const loginOffline = (name) => {
    const localProfile = {
      uid: 'local_owner',
      displayName: name?.trim() || 'مركز الشعبي',
      email: 'offline@alshaabi.local',
      isLocal: true,
    };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(localProfile));
    setUser(localProfile);
    setLoading(false);
  };

  const loginWithEmail = async (email, password) => {
    localStorage.removeItem(LOCAL_USER_KEY);
    await setPersistence(auth, browserLocalPersistence);
    await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const registerWithEmail = async (name, email, password) => {
    localStorage.removeItem(LOCAL_USER_KEY);
    await setPersistence(auth, browserLocalPersistence);
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (name?.trim()) {
      await updateProfile(cred.user, { displayName: name.trim() });
    }
    await setDoc(
      doc(db, 'users', cred.user.uid),
      {
        uid: cred.user.uid,
        name: name?.trim() || 'مستخدم',
        email: cred.user.email,
        lastLogin: serverTimestamp(),
      },
      { merge: true }
    );
  };

  const loginWithGoogle = async () => {
    localStorage.removeItem(LOCAL_USER_KEY);
    await setPersistence(auth, browserLocalPersistence);
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    localStorage.removeItem(LOCAL_USER_KEY);
    setUser(null);
    try {
      await signOut(auth);
    } catch {}
  };

  useEffect(() => {
    setPersistence(auth, browserLocalPersistence).catch(() => {});

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
        try {
          await setDoc(
            doc(db, 'users', currentUser.uid),
            {
              uid: currentUser.uid,
              name: currentUser.displayName || 'مستخدم',
              email: currentUser.email,
              photoURL: currentUser.photoURL || '',
              lastLogin: serverTimestamp(),
            },
            { merge: true }
          );
        } catch {}
      } else {
        const savedLocal = localStorage.getItem(LOCAL_USER_KEY);
        if (!savedLocal) {
          setUser(null);
        }
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        deviceMode,
        changeDeviceMode,
        loginOffline,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
