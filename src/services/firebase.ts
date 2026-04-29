import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '',
};

if (import.meta.env.DEV) {
  const { apiKey, projectId, authDomain, storageBucket, messagingSenderId, appId } = firebaseConfig;
  const missing = Object.entries(firebaseConfig).filter(([, v]) => !v).map(([k]) => k);
  const mismatches: string[] = [];
  if (projectId && authDomain && !authDomain.startsWith(projectId))
    mismatches.push(`authDomain "${authDomain}" does not start with projectId "${projectId}"`);
  if (projectId && storageBucket && !storageBucket.startsWith(projectId))
    mismatches.push(`storageBucket "${storageBucket}" does not start with projectId "${projectId}"`);
  if (messagingSenderId && appId && !appId.includes(messagingSenderId))
    mismatches.push(`appId "${appId}" does not contain messagingSenderId "${messagingSenderId}"`);

  console.group('[watermelon] Firebase config (dev)');
  console.log('projectId:          ', projectId || '(empty)');
  console.log('apiKey:             ', apiKey ? `${apiKey.slice(0, 8)}…` : '(empty)');
  console.log('authDomain:         ', authDomain || '(empty)');
  console.log('storageBucket:      ', storageBucket || '(empty)');
  console.log('messagingSenderId:  ', messagingSenderId || '(empty)');
  console.log('appId:              ', appId || '(empty)');
  if (missing.length) console.error('Missing env vars:', missing.join(', '));
  if (mismatches.length) console.error('Cross-validation failures:', mismatches);
  if (!missing.length && !mismatches.length) console.log('✓ All values present and consistent');
  console.groupEnd();
}

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
