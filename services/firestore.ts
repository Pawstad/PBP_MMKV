import { db } from '../lib/firebase';
import { addDoc, collection, getDocs, orderBy, query, Timestamp, where } from 'firebase/firestore';

const MAHASISWA_COLL = 'Mahasiswa';

export async function addMahasiswa(data: { nama: string; nim: string; jurusan?: string }) {
    const colRef = collection(db, MAHASISWA_COLL);
    const docRef = await addDoc(colRef, { ...data, createdAt: Timestamp.fromDate(new Date()) });
    return docRef.id;
}

export async function fetchMahasiswaList() {
    const q = query(collection(db, MAHASISWA_COLL), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
}

export async function fetchMahasiswaByUid(uid: string) {
    // try query by 'uid' field (works if documents store uid inside)
    const q = query(collection(db, 'Mahasiswa'), where('uid', '==', uid));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const doc = snap.docs[0];
    return { id: doc.id, ...(doc.data() as any) };
}