import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-analytics.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqqRWUp84zL1hl_wcC1H3_PIJ3df6LM5E",
  authDomain: "hotelbooking-23eea.firebaseapp.com",
  projectId: "hotelbooking-23eea",
  storageBucket: "hotelbooking-23eea.firebasestorage.app",
  messagingSenderId: "933711619657",
  appId: "1:933711619657:web:1adfd79315538cb7ae8198",
  measurementId: "G-5SB0LV6B4L"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

isSupported()
  .then((ok) => {
    if (ok) getAnalytics(app);
  })
  .catch(() => {});

// Core Firestore collections for the Athithi Hotel Booking platform
const COLLECTIONS = {
  hotels: { colName: "hotels", lsKey: "athithi_hotels_v2", idField: "id" },
  bookings: { colName: "bookings", lsKey: "athithi_bookings_v1", idField: "id" },
  reviews: { colName: "reviews", lsKey: "athithi_reviews_v1", idField: "id" },
  messages: { colName: "enquiries", lsKey: "athithi_contact_msgs_v1", idField: "id" },
  users: { colName: "users", lsKey: "athithi_users_v1", idField: "email" },
  staff: { colName: "staff", lsKey: "athithi_staff_v1", idField: "id" },
  coupons: { colName: "coupons", lsKey: "athithi_coupons_v1", idField: "id" },
  requests: { colName: "requests", lsKey: "athithi_requests_v1", idField: "id" },
  notifications: { colName: "notifications", lsKey: "athithi_notifications_v1", idField: "id" },
  tickets: { colName: "tickets", lsKey: "athithi_tickets_v1", idField: "id" }
};

let applyingRemote = false;

function sanitizeDocId(raw) {
  return String(raw || `doc-${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, "_");
}

function preparePayload(name, item) {
  const clean = JSON.parse(JSON.stringify({ ...item, updatedAt: new Date().toISOString() }));
  if (name === "users") delete clean.password;
  return clean;
}

async function syncCollection(name, items) {
  const cfg = COLLECTIONS[name];
  if (applyingRemote || !cfg || !Array.isArray(items)) return;
  try {
    const colRef = collection(db, cfg.colName);
    const existingSnap = await getDocs(colRef);
    const incomingIds = new Set();

    await Promise.all(
      items.map((item, idx) => {
        const docId = sanitizeDocId(item[cfg.idField] || `${name}-${idx}`);
        incomingIds.add(docId);
        return setDoc(doc(colRef, docId), preparePayload(name, item), { merge: true });
      })
    );

    // Remove docs that were deleted locally (e.g. deleted review)
    const deletes = [];
    existingSnap.forEach((d) => {
      if (!incomingIds.has(d.id)) deletes.push(deleteDoc(doc(colRef, d.id)));
    });
    if (deletes.length) await Promise.all(deletes);

    window.AthithiFirebase.connected = true;
    window.AthithiFirebase.lastError = null;
  } catch (err) {
    window.AthithiFirebase.lastError = err?.message || "Firestore write skipped";
    console.warn("[AthithiFirebase] syncCollection error (" + name + "):", window.AthithiFirebase.lastError);
  }
}

async function seedAndListen() {
  Object.entries(COLLECTIONS).forEach(([name, cfg]) => {
    try {
      const colRef = collection(db, cfg.colName);
      onSnapshot(
        colRef,
        (snap) => {
          window.AthithiFirebase.connected = true;
          if (!snap.empty) {
            const remoteItems = snap.docs.map((d) => d.data());
            applyingRemote = true;
            try {
              if (name === "users") {
                // Preserve local passwords for demo auth while merging remote user profiles
                const localUsers = JSON.parse(localStorage.getItem(cfg.lsKey) || "[]");
                const merged = remoteItems.map((ru) => {
                  const localMatch = localUsers.find((lu) => lu.email === ru.email);
                  return localMatch ? { ...ru, password: localMatch.password } : ru;
                });
                localStorage.setItem(cfg.lsKey, JSON.stringify(merged));
              } else {
                localStorage.setItem(cfg.lsKey, JSON.stringify(remoteItems));
              }
              if (typeof window.onStayEasyDataChanged === "function") {
                window.onStayEasyDataChanged();
              }
            } finally {
              applyingRemote = false;
            }
          } else {
            const localItems = JSON.parse(localStorage.getItem(cfg.lsKey) || "[]");
            if (localItems.length) {
              syncCollection(name, localItems);
            }
          }
        },
        (err) => {
          window.AthithiFirebase.connected = false;
          window.AthithiFirebase.lastError = err?.message || "Firestore offline/rules";
          console.warn("[AthithiFirebase] listener error (" + name + "):", window.AthithiFirebase.lastError);
        }
      );
    } catch (err) {
      window.AthithiFirebase.lastError = err?.message || "Firestore init error";
    }
  });
}

async function syncAllNow() {
  for (const [name, cfg] of Object.entries(COLLECTIONS)) {
    const items = JSON.parse(localStorage.getItem(cfg.lsKey) || "[]");
    if (items.length) await syncCollection(name, items);
  }
  return { connected: window.AthithiFirebase.connected, lastError: window.AthithiFirebase.lastError };
}

window.AthithiFirebase = {
  app,
  db,
  collections: Object.values(COLLECTIONS).map((c) => c.colName),
  connected: false,
  lastError: null,
  syncCollection,
  syncAllNow
};

seedAndListen();
