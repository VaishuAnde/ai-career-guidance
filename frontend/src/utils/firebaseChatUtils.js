// src/utils/firebaseChatUtils.js
import { db } from "../firebase/firebaseConfig";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  orderBy,
  serverTimestamp,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";

/**
 * 💬 Create a new chat document when a mentor accepts a session
 * Returns chatId if created or existing chat id if already present.
 */
export const createChat = async (session) => {
  console.log("📩 createChat() called with session:", session);

  try {
    if (!session || !session.id) {
      console.error("createChat: invalid session (missing id)", session);
      return null;
    }

    // Check if a chat for this session already exists
    const q = query(collection(db, "chats"), where("sessionId", "==", session.id));
    const existing = await getDocs(q);

    if (!existing.empty) {
      const existingId = existing.docs[0].id;
      console.log("⚠️ Chat already exists for this session, id:", existingId);
      return existingId; // Return existing chat ID
    }

    const chatRef = await addDoc(collection(db, "chats"), {
      sessionId: session.id,
      mentorId: session.mentorId || null,
      seekerId: session.seekerId || null,
      mentorName: session.mentorName || null,
      seekerName: session.seekerName || null,
      createdAt: serverTimestamp(),
    });

    console.log("✅ Chat created with ID:", chatRef.id);
    return chatRef.id;
  } catch (error) {
    console.error("❌ Error creating chat:", error);
    throw error;
  }
};

/**
 * ✉️ Send a message in an existing chat
 */
export const sendMessage = async (chatId, senderId, text) => {
  console.log("✉️ sendMessage called:", { chatId, senderId, text: text?.slice(0, 50) });
  if (!chatId || !text || !text.trim()) {
    console.warn("sendMessage: missing parameters", { chatId, text });
    return;
  }
  try {
    await addDoc(collection(db, "chats", chatId, "messages"), {
      senderId,
      text,
      timestamp: serverTimestamp(),
      read: false,
    });
    console.log("✅ Message sent to chat:", chatId);
  } catch (error) {
    console.error("❌ Error sending message:", error);
    throw error;
  }
};

/**
 * 🔁 Listen to all chats for a given user (mentor or seeker)
 * callback receives an array of chats
 */
export const listenToChats = (userId, callback) => {
  if (!userId) return () => {};
  const q1 = query(collection(db, "chats"), where("mentorId", "==", userId));
  const q2 = query(collection(db, "chats"), where("seekerId", "==", userId));

  const unsub1 = onSnapshot(q1, (snap) => {
    const chats = snap.docs.map((d) => ({ id: d.id, ...d.data(), role: "mentor" }));
    callback((prev) => {
      // merge, prefer new items
      const others = (prev || []).filter((c) => c.role !== "mentor");
      return [...others, ...chats];
    });
  });

  const unsub2 = onSnapshot(q2, (snap) => {
    const chats = snap.docs.map((d) => ({ id: d.id, ...d.data(), role: "seeker" }));
    callback((prev) => {
      const others = (prev || []).filter((c) => c.role !== "seeker");
      return [...others, ...chats];
    });
  });

  return () => {
    unsub1();
    unsub2();
  };
};

/**
 * 💬 Listen to real-time messages in a chat
 */
export const listenToMessages = (chatId, callback) => {
  if (!chatId) return () => {};
  const q = query(collection(db, "chats", chatId, "messages"), orderBy("timestamp", "asc"));
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(messages);
  });
};

/**
 * 🔍 Fetch single chat info (optional)
 */
export const getChatById = async (chatId) => {
  try {
    const ref = doc(db, "chats", chatId);
    const snapshot = await getDoc(ref);
    if (snapshot.exists()) return { id: snapshot.id, ...snapshot.data() };
    return null;
  } catch (error) {
    console.error("❌ Error fetching chat:", error);
    return null;
  }
};
