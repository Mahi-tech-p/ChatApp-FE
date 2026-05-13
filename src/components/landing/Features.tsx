import {
  Bolt,
  Lock,
  Users,
  Cloud,
} from "lucide-react";

const features = [
  {
    title: "Real-time Messaging",
    description:
      "Instant messaging with real-time delivery and typing indicators.",
    icon: Bolt,
  },
  {
    title: "End-to-End Security",
    description:
      "Your conversations are encrypted and your data is always safe.",
    icon: Lock,
  },
  {
    title: "Groups & Channels",
    description:
      "Create groups, add friends, and stay connected with everyone.",
    icon: Users,
  },
  {
    title: "Accessible Anywhere",
    description:
      "Use ChatApp on any device with a seamless experience.",
    icon: Cloud,
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Why choose ChatApp?
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="border border-gray-200 rounded-3xl p-10 hover:shadow-xl transition duration-300 bg-white"
              >

                {/* Icon */}
                <div className="w-20 h-20 rounded-full bg-violet-50 flex items-center justify-center mx-auto">

                  <Icon
                    size={40}
                    className="text-violet-600"
                  />

                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-center text-gray-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-5 text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Features;