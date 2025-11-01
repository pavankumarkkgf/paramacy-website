"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import Image from "next/image";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Truck,
  Shield,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  User,
} from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  brand: string;
  category: string;
  stock: number;
}

interface ShippingInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });
  const [activeStep, setActiveStep] = useState<
    "shipping" | "payment" | "confirmation"
  >("shipping");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem("pharmacy-cart");
    if (savedCart) {
      const cartData = JSON.parse(savedCart);
      setCart(cartData);

      const savedInfo = localStorage.getItem("pharmacy-user-info");
      if (savedInfo) {
        setShippingInfo(JSON.parse(savedInfo));
      }
    }
  }, []);

  const cartSubtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const shippingFee = cartSubtotal > 500 ? 0 : 49;
  const taxAmount = cartSubtotal * 0.05;
  const cartTotal = cartSubtotal + shippingFee + taxAmount;

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem("pharmacy-cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id: number) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("pharmacy-cart", JSON.stringify(updatedCart));
  };

  const handleInputChange = (
    field: keyof ShippingInfo,
    value: string
  ): void => {
    setShippingInfo((prev) => ({ ...prev, [field]: value }));
  };

  const validateShippingInfo = (): string | null => {
    const { name, email, phone, address, city, state, pincode } = shippingInfo;
    if (!name || !email || !phone || !address || !city || !state || !pincode)
      return "Please fill in all required fields";
    if (!/^\d{10}$/.test(phone))
      return "Please enter a valid 10-digit phone number";
    if (!/^\d{6}$/.test(pincode))
      return "Please enter a valid 6-digit pincode";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "Please enter a valid email address";
    return null;
  };

  const proceedToPayment = () => {
    const error = validateShippingInfo();
    if (error) {
      alert(error);
      return;
    }
    localStorage.setItem("pharmacy-user-info", JSON.stringify(shippingInfo));
    setActiveStep("payment");
  };

  const handlePlaceOrder = async (): Promise<void> => {
    setIsProcessing(true);

    try {
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            user_name: shippingInfo.name,
            user_email: shippingInfo.email,
            user_phone: shippingInfo.phone,
            user_address: `${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state}, ${shippingInfo.pincode}`,
            subtotal: cartSubtotal,
            discount_amount: 0,
            tax_amount: taxAmount,
            shipping_charge: shippingFee,
            total_amount: cartTotal,
          },
        ])
        .select("id")
        .single();

      if (orderError || !orderData)
        throw orderError || new Error("Failed to create order");

      setOrderId(orderData.id);

      const itemsToInsert = cart.map((item) => ({
        order_id: orderData.id,
        product_id: item.id,
        product_name: item.name,
        product_brand: item.brand,
        product_category: item.category,
        price: item.price,
        quantity: item.quantity,
        total_price: item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(itemsToInsert);
      if (itemsError) throw itemsError;

      for (const item of cart) {
        await supabase
          .from("products")
          .update({ stock: Math.max(0, item.stock - item.quantity) })
          .eq("id", item.id);
      }

      setIsProcessing(false);
      setOrderPlaced(true);
      setActiveStep("confirmation");
      setCart([]);
      localStorage.removeItem("pharmacy-cart");
    } catch (err: unknown) {
      console.error("Order failed:", err);
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "object"
          ? JSON.stringify(err)
          : String(err);
      alert(`Failed to place order. ${message}`);
      setIsProcessing(false);
    }
  };

  // ------------------- RENDER -------------------
  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-lg p-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6">
            Looks like you haven&apos;t added any items to your cart yet.
          </p>
          <button
            onClick={() => router.push("/shop")}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-lg p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h2>
          <p className="text-gray-600 mb-4">
            Thank you for your purchase. Your order has been placed
            successfully.
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">
              Order ID: <span className="font-mono">#{orderId}</span>
            </p>
            <p className="text-sm text-gray-600">
              Estimated Delivery: 2-3 business days
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => router.push("/shop")}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => router.push("/orders")}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Shipping + Payment + Summary stay unchanged except fixes
  return (
 <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => router.push("/products")}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Continue Shopping</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activeStep === "shipping" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                }`}>1</div>
                <span className={activeStep === "shipping" ? "text-blue-600 font-medium" : "text-gray-600"}>Shipping</span>
              </div>
              
              <div className="w-12 h-px bg-gray-300"></div>
              
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activeStep === "payment" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                }`}>2</div>
                <span className={activeStep === "payment" ? "text-blue-600 font-medium" : "text-gray-600"}>Payment</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <Shield size={20} />
              <span className="text-sm">Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Shipping/Payment Forms */}
          <div className="space-y-6">
            {activeStep === "shipping" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-semibold">Shipping Information</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        value={shippingInfo.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        value={shippingInfo.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        value={shippingInfo.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="10-digit phone number"
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Street Address *
                    </label>
                    <textarea
                      value={shippingInfo.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="House number, street name"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your city"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.state}
                      onChange={(e) => handleInputChange("state", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your state"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.pincode}
                      onChange={(e) => handleInputChange("pincode", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="6-digit PIN"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.landmark}
                      onChange={(e) => handleInputChange("landmark", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Nearby landmark"
                    />
                  </div>
                </div>
                
                <button
                  onClick={proceedToPayment}
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium mt-6"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {activeStep === "payment" && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-semibold">Payment Method</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full border-2 border-blue-500 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      </div>
                      <span>Cash on Delivery</span>
                    </div>
                    <span className="text-sm text-gray-500">Pay when you receive</span>
                  </div>
                  
                  <div className="p-4 border-2 border-gray-200 rounded-lg opacity-50 cursor-not-allowed">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>
                      <span>Credit/Debit Card</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Coming soon</p>
                  </div>
                  
                  <div className="p-4 border-2 border-gray-200 rounded-lg opacity-50 cursor-not-allowed">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>
                      <span>UPI Payment</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Coming soon</p>
                  </div>
                </div>
                
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors font-medium mt-6 flex items-center justify-center"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Processing Order...
                    </>
                  ) : (
                    `Place Order • ₹${cartTotal.toFixed(2)}`
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
<Image
  src={item.image}
  alt={item.name}
  width={64}       // match your w-16
  height={64}      // match your h-16
  className="object-cover rounded"
/>                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{item.name}</h3>
                      <p className="text-gray-500 text-xs">{item.brand}</p>
                      {/* <p className="text-green-600 font-semibold">
                        ₹{calculateDiscountedPrice(item.price, item.discount).toFixed(2)}
                      </p> */}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                      >
                        <Minus size={14} />
                      </button>
                      
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 disabled:opacity-50"
                      >
                        <Plus size={14} />
                      </button>
                      
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 text-red-600"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 mt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? "FREE" : `₹${shippingFee.toFixed(2)}`}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span>Tax (GST 5%)</span>
                  <span>₹{taxAmount.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between font-semibold text-lg border-t pt-3">
                  <span>Total</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                
                {shippingFee > 0 && (
                  <div className="text-sm text-blue-600 bg-blue-50 p-2 rounded text-center">
                    Add ₹{(500 - cartSubtotal).toFixed(2)} more for FREE shipping!
                  </div>
                )}
              </div>
            </div>
            
            {/* Trust Badges */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <Truck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Free Shipping Over ₹500</p>
                </div>
                <div>
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">100% Secure Payment</p>
                </div>
                <div>
                  <svg className="w-8 h-8 text-purple-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-xs text-gray-600">Quality Guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
