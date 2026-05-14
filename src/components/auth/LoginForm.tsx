import { useState } from "react";

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axiosInstance from "../../api/axios";
import { socket } from "../../socket/socket";
const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (
  e: React.FormEvent
) => {
  e.preventDefault();

  try {
    const response =
      await axiosInstance.post(
        "/auth/login",
        formData
      );

      setUser(response.data.user);
      socket.connect();
    navigate("/dashboard");

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-900">Welcome Back</h2>

        <p className="mt-3 text-gray-500">
          Login to continue your conversations
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-violet-500 transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>

          <div className="relative">
            <Lock
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-12 py-4 outline-none focus:border-violet-500 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Remember/Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" />
            Remember me
          </label>

          <button
            type="button"
            className="text-violet-600 text-sm font-medium hover:text-violet-700"
          >
            Forgot Password?
          </button>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-2xl font-semibold text-lg transition shadow-lg hover:shadow-violet-200"
        >
          Log In
        </button>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-gray-500">
        Don’t have an account?{" "}
        <span
          className="text-violet-600 font-semibold cursor-pointer hover:text-violet-700"
          onClick={() => {
            navigate("/register");
          }}
        >
          Sign up
        </span>
      </p>
    </div>
  );
};

export default LoginForm;
