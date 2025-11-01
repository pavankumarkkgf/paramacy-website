"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Heart, ShoppingBag, Eye, Trash2 } from "lucide-react";

// ✅ Define Product interface locally
interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  discount?: number;
  image: string;
  category?: string;
  stock?: number;
  brand?: string;
}

const WishlistPage: React.FC = () => {
  const router = useRouter();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [filteredWishlist, setFilteredWishlist] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("pharmacy-wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist) as Product[]);
    } catch (error) {
      console.error("Error loading wishlist:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save wishlist on changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("pharmacy-wishlist", JSON.stringify(wishlist));
      setFilteredWishlist(wishlist); // initialize filtered list
    }
  }, [wishlist, isLoading]);

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (product: Product) => {
    const existingCart = JSON.parse(
      localStorage.getItem("pharmacy-cart") || "[]"
    ) as (Product & { quantity?: number })[];
    const existingItem = existingCart.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("pharmacy-cart", JSON.stringify(existingCart));
    alert(`${product.name} added to cart!`);
  };

  const calculateDiscountedPrice = (price: number, discount = 0) =>
    discount > 0 ? (price - price * (discount / 100)).toFixed(2) : price.toFixed(2);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (wishlist.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-red-50 rounded-full flex items-center justify-center">
            <Heart className="w-12 h-12 text-red-400" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Your Wishlist is Empty
          </h1>
          <p className="text-gray-600 mb-8">
            Start exploring our pharmacy products and add items you love to
            your wishlist.
          </p>
          <button
            onClick={() => router.push("/shop")}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium flex items-center justify-center mx-auto"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Browse Products
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredWishlist.map((product) => {
            const discountedPrice = calculateDiscountedPrice(
              product.price,
              product.discount
            );
            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <Image
                    src={product.image || "/api/placeholder/300/200"}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="h-48 w-full object-cover"
                  />
                 {product.discount && product.discount > 0 && (
  <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
    -{product.discount}%
  </span>
)}

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 bg-white/90 text-red-500 p-1 rounded-full hover:bg-white"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">{product.brand}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-green-600 font-bold text-lg">
                        ₹{discountedPrice}
                      </span>
                      {product.discount && product.discount > 0 && (
  <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
    -{product.discount}%
  </span>
)}

                    </div>
                    {product.discount && product.discount > 0 && (
  <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
    -{product.discount}%
  </span>
)}

                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => router.push(`/products/${product.id}`)}
                      className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 text-sm flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4 mr-1" /> View
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-sm flex items-center justify-center"
                    >
                      <ShoppingBag className="w-4 h-4 mr-1" /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Share Modal */}
        {showShareModal && typeof window !== "undefined" && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-bold mb-4">Share Your Wishlist</h3>
              <p className="text-gray-600 mb-4">
                Copy the link below to share your wishlist:
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={window.location.href}
                  readOnly
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied!");
                    setShowShareModal(false);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Copy
                </button>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="mt-4 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
