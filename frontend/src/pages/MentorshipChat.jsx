import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { db, auth } from "../firebase/firebaseConfig";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { Send } from "lucide-react";

export default function MentorshipChat() {
  const location = useLocation();
  const { sessionId, mentorName, seekerName } = location.state || {};
  const user = auth.currentUser;
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!sessionId) return;
    const q = query(
      collection(db, "sessions", sessionId, "messages"),
      orderBy("timestamp", "asc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, [sessionId]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    await addDoc(collection(db, "sessions", sessionId, "messages"), {
      text,
      senderId: user.uid,
      senderName: user.displayName || "User",
      timestamp: serverTimestamp(),
      read: false,
    });
    setText("");
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col h-[85vh] bg-white rounded-2xl shadow-xl border border-gray-200">
      <div className="bg-[#234646] text-white px-6 py-4 flex justify-between items-center rounded-t-2xl">
        <h2 className="text-xl font-bold">
          Chat with {user?.uid === sessionId ? mentorName : seekerName}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-[#F9FAFA]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-3 flex ${
              msg.senderId === user.uid ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                msg.senderId === user.uid
                  ? "bg-[#FF877E] text-white"
                  : "bg-[#E6F2F2] text-[#234646]"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <span className="block text-xs opacity-70 mt-1 text-right">
                {msg.timestamp
                  ? new Date(msg.timestamp.toDate()).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Sending..."}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      <form
        onSubmit={sendMessage}
        className="flex items-center border-t p-3 bg-white rounded-b-2xl"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border rounded-full focus:ring-2 focus:ring-[#3A7575] focus:outline-none"
        />
        <button
          type="submit"
          className="ml-3 bg-[#FF877E] text-white p-2 rounded-full hover:bg-[#EB948C] transition"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
