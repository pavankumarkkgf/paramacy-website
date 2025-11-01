"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Share2, Bookmark, Clock, Calendar, User, Eye, MessageCircle, ArrowRight, Star, Shield, CheckCircle } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const HealthCheckupCard = () => {
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const shortDescription =
    "Preventive care is better than cure. Here's why regular health checkups can save lives and transform your healthcare journey.";

  const fullContent = {
    introduction: "Regular health checkups are crucial for detecting potential health issues before they become serious. Preventive screenings such as blood pressure, cholesterol, blood sugar, and cancer screenings help in early diagnosis and better treatment outcomes.",
    
    benefits: [
      {
        title: "Early Disease Detection",
        description: "Identify chronic diseases like diabetes, heart disease, and hypertension at their earliest stages",
        icon: "🔍",
        stats: "89% success rate in early detection"
      },
      {
        title: "Health Monitoring",
        description: "Continuous tracking of vital parameters and lifestyle risk factors",
        icon: "📊",
        stats: "5x better health outcomes"
      },
      {
        title: "Preventive Guidance",
        description: "Personalized advice from healthcare professionals for maintaining optimal health",
        icon: "💡",
        stats: "60% reduction in healthcare costs"
      },
      {
        title: "Peace of Mind",
        description: "Regular assurance about your health status and proactive management",
        icon: "😌",
        stats: "95% patient satisfaction"
      }
    ],

    recommendations: [
      "Annual comprehensive health checkups for adults over 30",
      "Bi-annual checkups for individuals with family history of chronic diseases",
      "Quarterly monitoring for patients with existing health conditions",
      "Specialized screenings based on age, gender, and risk factors"
    ],

    statistics: [
      { value: "89%", label: "Early Detection Rate", color: "from-teal-500 to-emerald-500" },
      { value: "5x", label: "Better Outcomes", color: "from-blue-500 to-cyan-500" },
      { value: "60%", label: "Cost Savings", color: "from-purple-500 to-pink-500" },
      { value: "95%", label: "Patient Satisfaction", color: "from-orange-500 to-red-500" }
    ]
  };

  const authorInfo = {
    name: "Dr. Emily Rodriguez",
    specialization: "Senior Cardiologist & Preventive Medicine Specialist",
    experience: "15+ years",
    education: "MD, Harvard Medical School",
    achievements: "Published 50+ research papers on preventive healthcare",
    image: "👩‍⚕️"
  };

  const articleStats = {
    views: "15.2K",
    likes: "1.2K",
    shares: "458",
    comments: "127",
    readingTime: "6 min read",
    publishDate: "May 10, 2023"
  };

  const cardVariants = {
    initial: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -8 },
    tap: { scale: 0.98 }
  };

  const contentVariants = {
    collapsed: { height: 0, opacity: 0 },
    expanded: { height: "auto", opacity: 1 }
  };

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-blue-50/30 flex items-center justify-center p-4 py-12">
        <motion.div
          ref={cardRef}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full relative overflow-hidden border border-teal-100/50"
          variants={cardVariants}
          initial="initial"
          whileHover="hover"
          whileTap="tap"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {/* Background Decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-teal-100/40 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-100/30 to-transparent rounded-tr-full" />
          
          {/* Animated Glow Effect */}
          <motion.div 
            className="absolute -inset-2 bg-gradient-to-r from-teal-200 via-emerald-200 to-blue-200 rounded-3xl opacity-0 blur-xl"
            animate={{ opacity: isHovered ? 0.2 : 0 }}
            transition={{ duration: 0.4 }}
          />

          {/* Header Section */}
          <div className="relative z-10">
            {/* Category and Actions */}
            <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-3">
                <motion.span 
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Shield className="w-4 h-4" />
                  Prevention & Wellness
                </motion.span>
                
                <motion.span 
                  className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 text-xs font-medium px-3 py-1.5 rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <Star className="w-3 h-3 fill-orange-500" />
                  Featured
                </motion.span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => setIsLiked(!isLiked)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-full transition-all ${
                    isLiked 
                      ? 'bg-red-50 text-red-500' 
                      : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-all"
                >
                  <Share2 className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-full transition-all ${
                    isBookmarked 
                      ? 'bg-teal-50 text-teal-500' 
                      : 'bg-gray-100 text-gray-600 hover:bg-teal-50 hover:text-teal-500'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                </motion.button>
              </div>
            </div>

            {/* Title */}
            <motion.h1 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              The Critical Importance of Regular Health Checkups:{" "}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Your Shield Against Disease
              </span>
            </motion.h1>

            {/* Short Description */}
            <motion.p 
              className="text-xl text-gray-600 mb-8 leading-relaxed border-l-4 border-teal-500 pl-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {shortDescription}
            </motion.p>
          </div>

          {/* Article Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 p-6 bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl border border-teal-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 text-sm">
              <Eye className="w-4 h-4 text-teal-600" />
              <span className="font-semibold text-gray-700">{articleStats.views}</span>
              <span className="text-gray-500">Views</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
              <span className="font-semibold text-gray-700">{articleStats.likes}</span>
              <span className="text-gray-500">Likes</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Share2 className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-gray-700">{articleStats.shares}</span>
              <span className="text-gray-500">Shares</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MessageCircle className="w-4 h-4 text-purple-500" />
              <span className="font-semibold text-gray-700">{articleStats.comments}</span>
              <span className="text-gray-500">Comments</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-orange-500" />
              <span className="font-semibold text-gray-700">{articleStats.readingTime}</span>
            </div>
          </motion.div>

          {/* Expanded Content */}
          <AnimatePresence mode="wait">
            {expanded && (
              <motion.div
                key="expanded-content"
                variants={contentVariants}
                initial="collapsed"
                animate="expanded"
                exit="collapsed"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="space-y-8 mb-8"
              >
                {/* Introduction */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Regular Checkups Matter</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {fullContent.introduction}
                  </p>
                </motion.div>

                {/* Benefits Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Benefits</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {fullContent.benefits.map((benefit, index) => (
                      <motion.div
                        key={benefit.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * index }}
                        className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 transition-all group hover:shadow-lg"
                      >
                        <div className="flex items-start gap-4">
                          <motion.span 
                            className="text-2xl group-hover:scale-110 transition-transform"
                            whileHover={{ rotate: 5 }}
                          >
                            {benefit.icon}
                          </motion.span>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800 mb-2">{benefit.title}</h4>
                            <p className="text-gray-600 mb-3">{benefit.description}</p>
                            <div className="flex items-center gap-2 text-sm text-teal-600 font-semibold">
                              <CheckCircle className="w-4 h-4" />
                              {benefit.stats}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Statistics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-r from-slate-900 to-gray-900 rounded-2xl p-8 text-white"
                >
                  <h3 className="text-2xl font-bold mb-6 text-center">Impact Statistics</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {fullContent.statistics.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * index + 0.4 }}
                        className="text-center"
                      >
                        <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                          {stat.value}
                        </div>
                        <div className="text-gray-300 text-sm">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Recommendations */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Expert Recommendations</h3>
                  <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                    <ul className="space-y-3">
                      {fullContent.recommendations.map((rec, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index + 0.5 }}
                          className="flex items-center gap-3 text-gray-700"
                        >
                          <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                          {rec}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Author Info */}
          <motion.div 
            className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8 p-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-100"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="w-20 h-20 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg text-2xl"
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {authorInfo.image}
            </motion.div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-gray-800 text-lg">{authorInfo.name}</h4>
              <p className="text-teal-600 font-medium mb-2">{authorInfo.specialization}</p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span>🏥 {authorInfo.experience} experience</span>
                <span>🎓 {authorInfo.education}</span>
                <span>📚 {authorInfo.achievements}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                <Calendar className="w-4 h-4" />
                <span>{articleStats.publishDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{articleStats.readingTime}</span>
              </div>
            </div>
          </motion.div>

          {/* Action Button */}
          <motion.button
            onClick={handleToggle}
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Button Shine Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              animate={{ x: isHovered ? "100%" : "-100%" }}
              transition={{ duration: 0.8 }}
            />
            
            <span className="relative z-10 text-lg">
              {expanded ? "Show Less" : "Read Full Article"}
            </span>
            <motion.span
              className="relative z-10"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.span>
          </motion.button>

          {/* Progress Indicator */}
          <motion.div 
            className="h-2 bg-gray-100 rounded-full mt-6 overflow-hidden"
            initial={{ width: "0%" }}
            animate={{ width: expanded ? "100%" : "0%" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <div className="h-full bg-gradient-to-r from-teal-500 via-emerald-500 to-green-500" />
          </motion.div>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default HealthCheckupCard;