import {
  Search,
  Users,
  MoreHorizontal,
} from "lucide-react";

const ChatHeader = () => {
  return (
    <header className="h-24 border-b border-gray-200 bg-white px-8 flex items-center justify-between">

      {/* Left */}
      <div className="flex items-center gap-5">

        <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-600 text-2xl font-bold">

          #

        </div>

        <div>

          <h2 className="text-3xl font-bold text-gray-900">
            general
          </h2>

          <p className="text-gray-500 mt-1">
            General discussion for everyone
          </p>

        </div>

      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <button className="text-gray-500 hover:text-violet-600 transition">

          <Search size={24} />

        </button>

        <button className="text-gray-500 hover:text-violet-600 transition">

          <Users size={24} />

        </button>

        <button className="text-gray-500 hover:text-violet-600 transition">

          <MoreHorizontal size={24} />

        </button>

      </div>

    </header>
  );
};

export default ChatHeader;