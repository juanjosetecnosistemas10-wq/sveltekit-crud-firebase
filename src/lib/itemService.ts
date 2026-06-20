import { db } from "$lib/firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from "firebase/firestore";
import type { Item } from "$lib/types";
import type { DocumentSnapshot, QueryDocumentSnapshot } from "firebase/firestore";

const COLLECTION = "items";

function docToItem(doc: DocumentSnapshot | QueryDocumentSnapshot): Item {
  const data = doc.data()!;
  return {
    id: doc.id,
    name: data.name,
    description: data.description,
    createdAt: data.createdAt?.toDate() ?? new Date(),
  };
}

export async function getItems(): Promise<Item[]> {
  const snapshot = await getDocs(collection(db, COLLECTION));
  return snapshot.docs.map(docToItem);
}

export async function getItem(id: string): Promise<Item | null> {
  const snap = await getDoc(doc(db, COLLECTION, id));
  if (!snap.exists()) return null;
  return docToItem(snap);
}

export async function createItem(item: Omit<Item, "id" | "createdAt">): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...item,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function updateItem(id: string, data: Partial<Omit<Item, "id" | "createdAt">>): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), data);
}

export async function deleteItem(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
