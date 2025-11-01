"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

interface BlogCardProps {
  title: string;
  description: string;
  fullText: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  description,
  fullText,
  author,
  date,
  readTime,
  category,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    initial: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -4 },
    tap: { scale: 0.98 }
  };

  const contentVariants = {
    collapsed: { height: 0, opacity: 0 },
    expanded: { height: "auto", opacity: 1 }
  };

  return (
    <motion.div
      className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full border border-gray-100 relative overflow-hidden"
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Background Gradient Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full" />
      
      {/* Animated Glow Effect */}
      <motion.div 
        className="absolute -inset-1 bg-gradient-to-r from-blue-200 to-teal-200 rounded-3xl opacity-0 blur-lg"
        animate={{ opacity: isHovered ? 0.3 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Category Badge */}
      <motion.span 
        className="inline-block bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4 shadow-lg relative z-10"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        💊 {category}
      </motion.span>

      {/* Title */}
      <motion.h2 
        className="text-2xl font-bold text-gray-800 mb-4 leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {title}
      </motion.h2>

      {/* Description */}
      <motion.p 
        className="text-gray-600 mb-6 leading-relaxed text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {description}
      </motion.p>

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            variants={contentVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="mb-6"
          >
            <motion.p
              className="text-gray-700 leading-relaxed border-l-4 border-teal-500 pl-4 py-2 bg-blue-50 rounded-r-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              {fullText}
            </motion.p>
            
            {/* Key Points */}
            <motion.div 
              className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg border border-blue-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                Key Benefits:
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Same active ingredients as branded drugs</li>
                <li>• Cost-effective healthcare solution</li>
                <li>• Regulatory approved and safe</li>
                <li>• Recommended by healthcare professionals</li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Author Info */}
      <motion.div 
        className="flex items-center space-x-4 mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100"
        whileHover={{ 
          backgroundColor: "rgba(59, 130, 246, 0.1)",
          scale: 1.01
        }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.div 
          className="w-12 h-12 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-white font-bold text-lg">MC</span>
        </motion.div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-800 truncate">{author}</h4>
          <p className="text-sm text-gray-600 truncate">Pharmacology Expert</p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-sm text-gray-500">{date}</p>
          <p className="text-sm text-gray-500">{readTime}</p>
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 relative overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Button Shine Effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          animate={{ x: isHovered ? "100%" : "-100%" }}
          transition={{ duration: 0.8 }}
        />
        
        <span className="relative z-10">
          {expanded ? "Show Less" : "Read Full Article"}
        </span>
        <motion.span
          className="relative z-10"
          animate={{ x: isHovered ? 5 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {expanded ? "↑" : "→"}
        </motion.span>
      </motion.button>

      {/* Progress Indicator */}
      <motion.div 
        className="h-1 bg-blue-100 rounded-full mt-4 overflow-hidden"
        initial={{ width: "0%" }}
        animate={{ width: expanded ? "100%" : "0%" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="h-full bg-gradient-to-r from-blue-500 to-teal-500" />
      </motion.div>
    </motion.div>
  );
};

export default function Page() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
        <BlogCard
          title="Understanding Generic Medicines"
          description="Learn why generic medicines are safe, effective, and a great alternative to branded drugs."
          fullText="Generic medicines contain the same active ingredients as branded medicines and are equally effective. They are approved by regulatory authorities after thorough testing and provide patients with affordable healthcare options. Doctors and pharmacists often recommend them as a cost-effective solution without compromising on quality or safety."
          author="Dr. Michael Chen"
          date="April 2, 2023"
          readTime="7 min read"
          category="Medicines"
        />
      </div>
      <Footer />
    </>
  );
}