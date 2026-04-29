import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  type User,
  type NextOrObserver,
} from 'firebase/auth';
import { auth } from './firebase.js';
import { createUserProfile } from './firestore.js';

const EMAIL_STORAGE_KEY = 'watermelon_email_for_sign_in';

const actionCodeSettings = {
  url: window.location.origin + '/verify/',
  handleCodeInApp: true,
};

export async function sendSignInLink(email: string): Promise<void> {
  await sendSignInLinkToEmail(auth, email, actionCodeSettings);
  window.localStorage.setItem(EMAIL_STORAGE_KEY, email);
}

export async function completeSignIn(): Promise<User | null> {
  if (!isSignInWithEmailLink(auth, window.location.href)) {
    return null;
  }
  let email = window.localStorage.getItem(EMAIL_STORAGE_KEY);
  if (!email) {
    email = window.prompt('Please provide your email for confirmation');
  }
  if (!email) {
    return null;
  }
  const result = await signInWithEmailLink(auth, email, window.location.href);
  window.localStorage.removeItem(EMAIL_STORAGE_KEY);
  // Attempt profile creation immediately. This may fail due to a timing edge case
  // (Firestore credential propagation) — the onAuthStateChanged handler in app-shell
  // also calls createUserProfile as a reliable fallback.
  createUserProfile(result.user.uid, result.user.email ?? '').catch(() => {});
  return result.user;
}

export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

export function onAuthStateChanged(callback: NextOrObserver<User | null>) {
  return firebaseOnAuthStateChanged(auth, callback);
}
