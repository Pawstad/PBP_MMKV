import { createUserWithEmailAndPassword, signOut as fbSignOut, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { createMMKV } from 'react-native-mmkv';
import { auth, db } from '../lib/firebase';

const storage = createMMKV({ id: 'auth' });
const USER_KEY = 'user';

export async function signIn(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    
    // Fetch user data from Firestore
    const userDocRef = doc(db, 'Mahasiswa', cred.user.uid);
    const userDoc = await getDoc(userDocRef);
    
    let userData;
    if (userDoc.exists()) {
        const data = userDoc.data();
        userData = { 
            uid: cred.user.uid, 
            email: cred.user.email ?? null,
            nama: data.nama,
            nim: data.nim,
            jurusan: data.jurusan, 
        };
    } else {
        userData = { uid: cred.user.uid, email: cred.user.email ?? null };
    }
    
    storage.set(USER_KEY, JSON.stringify(userData));
    return userData;
}

export async function signUp(email: string, password: string, additionalData?: any) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    
    // Create user document in Firestore
    const userDocRef = doc(db, '1', cred.user.uid);
    const userData = {
        email: cred.user.email,
        ...additionalData, // nama, prodi, etc.
        createdAt: new Date().toISOString()
    };
    
    await setDoc(userDocRef, userData);
    
    const user = { uid: cred.user.uid, email: cred.user.email ?? null, ...userData };
    storage.set(USER_KEY, JSON.stringify(user));
    return user;
}

export async function signOut() {
    await fbSignOut(auth);
    storage.remove(USER_KEY);
}

export function getStoredUser(): any | null {
    const raw = storage.getString(USER_KEY);
    return raw ? JSON.parse(raw) : null;
}