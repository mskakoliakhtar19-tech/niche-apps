import { auth, app } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  getCountFromServer,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);

async function getTotal(collectionName) {
  try {
    const result = await getCountFromServer(
      collection(db, collectionName)
    );

    return result.data().count;
  } catch (error) {
    console.error(collectionName, error);
    return "N/A";
  }
}

async function loadDashboard() {
  const [users, orders, products, bookings] =
    await Promise.all([
      getTotal("users"),
      getTotal("orders"),
      getTotal("products"),
      getTotal("bookings")
    ]);

  const elements = {
    users,
    orders,
    products,
    bookings
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }
  });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "admin-login.html";
    return;
  }

  try {
    const adminSnapshot = await getDoc(
      doc(db, "admins", user.uid)
    );

    if (
      !adminSnapshot.exists() ||
      adminSnapshot.data().active !== true
    ) {
      await signOut(auth);
      window.location.href = "admin-login.html";
      return;
    }

    await loadDashboard();

  } catch (error) {
    console.error("Admin verification error:", error);
    alert("Admin অনুমতি যাচাই করা যায়নি।");
  }
});

// Dashboard Refresh
document.addEventListener("DOMContentLoaded", () => {
  const refreshButton = document.getElementById("refreshButton");

  if (refreshButton) {
    refreshButton.addEventListener("click", loadDashboard);
  }
});
