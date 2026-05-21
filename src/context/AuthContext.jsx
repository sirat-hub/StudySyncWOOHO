import { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  deleteUser
} from "firebase/auth";
import { auth } from "../firebase";
import { createUserProfile, getUserProfile, deleteUserProfile } from "../database/userDb";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function signup(email, password, displayName = "", role = "user") {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await createUserProfile(user, { displayName, role });
    return user;
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function signInWithGoogle() {
    const provider = new GoogleAuthProvider();
    const { user } = await signInWithPopup(auth, provider);
    await createUserProfile(user, { role: "user" });
    const profile = await getUserProfile(user.uid);
    setUserProfile(profile);
    return user;
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  async function deleteAccount() {
    const user = auth.currentUser;
    if (!user) throw new Error("No user is currently signed in.");
    const uid = user.uid;
    try {
      await deleteUser(user);
      await deleteUserProfile(uid);
      setUserProfile(null);
      setCurrentUser(null);
    } catch (error) {
      if (error.code === 'auth/requires-recent-login') {
        throw new Error("This action requires recent authentication. Please log out, sign back in, and try again.");
      }
      throw error;
    }
  }

  function logout() {
    setUserProfile(null);
    return signOut(auth);
  }

  function sendVerification(user = null) {
    const targetUser = user || auth.currentUser;
    if (targetUser) {
       return sendEmailVerification(targetUser);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        setCurrentUser(user);
        if (user) {
          const profile = await getUserProfile(user.uid);
          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    signInWithGoogle,
    resetPassword,
    deleteAccount,
    logout,
    sendVerification
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

