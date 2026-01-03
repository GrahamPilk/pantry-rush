// services/authService.ts
// Firebase authentication operations

import {
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    signInWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { auth, db } from '../firebase.config';

// Helper to convert username to email format
// Since Firebase Auth requires email, we'll use username@pantry-rush.app as email
const usernameToEmail = (username: string): string => {
  return `${username.toLowerCase()}@pantry-rush.app`;
};

// Check if username is already taken
export const isUsernameAvailable = async (username: string): Promise<boolean> => {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('username', '==', username.toLowerCase()));
  const querySnapshot = await getDocs(q);
  return querySnapshot.empty;
};

// Sign up new user
export const signUp = async (username: string, password: string): Promise<void> => {
  // Validate username
  if (username.length < 3 || username.length > 15) {
    throw new Error('Username must be between 3 and 15 characters');
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    throw new Error('Username can only contain letters, numbers, and underscores');
  }

  // Check if username is available
  const available = await isUsernameAvailable(username);
  if (!available) {
    throw new Error('Username is already taken');
  }

  // Create auth user with email format
  const email = usernameToEmail(username);
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Update display name to username
  await updateProfile(user, {
    displayName: username
  });

  // Create user document in Firestore
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    username: username.toLowerCase(),
    displayName: username,
    createdAt: new Date().toISOString(),
    friendIds: [],
    stats: {
      gamesPlayed: 0,
      gamesWon: 0,
      winRate: 0,
      favoriteCharacter: null,
      totalRecipesCompleted: 0,
      disconnectionRate: 0
    }
  });
};

// Sign in existing user
export const signIn = async (username: string, password: string): Promise<void> => {
  const email = usernameToEmail(username);
  await signInWithEmailAndPassword(auth, email, password);
};

// Sign out user
export const signOut = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

// Get user profile by UID
export const getUserProfile = async (uid: string) => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    throw new Error('User profile not found');
  }
};