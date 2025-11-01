"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Mail, Phone, MessageSquare } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const faqs = [
  {
    question: "What is an online pharmacy?",
    answer:
      "An online pharmacy allows you to order medicines, health products, and wellness essentials through the internet and get them delivered to your doorstep. We provide a convenient, secure, and reliable platform for all your healthcare needs.",
    category: "General"
  },
  {
    question: "Do I need a prescription to order medicines?",
    answer:
      "Yes, for prescription-based medicines, you'll need to upload a valid prescription from a licensed doctor before placing your order. We verify all prescriptions to ensure your safety and compliance with regulations.",
    category: "Orders"
  },
  {
    question: "How long does delivery take?",
    answer:
      "Most orders are delivered within 24–48 hours depending on your location and product availability. For metro cities, we offer same-day delivery on orders placed before 2 PM. You'll receive real-time updates about your order status.",
    category: "Delivery"
  },
  {
    question: "Are generic medicines safe?",
    answer:
      "Yes, generic medicines are safe, effective, and approved by regulatory authorities. They contain the same active ingredients as branded drugs and work identically but are more affordable. All our medicines undergo strict quality checks.",
    category: "Medicines"
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you'll receive a tracking link via email or SMS. You can also track it in the 'Orders' section of your account. Our tracking system provides real-time updates on your delivery status.",
    category: "Orders"
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept various payment methods including credit/debit cards, net banking, UPI, and cash on delivery. All online transactions are secured with advanced encryption technology for your safety.",
    category: "Payments"
  },
  {
    question: "Can I return medicines?",
    answer:
      "Due to safety reasons, we cannot accept returns of medicines once delivered. However, if you receive a damaged, expired, or incorrect product, please contact our support team within 24 hours for resolution.",
    category: "Returns"
  },
  {
    question: "Do you offer medical advice?",
    answer:
      "While our platform provides information about medicines and health products, we recommend consulting with a healthcare professional for medical advice. We have partnered with licensed doctors for online consultations which you can book through our platform.",
    category: "Services"
  },
];

const categories = ["All", "General", "Orders", "Delivery", "Medicines", "Payments", "Returns", "Services"];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = activeCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center mb-12 mt-10"
          >
            <div className="inline-flex items-center justify-center p-3 bg-[#04c2b8]/10 rounded-full mb-6">
              <HelpCircle className="w-8 h-8 text-[#04c2b8]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-[#04c2b8]">Questions</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find answers to common queries about our pharmacy services,
              medicines, and delivery process.
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-[#04c2b8] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-4 mb-16">
            {filteredFAQs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl border border-gray-100 overflow-hidden transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#04c2b8]/10 p-2 rounded-lg mt-0.5">
                      <HelpCircle className="w-5 h-5 text-[#04c2b8]" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-semibold text-[#04c2b8] bg-[#04c2b8]/10 px-2 py-1 rounded-full">
                        {faq.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mt-2 group-hover:text-[#04c2b8] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 ml-4"
                  >
                    <ChevronDown className="w-6 h-6 text-gray-500 group-hover:text-[#04c2b8] transition-colors" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="px-6 pb-5 text-gray-600 ml-14"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Support CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-[#04c2b8] to-[#03afa6] rounded-2xl p-8 md:p-10 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="mb-6 opacity-90">Our support team is here to help you with any questions</p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a 
                href="tel:+919876543210" 
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-5 py-3 rounded-lg transition-colors"
              >
                <Phone size={18} />
                Call Support
              </a>
              <a 
                href="mailto:support@example.com" 
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-5 py-3 rounded-lg transition-colors"
              >
                <Mail size={18} />
                Email Us
              </a>
              <a 
                href="/contact" 
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-5 py-3 rounded-lg transition-colors"
              >
                <MessageSquare size={18} />
                Live Chat
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}