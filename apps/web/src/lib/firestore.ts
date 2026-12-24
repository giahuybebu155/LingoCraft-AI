import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { auth } from './firebase';

export const db = getFirestore(auth.app);
const host =
  import.meta.env.VITE_FIRESTORE_EMULATOR_HOST ??
  (import.meta.env.DEV && !import.meta.env.VITE_FIREBASE_CONFIG ? '127.0.0.1:8080' : undefined);
if (host) {
  const [address, port] = host.split(':');
  connectFirestoreEmulator(db, address, Number(port));
}
