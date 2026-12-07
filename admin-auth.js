import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { auth } from "./firebase.js";
import { db } from "./database.js";

const ADMIN_USERNAME = "MD.Najmul";

// এখানে Firebase-এ তৈরি করা Admin Email বসাতে হবে।
const ADMIN_EMAIL = "YOUR_ADMIN_EMAIL";

export async function loginAdmin(username, password) {

  try {

    if (username !== ADMIN_USERNAME) {
      return {
        success: false,
        message: "Admin Username সঠিক নয়।"
      };
    }

    if (ADMIN_EMAIL === "YOUR_ADMIN_EMAIL") {
      return {
        success: false,
        message: "আগে Admin Email সেট করুন।"
      };
    }

    const credential = await signInWithEmailAndPassword(
      auth,
      ADMIN_EMAIL,
      password
    );

    const adminRef = doc(
      db,
      "admins",
      credential.user.uid
    );

    const adminSnapshot = await getDoc(adminRef);

    if (!adminSnapshot.exists()) {

      await auth.signOut();

      return {
        success: false,
        message: "আপনার Admin অনুমতি নেই।"
      };
    }

    return {
      success: true,
      user: credential.user
    };

  } catch (error) {

    console.error("Admin Login Error:", error);

    return {
      success: false,
      message: "লগইন ব্যর্থ হয়েছে। তথ্য পরীক্ষা করুন।"
    };
  }
}
