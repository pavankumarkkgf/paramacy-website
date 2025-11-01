"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Send, Clock, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_mobile: "",
    user_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | "">("");

  // handle input change
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        e.target as HTMLFormElement,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          setFormData({ user_name: "", user_mobile: "", user_email: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error.text);
          setLoading(false);
          setStatus("error");
        }
      );
  };

  return (
    <>
      <Navbar />
      <section className="relative py-20 px-6 bg-gradient-to-br from-white via-white to-[#04a5c2]/10 min-h-screen">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 -z-10">
          <div className="bg-[#04a5c2]/10 w-80 h-80 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 left-0 -z-10">
          <div className="bg-[#04a5c2]/5 w-96 h-96 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start mt-10">
          {/* LEFT SIDE - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h1>
              <p className="text-lg text-gray-600 max-w-md">
                Have questions about our services? We're here to help. Reach out
                to us and our team will respond promptly.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <motion.div
                className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-[#04a5c2]/10 p-3 rounded-lg">
                  <Phone className="text-[#04a5c2] w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Phone</h4>
                  <a
                    href="tel:+919876543210"
                    className="text-[#04a5c2] hover:underline text-lg"
                  >
                    +91 98765 43210
                  </a>
                  <p className="text-sm text-gray-500 mt-1">
                    Mon to Fri, 9am to 6pm
                  </p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-[#04a5c2]/10 p-3 rounded-lg">
                  <Mail className="text-[#04a5c2] w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <a
                    href="mailto:example@gmail.com"
                    className="text-[#04a5c2] hover:underline text-lg"
                  >
                    example@gmail.com
                  </a>
                  <p className="text-sm text-gray-500 mt-1">
                    Send us your query anytime
                  </p>
                </div>
              </motion.div>

              {/* Address */}
              <motion.div
                className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-[#04a5c2]/10 p-3 rounded-lg">
                  <MapPin className="text-[#04a5c2] w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Office</h4>
                  <p className="text-gray-700">Bengaluru, Karnataka</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Come say hello at our office
                  </p>
                </div>
              </motion.div>

              {/* Response Time */}
              <motion.div
                className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-[#04a5c2]/10 p-3 rounded-lg">
                  <Clock className="text-[#04a5c2] w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Response Time</h4>
                  <p className="text-gray-700">Within 24 hours</p>
                  <p className="text-sm text-gray-500 mt-1">
                    We guarantee a quick response
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-[#04a5c2]/10 p-2 rounded-lg">
                <MessageSquare className="text-[#04a5c2] w-5 h-5" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">
                Send us a message
              </h3>
            </div>
            <p className="text-gray-500 mb-8">
              Fill out the form below and we'll get back to you soon
            </p>

            <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#04a5c2] focus:border-[#04a5c2] outline-none transition"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Mobile */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="user_mobile"
                    value={formData.user_mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#04a5c2] focus:border-[#04a5c2] outline-none transition"
                    placeholder="+91 12345 67890"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    value={formData.user_email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#04a5c2] focus:border-[#04a5c2] outline-none transition"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#04a5c2] focus:border-[#04a5c2] outline-none transition resize-none"
                  placeholder="Please describe your requirements or questions..."
                ></textarea>
              </div>

              {/* Submit */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 25px -5px rgba(4, 165, 194, 0.3)",
                }}
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-lg font-semibold text-white shadow-lg 
                  ${
                    loading
                      ? "bg-[#04a5c2]/70 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#04a5c2] to-[#0389a3]"
                  } flex items-center justify-center gap-2`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </motion.button>
            </form>

            {/* Feedback */}
            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${
                    status === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <p className="font-medium">
                      {status === "success"
                        ? "Message sent successfully!"
                        : "Failed to send message. Please try again."}
                    </p>
                    <p className="text-sm mt-1">
                      {status === "success"
                        ? "We'll get back to you within 24 hours."
                        : "You can also try contacting us directly via phone or email."}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      {/* <Footer /> */}
    </>
  );
};

export default ContactForm;
