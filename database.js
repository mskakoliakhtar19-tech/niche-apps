import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { app } from "./firebase.js";

export const db = getFirestore(app);

// নতুন ডেটা সংরক্ষণ
export async function saveData(collectionName, data) {
  try {
    const docRef = await addDoc(
      collection(db, collectionName),
      {
        ...data,
        createdAt: serverTimestamp()
      }
    );

    return {
      success: true,
      id: docRef.id
    };
  } catch (error) {
    console.error("Save error:", error);
    return {
      success: false,
      message: error.message
    };
  }
}

// সব ডেটা সংগ্রহ
export async function getAllData(collectionName) {
  try {
    const snapshot = await getDocs(
      collection(db, collectionName)
    );

    return snapshot.docs.map(item => ({
      id: item.id,
      ...item.data()
    }));
  } catch (error) {
    console.error("Read error:", error);
    return [];
  }
}

// নির্দিষ্ট ID দিয়ে ডেটা সংগ্রহ
export async function getDataById(collectionName, id) {
  try {
    const document = await getDoc(
      doc(db, collectionName, id)
    );

    if (document.exists()) {
      return {
        id: document.id,
        ...document.data()
      };
    }

    return null;
  } catch (error) {
    console.error("Find error:", error);
    return null;
  }
}

// ডেটা আপডেট
export async function updateData(collectionName, id, data) {
  try {
    await updateDoc(
      doc(db, collectionName, id),
      data
    );

    return true;
  } catch (error) {
    console.error("Update error:", error);
    return false;
  }
}

// ডেটা ডিলিট
export async function deleteData(collectionName, id) {
  try {
    await deleteDoc(
      doc(db, collectionName, id)
    );

    return true;
  } catch (error) {
    console.error("Delete error:", error);
    return false;
  }
}

// নির্দিষ্ট শর্তে ডেটা খোঁজা
export async function searchData(collectionName, field, value) {
  try {
    const q = query(
      collection(db, collectionName),
      where(field, "==", value)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map(item => ({
      id: item.id,
      ...item.data()
    }));
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
}
