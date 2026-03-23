import { motion } from "framer-motion";
import { useState } from "react";

export default function LoginForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600">
      
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-80"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {/* Email */}
        <motion.input
          whileFocus={{ scale: 1.05 }}
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        {/* Password */}
        <motion.input
          whileFocus={{ scale: 1.05 }}
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-indigo-500 text-white p-3 rounded-lg font-semibold"
        >
          Login
        </motion.button>

        {/* Extra */}
        <p className="text-sm text-center mt-4">
          Don’t have an account? <span className="text-indigo-500 cursor-pointer">Sign up</span>
        </p>
      </motion.div>
    </div>
  );
}