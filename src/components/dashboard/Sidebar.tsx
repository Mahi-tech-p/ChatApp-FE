import {
  MessageCircle,
  Bell,
  Users,
  Settings,
  LogOut,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { logoutUser } from "../../api/authApi";
interface SidebarProps {
  compact?: boolean;
}

const Sidebar = ({ compact = false }: SidebarProps) => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const handleLogout = async () => {
    try {
      await logoutUser();

      setUser(null);

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
if (compact) {
  return (
    <div className="h-full flex flex-col items-center justify-between py-6">

      {/* TOP */}
      <div className="flex flex-col items-center gap-6">

        {/* Logo */}
        <button className="w-14 h-14 rounded-2xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-900/40 hover:scale-105 transition">

          <MessageCircle
            size={26}
            className="text-white"
          />

        </button>

        {/* Divider */}
        <div className="w-10 h-px bg-white/10"></div>

        {/* Navigation Icons */}
        <div className="flex flex-col items-center gap-4">

          {/* Active */}
          <button className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-violet-600 transition">

            <Users size={22} />

          </button>

          <button className="w-12 h-12 rounded-2xl text-gray-400 flex items-center justify-center hover:bg-white/10 hover:text-white transition">

            <Bell size={22} />

          </button>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col items-center gap-4">

        <button className="w-12 h-12 rounded-2xl text-gray-400 flex items-center justify-center hover:bg-white/10 hover:text-white transition">

          <Settings size={22} />

        </button>

        <button onClick={handleLogout} className="w-12 h-12 rounded-2xl text-gray-400 flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition">

          <LogOut size={22} />

        </button>

      </div>

    </div>
  );
}

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Chat
            <span className="text-violet-500">App</span>
          </h1>
        </div>

        <button className="mt-6 w-full bg-violet-600 hover:bg-violet-700 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition">
          <Plus size={20} />
          New Chat
        </button>
      </div>

      {/* Channels */}
      <div className="flex-1 overflow-y-auto p-6">
        <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold">
          Channels
        </h3>

        <div className="mt-5 space-y-3">
          {["general", "development", "design", "random", "announcements"].map(
            (channel) => (
              <button
                key={channel}
                className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition text-left ${
                  channel === "general"
                    ? "bg-violet-600 text-white"
                    : "hover:bg-white/10 text-gray-300"
                }`}
              >
                <span className="text-xl">#</span>

                {channel}
              </button>
            ),
          )}
        </div>

        {/* DMs */}
        <div className="mt-10">
          <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold">
            Direct Messages
          </h3>

          <div className="mt-5 space-y-4">
            {[
              "Alice Johnson",
              "Bob Smith",
              "Carol Williams",
              "David Brown",
            ].map((user, index) => (
              <div key={user} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gray-500"></div>

                  <span className="text-gray-200">{user}</span>
                </div>

                <div
                  className={`w-3 h-3 rounded-full ${
                    index === 2
                      ? "bg-yellow-400"
                      : index === 3
                        ? "bg-gray-400"
                        : "bg-green-400"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile */}
      <div className="p-5 border-t border-white/10 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gray-500"></div>

        <div>
          <h4 className="font-semibold">John Doe</h4>

          <p className="text-green-400 text-sm">Online</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
