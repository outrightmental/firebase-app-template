import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase.js';

/* ------------------------------------------------------------------ */
/*  User Profile                                                       */
/* ------------------------------------------------------------------ */

export interface UserProfile {
  email: string;
  admin: boolean;
  createdAt: unknown;
  lastLoginAt: unknown;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function createUserProfile(uid: string, email: string): Promise<void> {
  const existing = await getUserProfile(uid);
  if (existing) {
    // Update last login only
    await setDoc(doc(db, 'users', uid), { lastLoginAt: serverTimestamp() }, { merge: true });
  } else {
    // Create new user record with admin defaulting to false
    await setDoc(doc(db, 'users', uid), {
      email,
      admin: false,
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    });
  }
}

/* ------------------------------------------------------------------ */
/*  Admin helpers                                                      */
/* ------------------------------------------------------------------ */

export async function isAdmin(uid: string): Promise<boolean> {
  const profile = await getUserProfile(uid);
  return profile?.admin === true;
}
