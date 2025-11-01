"use client";
import { motion, useInView, Variants, Transition } from "framer-motion";
import { useRef } from "react";
import { 
  Facebook,  Instagram, Mail, Phone, MapPin, 
  Heart, ArrowRight, Shield, Truck, Headphones 
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });


// typed transitions
const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 15,
};

const iconSpringTransition: Transition = {
  type: "spring",
  stiffness: 150,
  damping: 12,
};

// container variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// item variants
const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: springTransition,
  },
};

// icon variants
const iconVariants: Variants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: iconSpringTransition,
  },
};


  return (
    <footer 
      ref={ref}
      className="relative bg-gradient-to-b from-white to-gray-50 backdrop-blur-md border-t border-gray-200/70 shadow-inner mt-16 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#04c2b8]/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[#04a5c2]/5 rounded-full blur-3xl"></div>
      
      {/* Trust badges section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-gray-200/50"
      >
        {[
          { icon: Shield, text: "100% Secure Payments", color: "text-green-500" },
          { icon: Truck, text: "Free Delivery Above ₹999", color: "text-blue-500" },
          { icon: Headphones, text: "24/7 Customer Support", color: "text-purple-500" },
          { icon: Heart, text: "Authentic Medicines", color: "text-red-500" }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, transition: { type: "spring", stiffness: 300 } }}
            className="flex flex-col items-center text-center p-4 bg-white/50 rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`p-3 rounded-full ${item.color} bg-opacity-10 mb-3`}
            >
              <item.icon className="w-6 h-6" />
            </motion.div>
            <span className="text-sm font-medium text-gray-700">{item.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10 relative z-10">
        {/* Brand / Logo */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 mb-4"
          >
            <motion.div
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src="/logo.png"
                alt="PharmaStore Logo"
                width={40}
                height={40}
                className="rounded-md drop-shadow-md"
              />
            </motion.div>
            <motion.span 
              className="text-xl font-bold bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] bg-clip-text text-transparent"
              whileHover={{ 
                backgroundPosition: "100%",
                transition: { duration: 0.8, ease: "easeInOut" }
              }}
              style={{ 
                backgroundSize: "200% 100%",
              }}
            >
              PharmaStore
            </motion.span>
          </motion.div>
          <motion.p 
            variants={itemVariants}
            className="text-gray-600 mt-4 text-sm leading-relaxed"
          >
            Your trusted online pharmacy, delivering medicines and healthcare products at your doorstep with care and precision.
          </motion.p>
          
          {/* Newsletter Subscription */}
          <motion.div 
            variants={itemVariants}
            className="mt-6"
          >
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Stay Updated</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-[#04c2b8]"
              />
              <a href="mailto:pb001155@gmail.com">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTimeout(() => {
                      window.location.reload(); // ✅ refresh after click
                    }, 500); // delay so mail client opens first
                  }}
                  className="bg-gradient-to-r from-[#04c2b8] to-[#04a5c2] text-white p-2 rounded-r-lg"
                >
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
              </a>

            </div>
          </motion.div>
        </motion.div>
{/* Quick Links */}
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate={isInView ? "visible" : "hidden"}
>
  <motion.h3 
    variants={itemVariants}
    className="text-lg font-semibold text-gray-800 mb-4 relative inline-block"
  >
    Quick Links
    <motion.div 
      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2]"
      initial={{ width: 0 }}
      whileInView={{ width: "100%" }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
    />
  </motion.h3>

  <ul className="space-y-2 text-gray-600 text-sm">
    {[
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Contact", path: "/contact" },
      { name: "FAQs", path: "/faqs" },
      { name: "Blogs", path: "/blogs" },
    ].map((link, i) => (
      <motion.li
        key={i}
        variants={itemVariants}
        whileHover={{ x: 5, color: "#04c2b8" }}
        transition={{ type: "spring", stiffness: 300 }}
        className="cursor-pointer flex items-center group"
      >
        <motion.span 
          className="w-2 h-2 bg-[#04c2b8] rounded-full mr-2 opacity-0 group-hover:opacity-100"
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 0.3 }}
        />
        <Link href={link.path}>{link.name}</Link>
      </motion.li>
    ))}
  </ul>
</motion.div>

        {/* Contact Info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h3 
            variants={itemVariants}
            className="text-lg font-semibold text-gray-800 mb-4 relative inline-block"
          >
            Contact Us
            <motion.div 
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2]"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            />
          </motion.h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <motion.li 
              variants={itemVariants}
              className="flex items-start space-x-2"
            >
              <motion.div
                variants={iconVariants}
                className="mt-0.5 p-1 bg-[#04c2b8]/10 rounded-full"
              >
                <MapPin className="w-4 h-4 text-[#04c2b8]" />
              </motion.div>
              <span>123 Health Street, Hyderabad, India</span>
            </motion.li>
            <motion.li 
              variants={itemVariants}
              className="flex items-start space-x-2"
            >
              <motion.div
                variants={iconVariants}
                className="mt-0.5 p-1 bg-[#04c2b8]/10 rounded-full"
              >
                <Phone className="w-4 h-4 text-[#04c2b8]" />
              </motion.div>
              <span>+91 98765 43210</span>
            </motion.li>
            <motion.li 
              variants={itemVariants}
              className="flex items-start space-x-2"
            >
              <motion.div
                variants={iconVariants}
                className="mt-0.5 p-1 bg-[#04c2b8]/10 rounded-full"
              >
                <Mail className="w-4 h-4 text-[#04c2b8]" />
              </motion.div>
              <span>support@pharmastore.com</span>
            </motion.li>
          </ul>
        </motion.div>

       {/* Social Media */}
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate={isInView ? "visible" : "hidden"}
>
  <motion.h3 
    variants={itemVariants}
    className="text-lg font-semibold text-gray-800 mb-4 relative inline-block"
  >
    Follow Us
    <motion.div 
      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2]"
      initial={{ width: 0 }}
      whileInView={{ width: "100%" }}
      transition={{ duration: 0.5, delay: 0.5 }}
      viewport={{ once: true }}
    />
  </motion.h3>
  <motion.p 
    variants={itemVariants}
    className="text-gray-600 text-sm mb-4"
  >
    Connect with us on social media for updates and health tips.
  </motion.p>

  <div className="flex space-x-3">
    {[
      { Icon: Facebook, color: "hover:bg-blue-600", href: "https://facebook.com/yourpage" },
      { Icon: Instagram, color: "hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-600 hover:to-orange-500", href: "https://instagram.com/nirvixa2025" },
      // { Icon: Linkedin, color: "hover:bg-blue-500", href: "https://linkedin.com/in/yourprofile" },
      // { Icon: Github, color: "hover:bg-gray-800", href: "https://github.com/yourrepo" },
    ].map(({ Icon, color, href }, i) => (
      <motion.a
        key={i}
        variants={itemVariants}
        whileHover={{ 
          scale: 1.2, 
          y: -5,
          rotate: [0, -5, 0],
          transition: { type: "spring", stiffness: 400 }
        }}
        whileTap={{ scale: 0.9 }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`p-3 bg-gray-100 rounded-full text-gray-600 ${color} hover:text-white transition-all duration-300 shadow-sm`}
      >
        <Icon className="w-5 h-5" />
      </motion.a>
    ))}
  </div>
</motion.div>

      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-gray-200/50 mt-10 py-6 text-center relative"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <motion.div 
            className="text-gray-500 text-sm mb-4 md:mb-0"
            whileHover={{ color: "#04c2b8" }}
          >
            © {new Date().getFullYear()} <span className="text-[#04c2b8] font-medium">Appu Medical</span>. All rights reserved.
          </motion.div>
          
          <div className="flex space-x-6 text-xs text-gray-500">
            {["Privacy Policy", "Terms of Service", "Return Policy", "Shipping Info"].map((item, i) => (
              <motion.span
                key={i}
                whileHover={{ color: "#04c2b8", scale: 1.05 }}
                className="cursor-pointer"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
        
        {/* Animated decorative element */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#04c2b8] to-[#04a5c2]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ originX: 0 }}
        />
      </motion.div>
    </footer>
  );
}