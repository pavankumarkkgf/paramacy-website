"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Products from "@/app/products/page";

const ShopNow: React.FC = () => {
  const router = useRouter();

  const handleViewOrders = () => {
    const userEmail = localStorage.getItem("user-email");
    if (!userEmail) {
      alert("Please login to view your orders.");
      return;
    }
    router.push("/orders"); // Navigate to Orders page
  };

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto p-6 mt-20">
        {/* Page Title */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center flex-1">Shop Now</h1>
          <button
            onClick={handleViewOrders}
            className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            My Orders
          </button>
        </div>

        {/* Products Component */}
        <Products />
      </main>

      <Footer />
    </>
  );
};

export default ShopNow;
