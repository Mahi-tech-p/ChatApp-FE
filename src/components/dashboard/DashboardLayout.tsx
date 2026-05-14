import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import MembersPanel from "./MembersPanel";

const DashboardLayout = () => {
  return (
    <div className="h-screen bg-gray-100 grid grid-cols-[90px_280px_1fr_320px]">

      {/* Icon Sidebar */}
      <div className="bg-[#0F172A] border-r border-white/10">
        <Sidebar compact />
      </div>

      {/* Channels Sidebar */}
      <div className="bg-gradient-to-b from-[#111827] to-[#0F172A] text-white border-r border-white/10">

        <Sidebar />

      </div>

      {/* Chat Area */}
      <main className="flex flex-col bg-white">

        <ChatHeader />

        <MessageList />

        <MessageInput />

      </main>

      {/* Members */}
      <div className="bg-white border-l border-gray-200">

        <MembersPanel />

      </div>

    </div>
  );
};

export default DashboardLayout;