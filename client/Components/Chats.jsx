import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useAuth } from "../context/UserContext";
import { toast } from "react-toastify";
import axios from "../api/axios";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const { user, other, socket } = useAuth();

  useEffect(() => {
    setLoading(true);
    const getData = async () => {
      try {
        if (!other) return;
        const { data } = await axios.get("/message/get", {
          params: {
            senderId: user.id,
            receiverId: other?._id,
          },
          withCredentials: true,
        });
        setMessages(data);
      } catch (err) {
        toast.error(err.response?.data?.message);
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [other]);


  useEffect(() => {
    if (!socket) return;

    const handleMessage = (message) => {
      console.log(message);
      setMessages((prev) => [...prev, message]);
    };

    socket.on("receive-message", handleMessage);

    // cleanup on unmount
    return () => {
      socket.off("receive-message", handleMessage);
    };
  }, [socket]);

  const sendMessage = async () => {
    try {
      // console.log(user);
      const { data } = await axios.post('/message/send', { senderId: user.id, receiverId: other?._id, message: input }, { withCredentials: true });
      setMessages((prev) => [...prev, data]);
      setInput("");
    }
    catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-800 flex items-center gap-4 cursor-pointer">
        <p className="px-3 py-1 rounded-full bg-blue-500 text-white">{other?.username?.toUpperCase()[0] || 'A'}</p>
        <h3 className="font-semibold">{other?.username || "AI Assistant"}</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="flex justify-center items-center h-full gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isSender = msg.senderId === user?.id;
            const time = new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={` md:max-w-sm lg:max-w-md p-3 rounded-2xl shadow-md relative ${isSender
                  ? "bg-blue-600 text-white ml-auto rounded-br-none"
                  : "bg-gray-700 text-gray-100 mr-auto rounded-bl-none"
                  }`}
              >
                <p className="text-sm leading-snug break-words">{msg.message}</p>
                <span className="absolute bottom-1 right-2 text-[10px] text-gray-200 opacity-80">
                  {time}
                </span>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Input Bar */}
      <div className="p-4 border-t border-gray-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-gray-900 p-3 rounded-xl outline-none border border-gray-700 focus:ring-2 focus:ring-blue-500"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={() => sendMessage()}
          className="p-3 bg-blue-600 rounded-xl hover:bg-blue-500 transition"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
