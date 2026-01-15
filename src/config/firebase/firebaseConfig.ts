'use client';
import { initializeApp } from 'firebase/app';
import { FacebookAuthProvider, getAuth, GoogleAuthProvider, onAuthStateChanged } from 'firebase/auth';
import { getAnalytics, isSupported, Analytics, logEvent, setUserId, setUserProperties } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();

let analyticsInstance: Analytics | null = null;

export const getFirebaseAnalytics = async (): Promise<Analytics | null> => {
  if (analyticsInstance) return analyticsInstance;
  if (typeof window === 'undefined') return null;
  if (!firebaseConfig.measurementId) return null;

  const supported = await isSupported().catch(() => false);
  if (!supported) return null;

  analyticsInstance = getAnalytics(app);
  return analyticsInstance;
};

let analyticsReadyPromise: Promise<Analytics | null> | null = null;

export const waitForAnalytics = (): Promise<Analytics | null> => {
  if (!analyticsReadyPromise) analyticsReadyPromise = getFirebaseAnalytics();
  return analyticsReadyPromise;
};

onAuthStateChanged(auth, async (user) => {
  const analytics = await waitForAnalytics();
  if (!analytics) return;
  setUserId(analytics, user?.uid ?? null);
});

export const setUserIdentity = async (opts: {
  userId: string | null;
  properties?: Record<string, string | number | boolean | null | undefined>;
}) => {
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;

  setUserId(analytics, opts.userId ?? null);

  if (opts.properties && Object.keys(opts.properties).length > 0) {
    const cleaned: Record<string, string | number | boolean> = {};
    for (const [key, value] of Object.entries(opts.properties)) {
      if (value === undefined || value === null) continue;
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        cleaned[key] = value;
      }
    }
    if (Object.keys(cleaned).length > 0) {
      setUserProperties(analytics, cleaned);
    }
  }
};

export const logFirebaseEvent = async (eventName: string, params?: Record<string, unknown>): Promise<void> => {
  const analytics = await getFirebaseAnalytics();
  if (!analytics) return;
  logEvent(analytics, eventName, params);
};
