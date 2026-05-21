import { doc, setDoc, getDoc, updateDoc, increment, collection, getDocs, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { isInstitutionalEmail } from "../utils/userUtils";

/**
 * Creates a new user profile in Firestore.
 */
export const createUserProfile = async (user, additionalData = {}) => {
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const { email, displayName, photoURL } = user;
    const createdAt = new Date();
    const verifiedBadge = isInstitutionalEmail(email || "");

    try {
      await setDoc(userRef, {
        displayName: displayName || (email ? email.split('@')[0] : 'New Learner'),
        email,
        photoURL: photoURL || null,
        createdAt,
        isVerified: verifiedBadge,
        credits: 100,
        streak: 0,
        rating: 5.0,
        level: 'JR',
        sessionsCompleted: 0,
        role: additionalData.role || "user",
        ...additionalData
      });
    } catch (error) {
      console.error("Error creating user profile", error.message);
    }
  }

  return userRef;
};

/**
 * Updates user credits.
 */
export const updateUserCredits = async (uid, amount) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    credits: increment(amount)
  });
};

/**
 * Updates user focus time and adds rewards.
 */
export const addFocusTime = async (uid, minutes, creditsReward = 0) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    totalFocusMinutes: increment(minutes),
    credits: increment(creditsReward)
  });
};

/**
 * Fetches user profile.
 */
export const getUserProfile = async (uid) => {
  if (!uid) return null;
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);
  return snapshot.exists() ? { uid, ...snapshot.data() } : null;
};

/**
 * Fetches all user profiles.
 */
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "users"));
    return querySnapshot.docs.map(doc => ({
      uid: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching all users:", error);
    return [];
  }
};

/**
 * Deletes user profile document.
 */
export const deleteUserProfile = async (uid) => {
  if (!uid) return;
  const userRef = doc(db, "users", uid);
  await deleteDoc(userRef);
};

