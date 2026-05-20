import { useState } from "react";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";

const RegisterForm = () => {
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    const navigate = useNavigate()

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(
    e: React.FormEvent
  ) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("auth/register", formData);
      if (response.status === 201) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
    console.log(formData);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-100">

      {/* Heading */}
      <div className="text-center">

        <h2 className="text-4xl font-bold text-gray-900">
          Create Account
        </h2>

        <p className="mt-3 text-gray-500">
          Join ChatApp and start connecting
        </p>

      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6"
      >

        {/* Username */}
        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">

            Username

          </label>

          <div className="relative">

            <User
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-violet-500 transition"
            />

          </div>
        </div>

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
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-12 py-4 outline-none focus:border-violet-500 transition"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >

              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}

            </button>

          </div>
        </div>

        {/* Confirm Password */}
        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">

            Confirm Password

          </label>

          <div className="relative">

            <Lock
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl pl-12 pr-12 py-4 outline-none focus:border-violet-500 transition"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >

              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}

            </button>

          </div>
        </div>

        {/* Terms */}
        <label className="flex items-start gap-3 text-sm text-gray-600">

          <input
            type="checkbox"
            className="mt-1"
          />

          <span>
            I agree to the Terms of Service
            and Privacy Policy
          </span>

        </label>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-2xl font-semibold text-lg transition shadow-lg hover:shadow-violet-200"
        >

          Create Account

        </button>

      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-gray-500">

        Already have an account?{" "}

              <span className="text-violet-600 font-semibold cursor-pointer hover:text-violet-700" onClick={() => { navigate("/login") }}>

          Log in

        </span>

      </p>

    </div>
  );
};

export default RegisterForm;