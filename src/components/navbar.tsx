"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { User, X, Menu, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHover, setActiveHover] = useState<number | null>(null);
  const [user, setUser] = useState<any>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // ✅ Detect scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Check auth session properly
  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  // ✅ Nav animation
  const navItem: Variants = {
    hidden: { y: -20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.1, type: "spring", stiffness: 300, damping: 12 },
    }),
  };

  // ✅ Links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Shop", path: "/shop", protected: true },
  ];

  // ✅ Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setShowProfileMenu(false);
    router.push("/");
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-2xl py-2"
          : "bg-white/80 backdrop-blur-sm shadow-lg py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* ✅ Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.png" alt="Logo" width={40} height={40} className="rounded-md" />
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="text-xl font-bold bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] bg-clip-text text-transparent"
          >
            PharmaStore
          </motion.span>
        </Link>

        {/* ✅ Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-6 font-medium text-gray-700">
            {navLinks.map((link, i) => (
              <motion.li
                key={i}
                variants={navItem}
                initial="hidden"
                animate="visible"
                custom={i}
                onHoverStart={() => setActiveHover(i)}
                onHoverEnd={() => setActiveHover(null)}
                className="relative py-2 cursor-pointer"
              >
                <Link
                  href={
                    link.protected && !user
                      ? `/login?redirect=${link.path}`
                      : link.path
                  }
                >
                  <motion.div
                    className="relative z-10 px-3 py-1 rounded-lg"
                    whileHover={{ color: "#ffffff", transition: { duration: 0.2 } }}
                  >
                    {link.name}
                  </motion.div>
                </Link>
                {activeHover === i && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] rounded-lg shadow-lg"
                    layoutId="navHover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </motion.li>
            ))}
          </ul>

          {/* ✅ Right side: User or Login */}
          {user ? (
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] flex items-center justify-center cursor-pointer text-white font-bold"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                {user.user_metadata?.full_name?.charAt(0).toUpperCase() || "U"}
              </motion.div>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-lg overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b">
                      <p className="font-semibold text-gray-800">
                        {user.user_metadata?.full_name || "User"}
                      </p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-4 px-5 py-2 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white rounded-lg font-medium shadow-md hover:shadow-[#04c2b8]/30 transition-shadow"
              >
                Login
              </motion.button>
            </Link>
          )}
        </div>

        {/* ✅ Mobile Menu Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9 }}
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="w-6 h-6 text-gray-700" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-xl border-t border-gray-100 overflow-hidden"
          >
            <ul className="flex flex-col p-4 font-medium text-gray-700">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  href={
                    link.protected && !user
                      ? `/login?redirect=${link.path}`
                      : link.path
                  }
                  onClick={() => setIsOpen(false)}
                >
                  <motion.li
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                    whileHover={{ x: 5 }}
                    className="py-3 px-4 cursor-pointer hover:text-[#04c2b8] transition-colors rounded-lg hover:bg-gray-50"
                  >
                    {link.name}
                  </motion.li>
                </Link>
              ))}

              {/* ✅ Mobile: User or Login */}
              {user ? (
                <div className="mt-6 p-4 border-t">
                  <p className="font-medium text-gray-800 mb-2">
                    {user.user_metadata?.full_name || "User"}
                  </p>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white rounded-lg shadow hover:shadow-[#04c2b8]/30 transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 py-3 w-full bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white rounded-lg font-medium shadow-lg hover:shadow-[#04c2b8]/20 transition-shadow"
                  >
                    Login
                  </motion.button>
                </Link>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
