"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface CartItem {
  id: number;
  name: string;
  price: number;
  discount: number;
  image: string;
  quantity: number;
}

interface Coupon {
  code: string;
  discount: number;
  maxDiscount?: number;
}

interface CheckoutData {
  cart: CartItem[];
  appliedCoupon?: Coupon | null;
  discountAmount: number;
  subtotal: number;
  total: number;
}

const OrderPage: React.FC = () => {
  const router = useRouter();
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const data = localStorage.getItem("checkout-data");
      if (data) {
        setCheckoutData(JSON.parse(data));
      }
    } catch (error) {
      console.error("Error loading checkout data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePlaceOrder = () => {
    if (!name || !email || !address || !phone) {
      alert("Please fill all details");
      return;
    }
    // Here you can call your API to save order
    alert("Order placed successfully!");
    localStorage.removeItem("checkout-data");
    router.push("/"); // Redirect to home or order confirmation page
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );

  if (!checkoutData || checkoutData.cart.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Your cart is empty. Please add items first!</p>
      </div>
    );

  const { cart, appliedCoupon, discountAmount, subtotal, total } = checkoutData;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center"> My Order</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-xl p-6 border border-gray-200 sticky top-8">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="divide-y divide-gray-200">
              {cart.map((item) => {
                const price = item.price - (item.price * item.discount) / 100;
                const totalPrice = price * item.quantity;
                return (
                  <div key={item.id} className="flex justify-between py-2 items-center">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 relative">
                        <Image src={item.image} alt={item.name} fill className="object-cover rounded-lg" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold">₹{totalPrice.toFixed(2)}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderPage;
