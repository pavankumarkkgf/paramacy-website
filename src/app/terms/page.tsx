"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function TermsPage() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.2, 
        duration: 0.7, 
        type: "spring", 
        stiffness: 100 
      },
    }),
  };

  const sections = [
    {
      title: "1. Acceptance of Terms",
      text: "By accessing and using PharmaStore, you accept and agree to be bound by these Terms and Conditions. If you do not agree, you should stop using the platform immediately.",
      icon: "✅"
    },
    {
      title: "2. Medical Disclaimer",
      text: "PharmaStore provides medicines and healthcare products, but it does not replace professional medical advice. Always consult with a qualified healthcare provider before starting any treatment.",
      icon: "⚕️"
    },
    {
      title: "3. User Responsibilities",
      text: "You agree to use PharmaStore only for lawful purposes and to provide accurate personal information while placing orders.",
      icon: "👤"
    },
    {
      title: "4. Payments & Refunds",
      text: "All transactions must be completed through secure payment methods. Refunds are subject to our refund policy and will only be processed in eligible cases.",
      icon: "💳"
    },
    {
      title: "5. Privacy Policy",
      text: "We respect your privacy and ensure your data is protected. Please review our Privacy Policy for more details on how your information is handled.",
      icon: "🔒"
    },
    {
      title: "6. Changes to Terms",
      text: "PharmaStore reserves the right to update these Terms & Conditions at any time. Continued use of our services implies acceptance of the updated terms.",
      icon: "📝"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 md:px-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 180 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -left-20 w-60 h-60 bg-[#04c2b8]/10 rounded-full blur-2xl"
      />
      <motion.div
        initial={{ scale: 0, rotate: 180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#04a5c2]/10 rounded-full blur-2xl"
      />
      
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.3, 0],
            scale: [0, 1, 0],
            x: Math.random() * 300 - 150,
            y: Math.random() * 300 - 150
          }}
          transition={{ 
            duration: Math.random() * 15 + 15, 
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          className="absolute w-3 h-3 bg-[#04c2b8] rounded-full opacity-20"
        />
      ))}

      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm shadow-2xl rounded-2xl p-8 md:p-10 relative z-10 border border-white/20">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", damping: 15 }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] rounded-full mx-auto flex items-center justify-center mb-5 shadow-lg"
          >
            <span className="text-3xl">📜</span>
          </motion.div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Terms & Conditions
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-600 text-lg"
          >
            Welcome to <span className="text-[#04c2b8] font-semibold">Appu Medical</span>.  
            Please read these Terms & Conditions carefully before using our services.
          </motion.p>
        </motion.div>

        {/* Sections */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {sections.map((section, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start">
                <motion.span 
                  className="text-2xl mr-4"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {section.icon}
                </motion.span>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-[#04c2b8] transition-colors duration-300">
                    {section.title}
                  </h2>
                  <p className="text-gray-600">{section.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Accept Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mt-12 pt-8 border-t border-gray-100"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(4, 194, 184, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center mx-auto"
            onClick={() => window.history.back()}
          >
            <span>Accept & Go Back</span>
            <motion.svg 
              initial={{ x: -5, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="w-5 h-5 ml-2" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </motion.svg>
          </motion.button>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="text-sm text-gray-500 mt-4"
          >
            By clicking this button, you acknowledge that you have read and agree to our Terms & Conditions.
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] z-50"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </div>
  );
}