// import MessageBubble from "./MessageBubble";

// const messages = [
//   {
//     id: 1,
//     sender: "John Doe",
//     message: "Hey everyone! 👋",
//     time: "10:30 AM",
//     isOwnMessage: false,
//   },
//   {
//     id: 2,
//     sender: "Alice Johnson",
//     message:
//       "Working on the new UI for our project.",
//     time: "10:32 AM",
//     isOwnMessage: false,
//   },
//   {
//     id: 3,
//     sender: "You",
//     message:
//       "That’s awesome! 🚀 Let me know if you need any help.",
//     time: "10:33 AM",
//     isOwnMessage: true,
//   },
//   {
//     id: 4,
//     sender: "Bob Smith",
//     message:
//       "I’ll review the API integration today.",
//     time: "10:35 AM",
//     isOwnMessage: false,
//   },
// ];

// const MessageList = () => {
//   return (
//     <div className="flex-1 overflow-y-auto px-10 py-8 space-y-8 bg-gray-50">

//       {/* Date */}
//       <div className="flex items-center justify-center">

//         <div className="bg-white border border-gray-200 text-gray-500 px-4 py-2 rounded-full text-sm shadow-sm">

//           Today

//         </div>
//       </div>

//       {/* Messages */}
//       {messages.map((message) => (
//         <MessageBubble
//           key={message.id}
//           sender={message.sender}
//           message={message.message}
//           time={message.time}
//           isOwnMessage={
//             message.isOwnMessage
//           }
//         />
//       ))}

//       {/* Typing */}
//       <div className="text-violet-600 text-sm font-medium">

//         Alice is typing...

//       </div>

//     </div>
//   );
// };

// export default MessageList;

import {
  useEffect,
  useRef,
  useState,
} from "react";

import MessageBubble from "./MessageBubble";

import { socket } from "../../socket/socket";

interface Message {
  sender: string;
  message: string;
  time: string;
  room: string;
}

const MessageList = () => {

  const [messages, setMessages] =
    useState<Message[]>([]);

  const bottomRef =
    useRef<HTMLDivElement | null>(
      null
    );

  useEffect(() => {

    const handleReceiveMessage = (
      data: Message
    ) => {

      setMessages((prev) => [
        ...prev,
        data,
      ]);
    };

    socket.on(
      "receive_message",
      handleReceiveMessage
    );

    return () => {

      socket.off(
        "receive_message",
        handleReceiveMessage
      );
    };

  }, []);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-10 py-8 space-y-8 bg-gray-50">

      {messages.map(
        (message, index) => (
          <MessageBubble
            key={`${message.time}-${index}`}
            sender={message.sender}
            message={message.message}
            time={message.time}
            isOwnMessage={
              message.sender === "You"
            }
          />
        )
      )}

      <div ref={bottomRef}></div>

    </div>
  );
};

export default MessageList;