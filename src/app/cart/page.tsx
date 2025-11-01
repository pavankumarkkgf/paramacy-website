"use client";

import React, { useEffect, useState, useCallback} from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface CartItem {
  id: number;
  name: string;
  description: string;
  price: number;
  discount: number;
  image: string;
  category: string;
  stock: number;
  brand: string;
  quantity: number;
}

interface Coupon {
  code: string;
  discount: number;
  minAmount: number;
  maxDiscount?: number;
}

const CartPage: React.FC = () => {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

 

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("pharmacy-cart");
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCart = useCallback((updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("pharmacy-cart", JSON.stringify(updatedCart));
  }, []);

  const removeCoupon = useCallback(() => {
    setDiscountAmount(0);
    setAppliedCoupon(null);
    setCouponCode("");
    alert("Coupon removed");
  }, []);

  const updateQuantity = useCallback(
    (productId: number, newQuantity: number) => {
      if (newQuantity < 1) return;
      const updatedCart = cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(newQuantity, item.stock) }
          : item
      );
      updateCart(updatedCart);
      if (appliedCoupon) removeCoupon();
    },
    [cart, appliedCoupon, updateCart, removeCoupon]
  );

  const removeItem = useCallback(
    (productId: number) => {
      const updatedCart = cart.filter((item) => item.id !== productId);
      updateCart(updatedCart);
      if (appliedCoupon) removeCoupon();
    },
    [cart, appliedCoupon, updateCart, removeCoupon]
  );

  const calculateDiscountedPrice = useCallback(
    (price: number, discount: number) =>
      discount > 0 ? price - price * (discount / 100) : price,
    []
  );

  const calculateSubtotal = useCallback(() => {
    return cart.reduce(
      (total, item) =>
        total +
        calculateDiscountedPrice(item.price, item.discount) * item.quantity,
      0
    );
  }, [cart, calculateDiscountedPrice]);

  const calculateSavings = useCallback(() => {
    return cart.reduce(
      (total, item) =>
        item.discount > 0
          ? total + item.price * (item.discount / 100) * item.quantity
          : total,
      0
    );
  }, [cart]);

  const calculateTotal = useCallback(() => {
    const subtotal = calculateSubtotal();
    return Math.max(subtotal - discountAmount, 0);
  }, [calculateSubtotal, discountAmount]);

  // ✅ Wrapped showToast in useCallback
type ToastType = "success" | "error" | "warning" | "info";

const showToast = useCallback(
  (message: string, type: ToastType = "info") => {
    alert(`${type.toUpperCase()}: ${message}`);
  },
  []
);


 const proceedToCheckout = useCallback(() => {
  if (cart.length === 0) {
    showToast("Cart is empty", "warning"); // ✅ no more TS error
    return;
  }
  localStorage.setItem(
    "checkout-data",
    JSON.stringify({
      cart,
      appliedCoupon,
      discountAmount,
      subtotal: calculateSubtotal(),
      total: calculateTotal(),
    })
  );
  router.push("/checkout");
}, [cart, appliedCoupon, discountAmount, calculateSubtotal, calculateTotal, router, showToast]);

  const continueShopping = useCallback(() => router.push("/shop"), [router]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );

  if (cart.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-xl p-8">
          <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Your cart feels lonely
          </h1>
          <p className="text-gray-600 mb-8">
            Add some health essentials to get started!
          </p>
          <button
            onClick={continueShopping}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800"
          >
            Explore Products
          </button>
        </div>
      </div>
    );

  // 🛒 Main cart UI unchanged
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Shopping Cart
          </h1>
          <p className="text-gray-600 mt-3">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-5 border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">Your Cart Items</h2>
                  <p className="text-gray-600 text-sm mt-1">
                    {cart.reduce((t, i) => t + i.quantity, 0)} items
                  </p>
                </div>
                <button
                  onClick={continueShopping}
                  className="bg-white text-blue-600 hover:text-blue-700 font-semibold py-2 px-4 rounded-lg border border-blue-200 hover:border-blue-300"
                >
                  Continue Shopping
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {cart.map((item) => {
                  const discountedPrice = calculateDiscountedPrice(
                    item.price,
                    item.discount
                  );
                  const totalPrice = discountedPrice * item.quantity;
                  const originalTotal = item.price * item.quantity;
                  const savings = originalTotal - totalPrice;

                  return (
                    <div
                      key={item.id}
                      className="p-6 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="flex space-x-4">
                        <div className="flex-shrink-0 relative">
                          <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 relative">
                            <Image
                              src={item.image || "/api/placeholder/100/100"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          {item.discount > 0 && (
                            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                              -{item.discount}%
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                                {item.name}
                              </h3>
                              <p className="text-sm text-blue-600 font-medium mt-1">
                                {item.brand}
                              </p>
                              <p className="text-xs text-gray-400 mt-1 capitalize">
                                {item.category}
                              </p>
                              <div className="mt-2">
                                {item.stock < 10 ? (
                                  <span className="text-xs text-orange-600 font-medium">
                                    Only {item.stock} left
                                  </span>
                                ) : (
                                  <span className="text-xs text-green-600 font-medium">
                                    In stock
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="text-right ml-4">
                              <p className="text-xl font-bold text-green-600">
                                ₹{totalPrice.toFixed(2)}
                              </p>
                              {item.discount > 0 && (
                                <p className="text-sm line-through text-gray-400">
                                  ₹{originalTotal.toFixed(2)}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center space-x-4">
                              <span className="text-sm font-medium text-gray-700">
                                Qty:
                              </span>
                              <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1">
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                  }
                                  className="w-8 h-8 rounded-lg bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                >
                                  <svg
                                    className="w-4 h-4 text-gray-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M20 12H4"
                                    />
                                  </svg>
                                </button>
                                <span className="w-8 text-center font-bold text-gray-900">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  disabled={item.quantity >= item.stock}
                                  className="w-8 h-8 rounded-lg bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <svg
                                    className="w-4 h-4 text-gray-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 4v16m8-8H4"
                                    />
                                  </svg>
                                </button>
                              </div>
                              {item.quantity >= item.stock && (
                                <span className="text-xs text-red-600 font-medium">
                                  Max stock reached
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:text-red-700 p-2 bg-red-50 hover:bg-red-100 rounded-lg"
                              title="Remove item"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>

                          {savings > 0 && (
                            <div className="mt-3 text-sm bg-green-50 text-green-700 px-3 py-1 rounded-lg inline-block">
                              🎉 You save ₹{savings.toFixed(2)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 sticky top-8 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-base">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">
                    ₹{calculateSubtotal().toFixed(2)}
                  </span>
                </div>

                {calculateSavings() > 0 && (
                  <div className="flex justify-between text-base text-green-600">
                    <span>Product Savings</span>
                    <span className="font-semibold">
                      -₹{calculateSavings().toFixed(2)}
                    </span>
                  </div>
                )}

                {appliedCoupon && (
                  <div className="flex justify-between text-base text-green-600">
                    <span>Coupon Discount</span>
                    <span className="font-semibold">
                      -₹{discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-base">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>

                <div className="border-t border-gray-200 pt-4 mt-2">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total Amount</span>
                    <span className="text-green-600">
                      ₹{calculateTotal().toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Inclusive of all taxes
                  </p>
                </div>
              </div>

              <button
                onClick={proceedToCheckout}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold mb-4 hover:from-green-700 hover:to-green-800"
              >
                🛒 Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage
