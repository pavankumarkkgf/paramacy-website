"use client";
import { motion } from "framer-motion";
import { HeartPulse, Stethoscope, Pill, Syringe } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  const categories = [
    { name: "Medicines", icon: Pill },
    { name: "Wellness", icon: HeartPulse },
    { name: "Diagnostics", icon: Stethoscope },
    { name: "Vaccines", icon: Syringe },
  ];

  return (
    <div className="flex flex-col min-h-screen">

      {/* ✅ Hero Section with Background Image */}
      <section className="relative text-white pt-32 pb-24 overflow-hidden">
        {/* Background Image */}
        <Image
          src="/about.jpg" // 👈 place a nice pharmacy/healthcare bg in public/hero-bg.jpg
          alt="Pharmacy Background"
          fill
          className="object-cover object-center absolute inset-0 -z-10"
          priority
        />

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04c2b8]/90 to-[#04a5c2]/85 -z-10"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 mt-20 mb-10">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Your Trusted <span className="text-yellow-300">Online Pharmacy</span>
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white/90"
          >
            Get medicines, health products, and wellness essentials delivered to your doorstep.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-6 py-3 bg-white text-[#04c2b8] font-semibold rounded-lg shadow-md hover:shadow-xl transition-shadow"
          >
            Shop Now
          </motion.button>
        </div>
      </section>

      {/* ✅ Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800 mb-12"
          >
            Shop by Category
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow"
              >
                <cat.icon className="w-10 h-10 text-[#04c2b8] mb-3" />
                <h3 className="text-lg font-semibold text-gray-700">
                  {cat.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
