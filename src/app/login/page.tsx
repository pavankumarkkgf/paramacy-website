"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants, Transition   } from "framer-motion";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
// import { FaFacebook } from "react-icons/fa"; // optional

export default function LoginPage() {
  const supabase = createClientComponentClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role] = useState("customer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Auto clear messages after few seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // ✅ Normal Email/Password Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    await new Promise((resolve) => setTimeout(resolve, 800));

    const { data, error: signInError } = await supabase.auth.signInWithPassword(
      { email, password }
    );

    if (signInError) {
      setError(signInError.message);
    } else {
      setSuccess("Login successful! Redirecting...");

      if (data?.user && !data.user.user_metadata.role) {
        await supabase.auth.updateUser({ data: { role } });
      }

      setTimeout(() => {
        if (role === "admin") {
          window.location.href = "/admin/dashboard";
        } else {
          window.location.href = "/";
        }
      }, 1500);
    }

    setLoading(false);
  };

  // ✅ Google Login
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/` },
    });

    if (error) setError(error.message);
  };

  // ✅ Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const, // 👈 use 'as const' for literal typing
      stiffness: 100,
      damping: 20,
    } as Transition,
  },
};

 const floatingVariants: Variants = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const, // correct typing
    },
  },
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background shapes */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, type: "spring" }}
        className="absolute top-10 left-10 w-40 h-40 bg-[#04c2b8]/20 rounded-full blur-2xl"
      />
      <motion.div
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, type: "spring", delay: 0.2 }}
        className="absolute bottom-10 right-10 w-56 h-56 bg-[#04a5c2]/20 rounded-full blur-3xl"
      />
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-1/4 right-1/4 w-20 h-20 bg-[#04c2b8]/10 rounded-full blur-xl"
      />
      <motion.div
        variants={floatingVariants}
        animate="animate"
        transition={{ delay: 1 }}
        className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-[#04a5c2]/10 rounded-full blur-xl"
      />

      {/* Login Card */}
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, type: "spring" }}
        className="w-full max-w-md bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-8 z-10 border border-gray-100/50"
      >
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <motion.h2
            className="text-3xl font-bold bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Appu Medical
          </motion.h2>
          <p className="text-gray-500 text-sm mt-2">
            Sign in to access your account
          </p>
        </motion.div>

        {/* Google Login */}
        <div className="space-y-3 ">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 border rounded-lg shadow hover:bg-gray-50 transition"
          >
            <FcGoogle size={22} />
            <span className="font-medium">Sign in with Google</span>
          </motion.button>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="relative flex items-center my-6"
        >
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-sm">
            or continue with
          </span>
          <div className="flex-grow border-t border-gray-300"></div>
        </motion.div>

        {/* Error / Success messages */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center p-3 mb-4 bg-red-50 text-red-700 rounded-lg border border-red-200"
            >
              <AlertCircle className="w-5 h-5 mr-2" />
              <span className="text-sm">{error}</span>
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center p-3 mb-4 bg-green-50 text-green-700 rounded-lg border border-green-200"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              <span className="text-sm">{success}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login Form */}
        <motion.form
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          onSubmit={handleLogin}
          className="space-y-5"
        >
          {/* Email */}
          <motion.div variants={itemVariants} className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none bg-transparent"
                placeholder="you@example.com"
              />
            </div>
          </motion.div>

          {/* Password */}
          <motion.div variants={itemVariants} className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none bg-transparent"
                placeholder="********"
              />
              {/* ✅ FIXED: Must use type="button" */}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Submit */}
          <motion.div variants={itemVariants}>
            <motion.button
              whileHover={{
                scale: 1.02,
                boxShadow: "0 5px 15px rgba(4, 194, 184, 0.4)",
              }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white font-semibold rounded-lg shadow-md transition-all relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
                    />
                    Logging in...
                  </motion.div>
                ) : (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Login to Account
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </motion.form>

        {/* Sign Up */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-sm text-gray-600 mt-5"
        >
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="text-[#04c2b8] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
