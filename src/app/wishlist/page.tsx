"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Product } from "../products/page";
import { Heart, ShoppingBag, Eye, Trash2, ArrowRight, Search, Share2 } from "lucide-react";

interface WishlistStats {
  totalItems: number;
  totalValue: number;
  discountedValue: number;
  averageDiscount: number;
}

const WishlistPage: React.FC = () => {
  const router = useRouter();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [filteredWishlist, setFilteredWishlist] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "discount" | "brand">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);

  // Get unique brands
  const brands = Array.from(new Set(wishlist.map(item => item.brand)));

  // Calculate statistics
  const calculateStats = useCallback((): WishlistStats => {
    const totalItems = wishlist.length;
    const totalValue = wishlist.reduce((sum, item) => sum + item.price, 0);
    const discountedValue = wishlist.reduce(
      (sum, item) => sum + (item.price - (item.price * (item.discount || 0)) / 100),
      0
    );
    const averageDiscount = wishlist.length > 0
      ? wishlist.reduce((sum, item) => sum + (item.discount || 0), 0) / wishlist.length
      : 0;
    return { totalItems, totalValue, discountedValue, averageDiscount };
  }, [wishlist]);

  const stats = calculateStats();

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem("pharmacy-wishlist");
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    setIsLoading(false);
  }, []);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) localStorage.setItem("pharmacy-wishlist", JSON.stringify(wishlist));
  }, [wishlist, isLoading]);

  // Filter and sort wishlist
  useEffect(() => {
    let filtered = wishlist.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    filtered.sort((a, b) => {
      let aValue: any = a[sortBy];
      let bValue: any = b[sortBy];

      if (sortBy === "price") {
        aValue = a.price - (a.price * (a.discount || 0) / 100);
        bValue = b.price - (b.price * (b.discount || 0) / 100);
      }

      return sortOrder === "asc" ? (aValue > bValue ? 1 : -1) : (aValue < bValue ? 1 : -1);
    });

    setFilteredWishlist(filtered);
  }, [wishlist, searchTerm, sortBy, sortOrder, selectedBrands]);

  const removeFromWishlist = (id: number) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
  };

  const addToCart = (product: Product) => {
    const existingCart = JSON.parse(localStorage.getItem("pharmacy-cart") || "[]");
    const existingItem = existingCart.find((item: Product) => item.id === product.id);
    if (existingItem) existingItem.quantity = (existingItem.quantity || 1) + 1;
    else existingCart.push({ ...product, quantity: 1 });
    localStorage.setItem("pharmacy-cart", JSON.stringify(existingCart));
    alert(`${product.name} added to cart!`);
  };

  const shareWishlist = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Pharmacy Wishlist',
        text: `Check out my wishlist of ${wishlist.length} products!`,
        url: window.location.href,
      });
    } else setShowShareModal(true);
  };

  const toggleBrandFilter = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedBrands([]);
    setSortBy("name");
    setSortOrder("asc");
  };

  const calculateDiscountedPrice = (price: number, discount: number) =>
    discount > 0 ? (price - price * (discount / 100)).toFixed(2) : price.toFixed(2);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (wishlist.length === 0) return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-6 bg-red-50 rounded-full flex items-center justify-center">
          <Heart className="w-12 h-12 text-red-400" fill="currentColor" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Wishlist is Empty</h1>
        <p className="text-gray-600 mb-8">
          Start exploring our pharmacy products and add items you love to your wishlist.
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

        {/* Header with Back button */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-all duration-200"
            >
              ← Back
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-600 mt-2">{wishlist.length} items saved for later</p>
            </div>
          </div>
          <button
            onClick={shareWishlist}
            className="mt-4 sm:mt-0 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Wishlist
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600">Total Items</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalItems}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600">Total Value</p>
            <p className="text-2xl font-bold text-gray-900">₹{stats.totalValue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600">Discounted Value</p>
            <p className="text-2xl font-bold text-green-600">₹{stats.discountedValue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600">Avg. Discount</p>
            <p className="text-2xl font-bold text-red-600">{stats.averageDiscount.toFixed(1)}%</p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search in wishlist..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="discount">Discount</option>
                <option value="brand">Brand</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-all duration-200"
              >
                {sortOrder === "asc" ? "↑" : "↓"}
              </button>
              {(searchTerm || selectedBrands.length > 0) && (
                <button
                  onClick={clearAllFilters}
                  className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-all duration-200"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Brand Filters */}
          {brands.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Filter by Brand:</p>
              <div className="flex flex-wrap gap-2">
                {brands.map(brand => (
                  <button
                    key={brand}
                    onClick={() => toggleBrandFilter(brand)}
                    className={`px-3 py-1 rounded-full text-sm border transition-all duration-200 ${
                      selectedBrands.includes(brand)
                        ? "bg-blue-100 text-blue-700 border-blue-300"
                        : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredWishlist.map(product => {
            const discountedPrice = calculateDiscountedPrice(product.price, product.discount);
            return (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="relative">
                  <img src={product.image || "/api/placeholder/300/200"} alt={product.name} className="h-48 w-full object-cover"/>
                  {product.discount > 0 && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      -{product.discount}%
                    </span>
                  )}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 bg-white/90 text-red-500 p-1 rounded-full hover:bg-white transition-all duration-200"
                  >
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-2">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{product.brand}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-green-600 font-bold text-lg">₹{discountedPrice}</span>
                      {product.discount > 0 && (
                        <span className="text-gray-400 line-through text-sm">₹{product.price}</span>
                      )}
                    </div>
                    {product.discount > 0 && (
                      <span className="text-red-500 text-sm font-medium">Save {product.discount}%</span>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => router.push(`/products/${product.id}`)}
                      className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 text-sm transition-all duration-200 flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4 mr-1"/>
                      View
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-sm transition-all duration-200 flex items-center justify-center"
                    >
                      <ShoppingBag className="w-4 h-4 mr-1"/>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Share Modal */}
        {showShareModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-bold mb-4">Share Your Wishlist</h3>
              <p className="text-gray-600 mb-4">Copy the link below to share your wishlist:</p>
              <div className="flex gap-2">
                <input type="text" value={window.location.href} readOnly className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"/>
                <button
                  onClick={() => {navigator.clipboard.writeText(window.location.href); alert("Link copied!"); setShowShareModal(false);}}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Copy
                </button>
              </div>
              <button onClick={() => setShowShareModal(false)} className="mt-4 text-gray-600 hover:text-gray-800">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
