const Hero = () => {
  return (
    <section className="w-full bg-gradient-to-br from-violet-50 to-white py-20">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
            Connect.
            <br />
            Chat.
            <br />
            Communicate.
            <span className="text-violet-600">
              {" "}Anywhere.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
            ChatApp is a real-time messaging platform
            that brings you closer to the people
            who matter most.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-4">

            <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-semibold transition">
              Get Started
            </button>

            <button className="border border-gray-300 hover:border-violet-500 hover:text-violet-600 px-6 py-3 rounded-xl font-semibold transition">
              Learn More
            </button>

          </div>
        </div>

        {/* Right Side Chat Preview */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">

          {/* Top */}
          <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">

            <h2 className="font-bold text-xl">
              Chats
            </h2>

            <div className="w-10 h-10 rounded-full bg-violet-100"></div>
          </div>

          {/* Chat Body */}
          <div className="grid grid-cols-[260px_1fr] min-h-[500px]">

            {/* Sidebar */}
            <div className="border-r border-gray-100 p-4">

              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:border-violet-500"
              />

              <div className="mt-6 space-y-4">

                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-violet-50 cursor-pointer transition"
                  >

                    <div className="w-12 h-12 rounded-full bg-gray-300"></div>

                    <div>
                      <h4 className="font-semibold text-gray-800">
                        User {item}
                      </h4>

                      <p className="text-sm text-gray-500">
                        Last message...
                      </p>
                    </div>

                  </div>
                ))}

              </div>
            </div>

            {/* Chat Area */}
            <div className="flex flex-col justify-between p-6">

              <div className="space-y-6">

                {/* Incoming */}
                <div className="flex">
                  <div className="bg-gray-100 px-5 py-3 rounded-2xl rounded-tl-sm max-w-xs">
                    Hey! How are you?
                  </div>
                </div>

                {/* Outgoing */}
                <div className="flex justify-end">
                  <div className="bg-violet-600 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-xs">
                    I’m good! What about you?
                  </div>
                </div>

                <div className="flex">
                  <div className="bg-gray-100 px-5 py-3 rounded-2xl rounded-tl-sm max-w-xs">
                    Shall we catch up later?
                  </div>
                </div>

              </div>

              {/* Input */}
              <div className="mt-8">

                <div className="border border-gray-200 rounded-2xl px-4 py-3 flex items-center justify-between">

                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="outline-none flex-1"
                  />

                  <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl transition">
                    Send
                  </button>

                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;