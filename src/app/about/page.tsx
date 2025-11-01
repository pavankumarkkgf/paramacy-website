"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Heart, ShieldCheck, Truck } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* 🌟 Hero Section */}
        <section className="relative bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white py-28 overflow-hidden">
          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
            <motion.h1
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, type: "spring" }}
              className="text-5xl md:text-7xl font-extrabold leading-tight"
            >
              About <span className="text-yellow-300">PharmaStore</span>
            </motion.h1>
            <motion.p
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-6 text-lg md:text-2xl max-w-3xl mx-auto text-white/90"
            >
              Your trusted online partner for healthcare.  
              We blend <span className="font-semibold">convenience</span>,{" "}
              <span className="font-semibold">reliability</span>, and{" "}
              <span className="font-semibold">care</span> in every order.
            </motion.p>
          </div>
        </section>

        {/* 🏥 Our Story */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Image
                src="/images/about.jpg"
                alt="Pharma Team"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl border"
              />
            </motion.div>
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Founded with a mission to make healthcare accessible, PharmaStore
                delivers authentic medicines, wellness products, and diagnostic
                support right to your doorstep. Our team of experts ensures
                <span className="font-semibold text-[#04c2b8]"> safety</span>,{" "}
                <span className="font-semibold text-[#04c2b8]">quality</span>,
                and <span className="font-semibold text-[#04c2b8]">trust</span>{" "}
                with every order.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 🎯 Mission & Vision */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
            {[
              {
                title: "Our Mission",
                desc: "To simplify healthcare by offering trusted medicines and health products at affordable prices, ensuring quick and safe delivery.",
                icon: <ShieldCheck className="h-10 w-10 text-[#04c2b8]" />,
              },
              {
                title: "Our Vision",
                desc: "To become the most reliable online healthcare platform by blending technology, accessibility, and care for a healthier future.",
                icon: <Heart className="h-10 w-10 text-[#04c2b8]" />,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-2xl shadow-lg border"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-[#04c2b8] mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 🚚 Values Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: <ShieldCheck className="h-12 w-12 mx-auto text-[#04c2b8]" />,
                title: "Trusted Quality",
                desc: "Authentic medicines with safety guaranteed.",
              },
              {
                icon: <Truck className="h-12 w-12 mx-auto text-[#04c2b8]" />,
                title: "Fast Delivery",
                desc: "Reliable doorstep delivery across India.",
              },
              {
                icon: <Heart className="h-12 w-12 mx-auto text-[#04c2b8]" />,
                title: "Customer Care",
                desc: "24/7 dedicated support for your health needs.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-6 rounded-xl shadow-md border hover:shadow-xl"
              >
                {item.icon}
                <h4 className="text-xl font-semibold mt-4">{item.title}</h4>
                <p className="text-gray-600 mt-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 📣 Call to Action */}
        <section className="py-20 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white text-center">
          <motion.h2
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Join the <span className="text-yellow-300">PharmaStore</span> Family Today!
          </motion.h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="px-8 py-4 bg-white text-[#04c2b8] font-semibold rounded-lg shadow-lg hover:shadow-2xl transition-all"
          >
            Shop Now
          </motion.button>
        </section>
      </div>
      <Footer />
    </>
  );
}
