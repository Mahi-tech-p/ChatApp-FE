import { Users } from "lucide-react";

const CTA = () => {
  return (
    <section className="pb-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-violet-50 rounded-3xl px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Left */}
          <div className="flex items-center gap-6">

            {/* Icon */}
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">

              <Users
                size={38}
                className="text-violet-600"
              />

            </div>

            {/* Text */}
            <div>

              <h3 className="text-3xl font-bold text-gray-900">
                Ready to connect?
              </h3>

              <p className="mt-2 text-gray-600">
                Join thousands of users who trust
                ChatApp for their daily conversations.
              </p>

            </div>
          </div>

          {/* Button */}
          <button className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition shadow-lg hover:shadow-violet-200">

            Create your account

          </button>

        </div>
      </div>
    </section>
  );
};

export default CTA;