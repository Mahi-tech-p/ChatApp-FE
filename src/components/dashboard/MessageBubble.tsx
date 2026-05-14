interface MessageBubbleProps {
  message: string;
  sender: string;
  time: string;
  isOwnMessage?: boolean;
}

const MessageBubble = ({
  message,
  sender,
  time,
  isOwnMessage = false,
}: MessageBubbleProps) => {
  return (
    <div
      className={`flex ${
        isOwnMessage
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div
        className={`max-w-xl ${
          isOwnMessage
            ? "items-end"
            : "items-start"
        } flex flex-col`}
      >

        {/* Sender */}
        {!isOwnMessage && (
          <div className="flex items-center gap-3 mb-2">

            <div className="w-10 h-10 rounded-full bg-gray-300"></div>

            <div>

              <h4 className="font-semibold text-violet-600">
                {sender}
              </h4>

              <span className="text-sm text-gray-400">
                {time}
              </span>

            </div>
          </div>
        )}

        {/* Bubble */}
        <div
          className={`px-6 py-4 rounded-3xl shadow-sm ${
            isOwnMessage
              ? "bg-violet-600 text-white rounded-tr-md"
              : "bg-gray-100 text-gray-800 rounded-tl-md"
          }`}
        >

          <p className="leading-relaxed">
            {message}
          </p>

        </div>

        {/* Own Timestamp */}
        {isOwnMessage && (
          <span className="text-xs text-gray-400 mt-2">
            {time}
          </span>
        )}

      </div>
    </div>
  );
};

export default MessageBubble;