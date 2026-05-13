import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white font-bold">
            C
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            ChatApp
          </h1>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#">Features</a>
          <a href="#">How it works</a>
          <a href="#">Security</a>
          <a href="#">About</a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-gray-700 font-medium hover:text-violet-600 transition"
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-xl font-medium transition"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;