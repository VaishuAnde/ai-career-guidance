import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";
import { Bell, CheckCircle } from "lucide-react";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const seekerId = auth.currentUser?.uid;

  // 🔔 Real-time listener for notifications
  useEffect(() => {
    if (!seekerId) return;
    const q = query(collection(db, "notifications"), where("seekerId", "==", seekerId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const sorted = data.sort((a, b) => b.timestamp?.seconds - a.timestamp?.seconds);
      setNotifications(sorted);
    });
    return unsubscribe;
  }, [seekerId]);

  // ✅ Mark all as read
  const markAllAsRead = async () => {
    for (const note of notifications) {
      if (!note.read) {
        await updateDoc(doc(db, "notifications", note.id), { read: true });
      }
    }
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="relative focus:outline-none"
      >
        <Bell
          className={`text-[#234646] hover:text-[#FF877E] transition-all ${
            notifications.some((n) => !n.read) ? "animate-bounce" : ""
          }`}
          size={28}
        />
        {notifications.some((n) => !n.read) && (
          <span className="absolute -top-1 -right-1 bg-[#FF877E] text-white rounded-full px-1.5 text-xs">
            {notifications.filter((n) => !n.read).length}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white shadow-2xl rounded-xl border border-gray-200 z-50">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="text-lg font-semibold text-[#234646]">
              Notifications
            </h3>
            <button
              onClick={markAllAsRead}
              className="text-sm text-[#3A7575] hover:text-[#234646]"
            >
              Mark all as read
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 border-b ${
                    n.read ? "bg-gray-50" : "bg-[#FFF3F2]"
                  } hover:bg-gray-100 transition`}
                >
                  <p className="text-sm text-[#234646]">{n.message}</p>
                  <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>{n.timestamp?.toDate().toLocaleString()}</span>
                    {n.read && (
                      <CheckCircle size={14} className="text-green-500" />
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="p-4 text-center text-gray-500 text-sm">
                No new notifications.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
