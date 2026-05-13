import { MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <MessageCircle
            className="text-violet-600"
            size={32}
          />

          <h2 className="text-2xl font-bold">
            <span className="text-gray-900">
              Chat
            </span>

            <span className="text-violet-600">
              App
            </span>
          </h2>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © 2024 ChatApp. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex items-center gap-8 text-gray-600 font-medium">

          <a
            href="#"
            className="hover:text-violet-600 transition"
          >
            Privacy Policy
          </a>

          <a
            href="#"
            className="hover:text-violet-600 transition"
          >
            Terms of Service
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;