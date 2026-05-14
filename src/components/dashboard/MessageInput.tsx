import { useState } from "react";

import {
  Smile,
  Paperclip,
  Send,
} from "lucide-react";

import { socket } from "../../socket/socket";

const MessageInput = () => {

  const [message, setMessage] =
    useState("");

  const sendMessage = () => {

    if (!message.trim()) return;

    socket.emit(
      "send_message",
      {
        room: "general",
        sender: "You",
        message,
        time:
          new Date().toLocaleTimeString(),
      }
    );

    setMessage("");
  };

  return (
    <div className="bg-white border-t border-gray-200 p-6">

      <div className="flex items-center gap-4 border border-gray-200 rounded-3xl px-6 py-4 shadow-sm">

        <button className="text-gray-400 hover:text-violet-600 transition">

          <Smile size={24} />

        </button>

        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          className="flex-1 outline-none text-gray-700"
        />

        <button className="text-gray-400 hover:text-violet-600 transition">

          <Paperclip size={24} />

        </button>

        <button
          onClick={sendMessage}
          className="bg-violet-600 hover:bg-violet-700 text-white p-4 rounded-2xl transition shadow-lg"
        >

          <Send size={20} />

        </button>

      </div>

    </div>
  );
};

export default MessageInput;