"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // store for client-side UI
        localStorage.setItem("isAdmin", "true");

        router.push("/admin");
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch (err) {
      setError("Server error");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full"
      >
        {/* HEADER */}

        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-linear-to-br from-purple-600 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <BsStars className="text-white text-3xl" />
          </div>

          <h2 className="text-3xl font-bold text-gray-800">Admin Login</h2>

          <p className="text-gray-600 mt-2">
            Sign in to manage Velvet Beauty
          </p>
        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        {/* FORM */}

        <form onSubmit={handleLogin} className="space-y-6">

          {/* EMAIL */}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>

            <div className="relative">
              <FiMail className="absolute left-3 top-3 text-gray-400" />

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter admin email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-3 top-3 text-gray-400" />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* LOGIN BUTTON */}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
          >
            {isLoading ? (
              "Signing in..."
            ) : (
              <>
                Sign In
                <FiArrowRight />
              </>
            )}
          </motion.button>

        </form>
      </motion.div>
    </div>
  );
}