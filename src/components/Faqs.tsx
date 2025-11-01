"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus, FaShieldAlt, FaTruck, FaUserMd, FaCreditCard, FaHeadset, FaMedkit } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    q: "What is MedPharma and how does it work?",
    a: "MedPharma is a licensed online pharmacy that provides authentic medicines, health products, and online consultations with certified healthcare professionals. You can order medicines, upload prescriptions, and get doorstep delivery across India.",
    icon: FaMedkit
  },
  {
    id: 2,
    q: "Are the medicines sold on MedPharma genuine?",
    a: "Yes, all medicines are 100% genuine. We source directly from authorized distributors and manufacturers, with every product verified by licensed pharmacists before dispatch.",
    icon: FaShieldAlt
  },
  {
    id: 3,
    q: "Do I need a prescription to order medicines?",
    a: "Prescription is required only for Schedule H, H1, and X drugs. Over-the-counter (OTC) medicines and wellness products can be ordered without a prescription.",
    icon: FaUserMd
  },
  {
    id: 4,
    q: "How do I upload my prescription?",
    a: "You can upload your prescription as an image (JPG, PNG) or PDF during checkout. Alternatively, you can WhatsApp it to us after placing your order for verification.",
    icon: FaUserMd
  },
  {
    id: 5,
    q: "What payment methods do you accept?",
    a: "We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (available in select areas). All online payments are secure and encrypted.",
    icon: FaCreditCard
  },
  {
    id: 6,
    q: "How long does delivery take?",
    a: "Delivery typically takes 24-48 hours in metro cities and 2-5 business days in other areas. Express delivery options are available in major cities.",
    icon: FaTruck
  },
  {
    id: 7,
    q: "Is there a delivery charge?",
    a: "Free delivery on all orders above ₹499. For orders below ₹499, a nominal delivery charge of ₹49 applies.",
          icon: FaTruck
  },
  {
    id: 8,
    q: "Can I return or exchange medicines?",
    a: "Due to regulatory guidelines, medicines cannot be returned or exchanged unless there was a delivery error, damaged product, or expiry issue. Contact support within 24 hours of delivery.",
    icon: FaCreditCard
  },
  {
    id: 9,
    q: "How can I consult with a doctor online?",
    a: "You can book online consultations with certified doctors through our platform. Choose your preferred doctor, select a time slot, and have a video/audio consultation from home.",
    icon: FaUserMd
  },
  {
    id: 10,
    q: "How do I contact customer support?",
    a: "Reach us via live chat on our website, email at support@medpharma.com, or call our toll-free number between 9 AM - 9 PM. We're here to help 7 days a week.",
    icon: FaHeadset
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const toggleFAQ = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const categories = ["All", ...new Set(faqs.map(faq => faq.category))];

  const filteredFaqs = activeCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      } 
    }
  };

  const accordionVariants = {
    closed: { 
      height: 0,
      opacity: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    open: { 
      height: "auto",
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  const iconVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 }
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg"
          >
            <FaMedkit className="text-white text-2xl" />
          </motion.div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-transparent bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quick answers to common questions about our services and support
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {filteredFaqs.map((faq, index) => {
            const IconComponent = faq.icon;
            const isOpen = openIndex === faq.id;
            
            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                whileHover={{ y: -2 }}
              >
                <motion.button
                  className="w-full flex items-start gap-4 px-6 py-5 text-left focus:outline-none group"
                  onClick={() => toggleFAQ(faq.id)}
                  whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center text-white shadow-lg mt-1">
                    <IconComponent className="text-sm" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-lg pr-12 group-hover:text-blue-600 transition-colors">
                      {faq.q}
                    </h3>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full my-3" />
                          <p className="text-gray-600 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.div
                    variants={iconVariants}
                    animate={isOpen ? "open" : "closed"}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg mt-1"
                  >
                    {isOpen ? <FaMinus className="text-xs" /> : <FaPlus className="text-xs" />}
                  </motion.div>
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Support CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
            <p className="text-blue-100 mb-6">
              Our support team is here to help you get the answers you need
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <FaHeadset />
                Contact Support
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <FaUserMd />
                Online Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;