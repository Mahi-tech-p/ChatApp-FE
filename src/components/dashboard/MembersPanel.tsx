const onlineUsers = [
  "John Doe",
  "Alice Johnson",
  "Bob Smith",
  "Carol Williams",
];

const offlineUsers = [
  "Emma Davis",
  "Michael Brown",
  "Sarah Taylor",
];

const MembersPanel = () => {
  return (
    <div className="h-full flex flex-col">

      {/* Header */}
      <div className="h-24 border-b border-gray-200 px-6 flex items-center justify-between">

        <h2 className="text-2xl font-bold text-gray-900">
          Members
        </h2>

        <span className="text-violet-600 font-bold">
          8
        </span>

      </div>

      {/* Search */}
      <div className="p-6 border-b border-gray-100">

        <input
          type="text"
          placeholder="Search members..."
          className="w-full border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:border-violet-500"
        />

      </div>

      {/* Online */}
      <div className="p-6">

        <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold">

          Online — {onlineUsers.length}

        </h3>

        <div className="mt-5 space-y-5">

          {onlineUsers.map((user) => (
            <div
              key={user}
              className="flex items-center gap-4"
            >

              <div className="relative">

                <div className="w-14 h-14 rounded-full bg-gray-300"></div>

                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>

              </div>

              <div>

                <h4 className="font-semibold text-gray-900">
                  {user}
                </h4>

                <p className="text-green-500 text-sm">
                  Online
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Offline */}
      <div className="px-6 pb-6">

        <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold">

          Offline — {offlineUsers.length}

        </h3>

        <div className="mt-5 space-y-5">

          {offlineUsers.map((user) => (
            <div
              key={user}
              className="flex items-center gap-4 opacity-70"
            >

              <div className="w-14 h-14 rounded-full bg-gray-300"></div>

              <div>

                <h4 className="font-semibold text-gray-900">
                  {user}
                </h4>

                <p className="text-gray-400 text-sm">
                  Offline
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default MembersPanel;