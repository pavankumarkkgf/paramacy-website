"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";

const blogs = [
  {
    id: 1,
    title: "5 Tips for a Healthier Lifestyle",
    excerpt:
      "Discover simple and practical steps you can take to boost your overall health and wellbeing every day.",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "healthier-lifestyle",
    date: "March 15, 2023",
    readTime: "5 min read",
    author: "Dr. Sarah Johnson",
    category: "Wellness",
  },
  {
    id: 2,
    title: "Understanding Generic Medicines",
    excerpt:
      "Learn why generic medicines are safe, effective, and a great alternative to branded drugs.",
    image:
      "https://images.unsplash.com/photo-1580281657521-4c4f1f88fd3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "generic-medicines",
    date: "April 2, 2023",
    readTime: "7 min read",
    author: "Dr. Michael Chen",
    category: "Medicines",
  },
  {
    id: 3,
    title: "Importance of Regular Health Checkups",
    excerpt:
      "Preventive care is better than cure. Here's why regular health checkups can save lives.",
    image:
      "https://images.unsplash.com/photo-1576765607924-bf91e6d2f9e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "regular-checkups",
    date: "May 10, 2023",
    readTime: "6 min read",
    author: "Dr. Emily Rodriguez",
    category: "Prevention",
  },
];

export default function BlogsPage() {
  return (
   <>
   <Navbar />
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-center mb-16 mt-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Health <span className="text-[#04c2b8]">Insights</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert advice, latest research, and practical tips for your health and wellness journey.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
            >
              {/* Blog Image */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#04c2b8] text-white text-xs font-medium rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[#04c2b8] transition-colors">
                  {blog.title}
                </h2>
                <p className="text-gray-600 mb-4 flex-1">{blog.excerpt}</p>
                
                {/* Meta Information */}
                <div className="flex items-center text-sm text-gray-500 mb-4 flex-wrap gap-2">
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    <span>{blog.author}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    <span>{blog.date}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center">
                    <Clock size={14} className="mr-1" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
                
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="inline-flex items-center text-[#04c2b8] font-semibold group mt-auto"
                >
                  Read More
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
    </>
  );
}