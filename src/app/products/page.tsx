"use client";

import React, { useEffect, useState, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { 
  Search, ShoppingCart, Heart, Star, Filter, X, Eye, 
  Truck, Shield, Clock, Zap, TrendingUp, Crown, Sparkles, ArrowRight,
  CheckCircle, RotateCcw, Award, Menu
} from "lucide-react";
import Image from "next/image";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  discount: number;
  image: string;
  category: string;
  stock: number;
  brand: string;
  rating: number;
  reviews: number;
  ingredients?: string;
  usage_instructions?: string;
  side_effects?: string;
  is_featured?: boolean;
  is_trending?: boolean;
  expiry_date?: string;
}

interface CartItem extends Product {
  quantity: number;
}

type WishlistItem = Product; // cleaner, no empty interface


// Categories list
const categories = [
  { name: "Tablet", icon: "💊" },
  { name: "Syrup", icon: "🍯" },
  { name: "Ointment", icon: "🧴" },
  { name: "Cream", icon: "💆" },
  { name: "Chocolate", icon: "🍫" },
  { name: "Shampoo", icon: "🧴" },
  { name: "Soap", icon: "🧼" },
  { name: "Balm", icon: "🌿" },
  { name: "Toothpaste/Brush", icon: "🦷" },
  { name: "ORS", icon: "💧" },
  { name: "Diaper for Adult and Baby", icon: "👶" },
  { name: "Perfume", icon: "💫" },
  { name: "Tynor Belts", icon: "🩹" },
  { name: "Bandages", icon: "🩺" },
  { name: "Baby Powder", icon: "👶" },
  { name: "Health Facts", icon: "📚" },
  { name: "Women Care", icon: "👩" },
  { name: "Oil", icon: "🛢️" },
  { name: "Injuries", icon: "🤕" },
  { name: "Drops", icon: "💧" },
  { name: "Lotions", icon: "🧴" },
  { name: "Container", icon: "📦" },
  { name: "Spray", icon: "💨" },
  { name: "Hair Care", icon: "💇" },
  { name: "Baby Products", icon: "🍼" },
  { name: "Home Remedies", icon: "🏠" },
  { name: "Arthrospores", icon: "🔬" },
];

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity, icon: "💰" },
  { label: "Under ₹100", min: 0, max: 100, icon: "💸" },
  { label: "₹100 - ₹500", min: 100, max: 500, icon: "📊" },
  { label: "₹500 - ₹1000", min: 500, max: 1000, icon: "💎" },
  { label: "Over ₹1000", min: 1000, max: Infinity, icon: "👑" }
];

const sortOptions = [
  { value: "name", label: "Alphabetical", icon: "🔤" },
  { value: "price-low", label: "Price: Low to High", icon: "⬆️" },
  { value: "price-high", label: "Price: High to Low", icon: "⬇️" },
  { value: "rating", label: "Top Rated", icon: "⭐" },
  { value: "trending", label: "Trending", icon: "🔥" },
  { value: "featured", label: "Featured", icon: "💎" }
];

const Products: React.FC = () => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("All Prices");
  const [sortBy, setSortBy] = useState<string>("name");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showCategoryDrawer, setShowCategoryDrawer] = useState(false);

  // Show notification
  const showNotification = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase.from("products").select("*");
        if (!error && data) {
          const productsWithDefaults = data.map(p => ({
            ...p,
            stock: p.stock || Math.floor(Math.random() * 50) + 1,
            brand: p.brand || "Generic Brand",
            rating: p.rating || Math.floor(Math.random() * 20 + 30) / 10, // 3.0-5.0
            reviews: p.reviews || Math.floor(Math.random() * 1000),
            is_featured: Math.random() > 0.7,
            is_trending: Math.random() > 0.8
          }));
          setProducts(productsWithDefaults);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Load cart and wishlist from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("pharmacy-cart");
    const savedWishlist = localStorage.getItem("pharmacy-wishlist");
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Save cart and wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("pharmacy-cart", JSON.stringify(cart));
    localStorage.setItem("pharmacy-wishlist", JSON.stringify(wishlist));
  }, [cart, wishlist]);

  const calculateDiscountedPrice = (price: number, discount: number) => {
    return discount > 0 ? (price - price * (discount / 100)).toFixed(2) : price.toFixed(2);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          showNotification("error", `Only ${product.stock} items available in stock`);
          return prev;
        }
        const updatedCart = prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
        showNotification("success", `${product.name} added to cart`);
        return updatedCart;
      }
      const updatedCart = [...prev, { ...product, quantity: 1 }];
      showNotification("success", `${product.name} added to cart`);
      return updatedCart;
    });
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        showNotification("info", `${product.name} removed from wishlist`);
        return prev.filter(item => item.id !== product.id);
      }
      showNotification("success", `${product.name} added to wishlist`);
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: number) => {
    return wishlist.some(item => item.id === productId);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const filtered = products.filter(product => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = searchTerm === "" || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      
      const priceRange = priceRanges.find(range => range.label === selectedPriceRange);
      const discountedPrice = parseFloat(calculateDiscountedPrice(product.price, product.discount));
      const matchesPrice = !priceRange || (discountedPrice >= priceRange.min && discountedPrice <= priceRange.max);
      
      return matchesCategory && matchesSearch && matchesPrice;
    });

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => parseFloat(calculateDiscountedPrice(a.price, a.discount)) - 
                             parseFloat(calculateDiscountedPrice(b.price, b.discount)));
        break;
      case "price-high":
        filtered.sort((a, b) => parseFloat(calculateDiscountedPrice(b.price, b.discount)) - 
                             parseFloat(calculateDiscountedPrice(a.price, a.discount)));
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "trending":
        filtered.sort((a, b) => (b.is_trending ? 1 : 0) - (a.is_trending ? 1 : 0) || b.rating - a.rating);
        break;
      case "featured":
        filtered.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0) || b.rating - a.rating);
        break;
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [products, selectedCategory, searchTerm, selectedPriceRange, sortBy]);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating.toFixed(1)})</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600 mx-auto"></div>
            <Sparkles className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading premium products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-2xl transform transition-transform duration-300 max-w-xs mx-4 ${
          notification.type === "success" ? "bg-green-500 text-white" :
          notification.type === "error" ? "bg-red-500 text-white" :
          "bg-blue-500 text-white"
        }`}>
          <div className="flex items-center space-x-2">
            <CheckCircle size={20} />
            <span className="font-medium text-sm">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Enhanced Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-2xl sticky top-0 z-40 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo and Mobile Menu */}
            <div className="flex items-center space-x-3 lg:space-x-4">
              <button 
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 rounded-xl bg-white/80 border border-gray-200"
              >
                <Menu size={20} className="text-gray-700" />
              </button>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-2xl">
                <Crown className="text-white w-6 h-6 lg:w-8 lg:h-8" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Appu Medical 
                </h1>
                <p className="text-xs text-gray-600 hidden lg:block">Premium Healthcare Solutions</p>
              </div>
            </div>
            
            {/* Search Bar - Hidden on mobile, show below on mobile */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
              <div className="relative group w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={22} />
                <input
                  type="text"
                  placeholder="Search medicines, brands, symptoms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 lg:space-x-3">
              <button className="hidden sm:flex relative p-2 lg:p-3 bg-white/80 rounded-2xl border border-gray-200 hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <Shield className="text-blue-600 group-hover:scale-110 transition-transform w-5 h-5 lg:w-6 lg:h-6" />
                <span className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full w-4 h-4 lg:w-5 lg:h-5 text-xs flex items-center justify-center">
                  ✓
                </span>
              </button>

              <button 
                onClick={() => router.push("/wishlist")}
                className="relative p-2 lg:p-3 bg-white/80 rounded-2xl border border-gray-200 hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <Heart 
                  size={20} 
                  className={`transition-all duration-300 ${
                    wishlist.length > 0 
                      ? "fill-red-500 text-red-500 group-hover:scale-110" 
                      : "text-gray-600 group-hover:text-red-500"
                  }`} 
                />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 lg:w-5 lg:h-5 text-xs flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => router.push("/cart")}
                className="relative p-2 lg:p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 lg:w-6 lg:h-6 text-xs flex items-center justify-center font-bold border-2 border-white">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="lg:hidden pb-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search medicines, brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fadeIn">
          <div className="bg-white w-4/5 max-w-sm h-full transform animate-slideInLeft">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Menu</h2>
                <button onClick={() => setShowMobileMenu(false)} className="p-2">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <button 
                onClick={() => setShowCategoryDrawer(true)}
                className="w-full text-left py-3 px-4 bg-gray-50 rounded-lg font-medium mb-4"
              >
                Browse Categories
              </button>
              <div className="space-y-2">
                <button className="w-full text-left py-2 px-4 hover:bg-gray-50 rounded-lg">Home</button>
                <button className="w-full text-left py-2 px-4 hover:bg-gray-50 rounded-lg">My Orders</button>
                <button className="w-full text-left py-2 px-4 hover:bg-gray-50 rounded-lg">Prescriptions</button>
                <button className="w-full text-left py-2 px-4 hover:bg-gray-50 rounded-lg">Health Care</button>
                <button className="w-full text-left py-2 px-4 hover:bg-gray-50 rounded-lg">Settings</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Category Drawer for Mobile */}
      {showCategoryDrawer && (
        <div className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fadeIn">
          <div className="bg-white w-full h-3/4 bottom-0 fixed rounded-t-3xl transform animate-slideUp">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">Categories</h2>
                <button onClick={() => setShowCategoryDrawer(false)} className="p-2">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="h-full overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setShowCategoryDrawer(false);
                    }}
                    className={`p-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                      selectedCategory === cat.name
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-xs">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Premium Features Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 lg:py-3">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-center space-x-4 lg:space-x-8 text-xs lg:text-sm font-medium overflow-x-auto py-1">
            <div className="flex items-center space-x-1 lg:space-x-2 whitespace-nowrap">
              <Truck size={14} className="lg:w-4 lg:h-4" />
              <span>Free Delivery Above ₹499</span>
            </div>
            <div className="flex items-center space-x-1 lg:space-x-2 whitespace-nowrap">
              <Clock size={14} className="lg:w-4 lg:h-4" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center space-x-1 lg:space-x-2 whitespace-nowrap">
              <Shield size={14} className="lg:w-4 lg:h-4" />
              <span>100% Authentic</span>
            </div>
            <div className="hidden sm:flex items-center space-x-1 lg:space-x-2 whitespace-nowrap">
              <Zap size={14} className="lg:w-4 lg:h-4" />
              <span>Express Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Filters Section */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center py-4 lg:py-6 gap-4">
            
            {/* Category Tabs - Mobile Version */}
            <div className="lg:hidden w-full">
              <button
                onClick={() => setShowCategoryDrawer(true)}
                className="w-full flex items-center justify-between p-3 bg-white/80 border border-gray-200 rounded-xl text-sm font-medium"
              >
                <span>Categories</span>
                <ArrowRight size={16} className="transform rotate-90" />
              </button>
              {selectedCategory !== "All" && (
                <div className="mt-2 flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Selected:</span>
                  <span className="text-sm font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
                    {selectedCategory}
                  </span>
                  <button 
                    onClick={() => setSelectedCategory("All")}
                    className="text-red-500 text-sm"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* Category Tabs - Desktop Version */}
            <div className="hidden lg:flex items-center space-x-1 bg-white/80 rounded-2xl p-2 border border-gray-200 overflow-x-auto max-w-4xl">
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 whitespace-nowrap ${
                  selectedCategory === "All"
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-700 hover:bg-gray-100 hover:scale-102'
                }`}
              >
                <span>All</span>
              </button>
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 whitespace-nowrap ${
                    selectedCategory === cat.name
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-700 hover:bg-gray-100 hover:scale-102'
                  }`}
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Sort and Filter Controls */}
            <div className="flex items-center space-x-2 lg:space-x-3 w-full lg:w-auto">
              <div className="relative group flex-1 lg:flex-none">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white/80 border border-gray-200 rounded-xl lg:rounded-2xl pl-3 lg:pl-4 pr-8 lg:pr-10 py-2 lg:py-3 text-sm focus:ring-2 lg:focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 backdrop-blur-sm w-full"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <ArrowRight className="absolute right-2 lg:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 rotate-90" size={14} />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 bg-white/80 border border-gray-200 rounded-xl lg:rounded-2xl px-3 lg:px-4 py-2 lg:py-3 text-sm hover:bg-white hover:shadow-lg transition-all duration-300 group flex-none"
              >
                <Filter size={16} className="text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-4 lg:pt-6 pb-4 bg-white/60 rounded-xl lg:rounded-2xl p-4 lg:p-6 mb-4 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <h3 className="font-semibold text-base lg:text-lg flex items-center space-x-2">
                  <TrendingUp size={18} className="text-blue-600" />
                  <span>Advanced Filters</span>
                </h3>
                <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600 p-1 lg:p-2">
                  <X size={18} />
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 lg:mb-3">Price Range</label>
                  <div className="space-y-1 lg:space-y-2">
                    {priceRanges.map(range => (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPriceRange(range.label)}
                        className={`w-full text-left px-3 lg:px-4 py-2 lg:py-3 rounded-lg lg:rounded-xl text-sm transition-all duration-200 flex items-center space-x-2 lg:space-x-3 ${
                          selectedPriceRange === range.label
                            ? 'bg-blue-50 text-blue-700 border-2 border-blue-200'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <span className="text-base lg:text-lg">{range.icon}</span>
                        <span className="text-xs lg:text-sm">{range.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 lg:mb-3">Availability</label>
                  <div className="space-y-1 lg:space-y-2">
                    {["In Stock", "Low Stock", "Out of Stock"].map(status => (
                      <label key={status} className="flex items-center space-x-2 lg:space-x-3 p-1 lg:p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" />
                        <span className="text-xs lg:text-sm text-gray-700">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 lg:mb-3">Brand</label>
                  <div className="space-y-1 lg:space-y-2 max-h-24 lg:max-h-32 overflow-y-auto">
                    {Array.from(new Set(products.map(p => p.brand))).slice(0, 5).map(brand => (
                      <label key={brand} className="flex items-center space-x-2 lg:space-x-3 p-1 lg:p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" />
                        <span className="text-xs lg:text-sm text-gray-700">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 lg:mb-3">Special Offers</label>
                  <div className="space-y-1 lg:space-y-2">
                    {["Discount", "Featured", "Trending", "New Arrival"].map(offer => (
                      <label key={offer} className="flex items-center space-x-2 lg:space-x-3 p-1 lg:p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" />
                        <span className="text-xs lg:text-sm text-gray-700">{offer}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 lg:py-8">
        {/* Results Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 lg:mb-8 gap-3 lg:gap-4">
          <div>
            <h2 className="text-lg lg:text-2xl font-bold text-gray-900 mb-1 lg:mb-2">
              {selectedCategory === "All" ? "Premium Healthcare Products" : selectedCategory}
            </h2>
            <p className="text-sm lg:text-base text-gray-600">
              Found <span className="font-semibold text-blue-600">{filteredProducts.length}</span> products
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
            </p>
          </div>
          
          <div className="flex items-center space-x-2 lg:space-x-4 text-xs lg:text-sm text-gray-600">
            <div className="flex items-center space-x-1 lg:space-x-2 bg-white/80 rounded-lg lg:rounded-xl px-2 lg:px-3 py-1 lg:py-2 border border-gray-200">
              <Zap size={12} className="lg:w-4 lg:h-4 text-yellow-500" />
              <span className="hidden sm:inline">Fast Delivery</span>
            </div>
            <div className="flex items-center space-x-1 lg:space-x-2 bg-white/80 rounded-lg lg:rounded-xl px-2 lg:px-3 py-1 lg:py-2 border border-gray-200">
              <Award size={12} className="lg:w-4 lg:h-4 text-purple-500" />
              <span className="hidden sm:inline">Quality</span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.map((product) => {
            const discountedPrice = calculateDiscountedPrice(product.price, product.discount);
            const isWishlisted = isInWishlist(product.id);
            const savings = product.discount > 0 ? (product.price * product.discount / 100).toFixed(2) : 0;

            return (
              <div 
                key={product.id} 
                className="group relative bg-white rounded-2xl lg:rounded-3xl shadow-md hover:shadow-xl lg:hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1 lg:hover:-translate-y-2"
              >
                {/* Premium Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col space-y-1 lg:space-y-2">
                  {product.discount > 0 && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 lg:px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      -{product.discount}% OFF
                    </span>
                  )}
                  {product.is_featured && (
                    <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-2 lg:px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center space-x-1">
                      <Crown size={8} className="lg:w-3 lg:h-3" />
                      <span className="hidden sm:inline">Featured</span>
                    </span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`absolute top-3 right-3 z-10 p-1.5 lg:p-2 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${
                    isWishlisted 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-white/90 text-gray-700 hover:bg-white'
                  }`}
                >
                  <Heart size={16} className={isWishlisted ? "fill-current" : ""} />
                </button>

                {/* Product Image */}
                <div 
                  className="relative h-40 lg:h-48 overflow-hidden cursor-pointer"
                  onClick={() => setQuickViewProduct(product)}
                >
                  <Image
                    src={product.image || "/api/placeholder/300/200"}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                  
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 lg:p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye size={16} className="lg:w-5 lg:h-5 text-blue-600" />
                    </div>
                  </div>

                  {/* Stock Status */}
                  <div className="absolute bottom-2 left-2 lg:bottom-3 lg:left-3">
                    <span className={`px-1.5 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                      product.stock > 10 ? 'bg-green-500/90 text-white' :
                      product.stock > 0 ? 'bg-yellow-500/90 text-white' :
                      'bg-red-500/90 text-white'
                    }`}>
                      {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-3 lg:p-5">
                  {/* Brand */}
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">{product.brand}</p>
                  
                  {/* Name */}
                  <h3 className="font-bold text-gray-900 text-sm lg:text-base line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center justify-between mb-2 lg:mb-3">
                    {renderStars(product.rating)}
                    <span className="text-xs text-gray-500 hidden sm:inline">{product.reviews} reviews</span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-xs lg:text-sm line-clamp-2 mb-3 lg:mb-4 leading-relaxed hidden sm:block">
                    {product.description}
                  </p>

                  {/* Price and Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline space-x-1 lg:space-x-2">
                      <span className="text-base lg:text-xl font-bold text-green-600">₹{discountedPrice}</span>
                      {product.discount > 0 && (
                        <>
                          <span className="text-gray-400 line-through text-xs lg:text-sm">₹{product.price}</span>
                          <span className="text-xs bg-green-100 text-green-700 px-1.5 lg:px-2 py-0.5 lg:py-1 rounded-full hidden sm:inline">
                            Save ₹{savings}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`flex items-center gap-2 p-3 mt-3 rounded-xl transition-all duration-300 transform hover:scale-110 disabled:transform-none disabled:hover:scale-100 ${
                      product.stock === 0
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl"
                    }`}
                  >
                    <span>Add to Cart</span>
                  </button>
                    
                  {/* View Details */}
                  <button
                    onClick={() => router.push(`/products/${product.id}`)}
                    className="w-full mt-2 lg:mt-4 text-center text-blue-600 text-xs lg:text-sm font-semibold hover:text-blue-700 transition-colors flex items-center justify-center space-x-1 group/details"
                  >
                    <span>View Details</span>
                    <ArrowRight size={12} className="lg:w-4 lg:h-4 transform group-hover/details:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-8 lg:py-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-lg lg:shadow-xl p-6 lg:p-12 max-w-md mx-auto border border-white/20">
              <div className="w-16 h-16 lg:w-24 lg:h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
                <Search size={24} className="lg:w-10 lg:h-10 text-blue-600" />
              </div>
              <h3 className="text-lg lg:text-2xl font-bold text-gray-900 mb-2 lg:mb-3">No products found</h3>
              <p className="text-gray-600 text-sm lg:text-base mb-4 lg:mb-6 leading-relaxed">
                Try adjusting your filters or search terms.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSelectedPriceRange("All Prices");
                  setShowFilters(false);
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 lg:px-8 py-2 lg:py-3 rounded-lg lg:rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold text-sm lg:text-base"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Enhanced Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 lg:p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl lg:rounded-3xl max-w-4xl w-full max-h-[95vh] lg:max-h-[90vh] overflow-y-auto transform animate-scaleIn">
            <div className="p-4 lg:p-8">
              <div className="flex justify-between items-start mb-4 lg:mb-6">
                <h2 className="text-xl lg:text-3xl font-bold text-gray-900 pr-4">{quickViewProduct.name}</h2>
                <button 
                  onClick={() => setQuickViewProduct(null)}
                  className="p-1 lg:p-2 hover:bg-gray-100 rounded-lg lg:rounded-xl transition-colors duration-200 flex-shrink-0"
                >
                  <X size={20} className="lg:w-6 lg:h-6 text-gray-500" />
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 lg:gap-8">
                <div className="space-y-3 lg:space-y-4">
                  <Image 
                    src={quickViewProduct.image} 
                    alt={quickViewProduct.name}
                    width={400}
                    height={400}
                    className="w-full h-48 lg:h-80 object-cover rounded-xl lg:rounded-2xl shadow-lg" 
                  />
                  <div className="grid grid-cols-4 gap-2 lg:gap-3">
                    {[1, 2, 3, 4].map((img) => (
                      <Image 
                        key={img} 
                        src={quickViewProduct.image} 
                        alt={`${quickViewProduct.name} view ${img}`}
                        width={100}
                        height={100}
                        className="h-16 lg:h-20 object-cover rounded-lg lg:rounded-xl cursor-pointer hover:opacity-80 transition-opacity" 
                      />
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4 lg:space-y-6">
                  <div>
                    <p className="text-blue-600 font-semibold mb-1 lg:mb-2 text-sm lg:text-base">{quickViewProduct.brand}</p>
                    <div className="flex items-center space-x-2 lg:space-x-4 mb-3 lg:mb-4">
                      {renderStars(quickViewProduct.rating)}
                      <span className="text-gray-600 text-sm lg:text-base">({quickViewProduct.reviews} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 lg:space-y-3">
                    <div className="flex justify-between items-center p-2 lg:p-3 bg-gray-50 rounded-lg lg:rounded-xl">
                      <span className="text-gray-600 text-sm lg:text-base">Category:</span>
                      <span className="font-semibold text-sm lg:text-base">{quickViewProduct.category}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 lg:p-3 bg-gray-50 rounded-lg lg:rounded-xl">
                      <span className="text-gray-600 text-sm lg:text-base">Availability:</span>
                      <span className={`font-semibold text-sm lg:text-base ${
                        quickViewProduct.stock > 10 ? 'text-green-600' : 
                        quickViewProduct.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {quickViewProduct.stock} units
                      </span>
                    </div>
                  </div>

                  <div className="flex items-baseline space-x-2 lg:space-x-4">
                    <span className="text-2xl lg:text-4xl font-bold text-green-600">₹{calculateDiscountedPrice(quickViewProduct.price, quickViewProduct.discount)}</span>
                    {quickViewProduct.discount > 0 && (
                      <>
                        <span className="text-lg lg:text-2xl text-gray-400 line-through">₹{quickViewProduct.price}</span>
                        <span className="bg-red-100 text-red-600 px-2 lg:px-3 py-0.5 lg:py-1 rounded-full text-xs lg:text-sm font-bold">
                          Save {quickViewProduct.discount}%
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-gray-700 text-sm lg:text-base leading-relaxed">{quickViewProduct.description}</p>

                  <div className="flex space-x-2 lg:space-x-4">
                    <button
                      onClick={() => {
                        addToCart(quickViewProduct);
                        setQuickViewProduct(null);
                      }}
                      disabled={quickViewProduct.stock === 0}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 lg:py-4 rounded-lg lg:rounded-xl hover:shadow-xl disabled:bg-gray-300 transition-all duration-300 font-semibold text-sm lg:text-lg"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(quickViewProduct)}
                      className={`p-3 lg:p-4 rounded-lg lg:rounded-xl border-2 transition-all duration-300 ${
                        isInWishlist(quickViewProduct.id)
                          ? 'bg-red-50 border-red-200 text-red-600'
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-red-200 hover:text-red-600'
                      }`}
                    >
                      <Heart size={20} className={isInWishlist(quickViewProduct.id) ? "fill-current" : ""} />
                    </button>
                  </div>

                  <div className="flex items-center space-x-3 lg:space-x-6 text-xs lg:text-sm text-gray-600 pt-3 lg:pt-4 border-t">
                    <div className="flex items-center space-x-1 lg:space-x-2">
                      <Truck size={14} className="lg:w-4 lg:h-4 text-green-600" />
                      <span>Free delivery</span>
                    </div>
                    <div className="flex items-center space-x-1 lg:space-x-2">
                      <RotateCcw size={14} className="lg:w-4 lg:h-4 text-blue-600" />
                      <span>30-day returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
        .animate-slideInLeft { animation: slideInLeft 0.3s ease-out; }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
        
        /* Custom scrollbar for category tabs */
        .overflow-x-auto::-webkit-scrollbar {
          height: 4px;
        }
        .overflow-x-auto::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        .overflow-x-auto::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
    </div>
  );
};

export default Products;