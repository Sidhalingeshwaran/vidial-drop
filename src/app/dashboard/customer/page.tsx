"use client";

import React, { useState, useEffect } from "react";
import { useAppState, MenuItem } from "@/context/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MapPin,
  Search,
  Star,
  Clock,
  Sparkles,
  ArrowRight,
  TrendingUp,
  X,
  CreditCard,
  CheckCircle2,
  Smartphone,
  ChevronRight
} from "lucide-react";

export default function CustomerDashboard() {
  const {
    currentUser,
    hotels,
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryRadius,
    setDeliveryRadius,
    deliveryFee,
    placeOrder,
    orders,
    updateOrderStatus,
    batchTimer,
    deliveryLocationProgress
  } = useAppState();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCounter, setSelectedCounter] = useState<number>(3); // Default Counter 3
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "CARD" | "WALLET">("UPI");
  const [upiId, setUpiId] = useState("priya@okhdfcbank");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activeTabMobile, setActiveTabMobile] = useState<"catalog" | "orders">("catalog");

  // Group all items from all hotels into a single master catalog
  const catalog: MenuItem[] = hotels.reduce((all, hotel) => {
    return [...all, ...hotel.menu];
  }, [] as MenuItem[]);

  // Filter catalog based on search & category selection
  const filteredCatalog = catalog.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hotelName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "Meals", "Snacks", "Juice", "Biriyani", "Fast Food", "Ice Cream", "Healthy Food"];

  // Format countdown for batch timer
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;
    setShowRazorpay(true);
  };

  const handlePaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);
    // Simulate Razorpay Gateway Response (2 seconds)
    setTimeout(async () => {
      setIsPaying(false);
      setPaymentSuccess(true);
      setTimeout(async () => {
        await placeOrder(selectedCounter);
        setPaymentSuccess(false);
        setShowRazorpay(false);
        setIsCartOpen(false);
      }, 1500);
    }, 2000);
  };

  // Find active orders for live progress tracking
  const activeOrders = orders.filter((o) => o.status !== "COMPLETED");

  return (
    <div className="container mx-auto px-4 py-8 pb-20 md:pb-8 max-w-6xl flex-1 flex flex-col gap-8">
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-6 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl" />
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Student Mode
            </span>
            <span className="text-xs text-gray-500 font-medium">Room {currentUser.roomNumber}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
            Hey {currentUser.name.split(" ")[0]}!
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Hungry? Order premium meals batch-delivered directly to the gate!</p>
        </div>

        {/* Global Batching Widget */}
        <div className="flex items-center gap-4 bg-brand-deep/50 border border-white/5 p-3 rounded-2xl">
          <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">
              Batching timer closing in
            </span>
            <span className="text-sm font-mono font-bold text-white tracking-wider">
              {formatTime(batchTimer)}
            </span>
          </div>
          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 font-extrabold px-1.5 py-0.5 rounded-full animate-pulse">
            Active Pool
          </span>
        </div>
      </div>

      {/* Live Order Tracking section (Only shows if active orders exist) */}
      <AnimatePresence>
        {activeOrders.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`space-y-4 ${activeTabMobile === "orders" ? "block" : "hidden md:block"}`}
          >
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Track Active Orders ({activeOrders.length})
            </h3>

            <div className="grid gap-6">
              {activeOrders.map((o) => (
                <div
                  key={o.id}
                  className="glass-panel p-6 rounded-3xl border-brand-orange/20 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

                  {/* Header info */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-white/5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-white">{o.id}</span>
                        <span className="text-[10px] text-gray-500 font-medium">from {o.hotelName}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        Assigned Gate Counter: <strong className="text-white">Counter {o.counterNumber}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase font-extrabold tracking-wider text-brand-orange bg-brand-orange/10 p-2 py-1 rounded-lg">
                        Status: {o.status}
                      </span>
                      {o.status === "ARRIVED_AT_GATE" && (
                        <button
                          onClick={() => updateOrderStatus(o.id, "COMPLETED")}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs p-2 px-4 rounded-xl transition-all shadow-lg active:scale-95 animate-bounce"
                        >
                          Confirm Pickup & Enjoy 🎉
                        </button>
                      )}
                    </div>
                  </div>

                  {/* SVG Animated GPS map - Displayed for Picked Up / Arrived statuses */}
                  {(o.status === "PICKED_UP" || o.status === "ARRIVED_AT_GATE") && (
                    <div className="my-6 bg-brand-deep/60 p-4 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-center text-xs mb-3 text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-brand-orange" /> Estimated arrival: ~3 mins
                        </span>
                        <span className="font-bold text-white">Rider: {o.assignedDriver || "Rajesh Kumar"}</span>
                      </div>

                      {/* Canvas/SVG GPS Map */}
                      <div className="relative w-full h-24 bg-[#0a0a0d] rounded-xl overflow-hidden border border-white/5">
                        {/* Map roads grid */}
                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                        {/* GPS Path Line */}
                        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M 30,50 Q 250,15 450,80 T 800,45"
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.08)"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <motion.path
                            d="M 30,50 Q 250,15 450,80 T 800,45"
                            fill="none"
                            stroke="#FF6B00"
                            strokeWidth="4"
                            strokeLinecap="round"
                            initial={{ strokeDasharray: "1000", strokeDashoffset: "1000" }}
                            animate={{ strokeDashoffset: 1000 - (deliveryLocationProgress / 100) * 1000 }}
                            transition={{ ease: "easeInOut" }}
                          />
                        </svg>

                        {/* Start (Hotel logo node) */}
                        <div className="absolute left-6 top-10 w-6 h-6 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-xs">
                          🏨
                        </div>

                        {/* Destination (Hostel Gate counter node) */}
                        <div className="absolute right-6 top-8 p-1.5 rounded-lg bg-brand-orange text-white font-extrabold text-[9px]">
                          Counter {o.counterNumber}
                        </div>

                        {/* Moving motorcycle rider */}
                        <div
                          className="absolute w-8 h-8 rounded-full bg-brand-deep border border-brand-orange flex items-center justify-center shadow-lg text-lg animate-motorcycle"
                          style={{
                            left: `calc(30px + (${deliveryLocationProgress}% * 0.88))`,
                            top: `${40 - Math.sin((deliveryLocationProgress / 100) * Math.PI) * 15}px`,
                            transition: "all 0.5s ease-out"
                          }}
                        >
                          🛵
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Progress tracker timeline */}
                  <div className="mt-6 grid grid-cols-5 text-center text-[10px] text-gray-500 relative">
                    <div className="absolute top-1.5 left-[10%] right-[10%] h-[2px] bg-white/5 -z-10" />

                    {[
                      { status: "PLACED", label: "Order Placed" },
                      { status: "ACCEPTED", label: "Accepted" },
                      { status: "PREPARING", label: "Preparing" },
                      { status: "PICKED_UP", label: "In Batch Transit" },
                      { status: "ARRIVED_AT_GATE", label: "Ready at Gate" }
                    ].map((step, idx) => {
                      const statuses = ["PLACED", "ACCEPTED", "PREPARING", "PICKED_UP", "ARRIVED_AT_GATE", "COMPLETED"];
                      const currentIdx = statuses.indexOf(o.status);
                      const stepIdx = statuses.indexOf(step.status);
                      const isDone = currentIdx >= stepIdx;
                      const isCurrent = o.status === step.status;

                      return (
                        <div key={idx} className="flex flex-col items-center">
                          <div
                            className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-all ${
                              isDone
                                ? "bg-brand-orange border-brand-orange shadow-lg shadow-brand-orange/30 text-white"
                                : "bg-brand-deep border-white/10"
                            } ${isCurrent ? "scale-125 animate-ping absolute" : ""}`}
                          />
                          <div
                            className={`w-3.5 h-3.5 rounded-full border transition-all -mb-1 ${
                              isDone ? "bg-brand-orange border-brand-orange" : "bg-brand-deep border-white/10"
                            }`}
                          />
                          <span className={`mt-2 font-semibold ${isDone ? "text-white" : ""}`}>{step.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Dashboard Shop Layout */}
      <div className={`grid md:grid-cols-12 gap-8 items-start ${activeTabMobile === "catalog" ? "block" : "hidden md:block"}`}>
        {/* Left Side catalog browser */}
        <div className="md:col-span-12 space-y-6">
          {/* Filters, search, cart trigger */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food or hotel..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/5 rounded-full text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
              />
            </div>

            {/* View Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-red text-white text-xs font-bold px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-brand-orange/20 active:scale-95 transition-all flex items-center justify-center gap-2 group relative"
            >
              View Basket <ShoppingBag className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-brand-orange text-[10px] font-black w-5 h-5 rounded-full border border-brand-orange flex items-center justify-center shadow">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Horizontal Category Slider */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`py-2 px-5 text-xs font-bold rounded-full border whitespace-nowrap transition-all ${
                  activeCategory === c
                    ? "bg-brand-orange border-brand-orange text-white"
                    : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Catalog Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredCatalog.length > 0 ? (
              filteredCatalog.map((food) => (
                <div
                  key={food.id}
                  className="glass-card rounded-3xl overflow-hidden flex flex-col relative group"
                >
                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-lg flex items-center gap-1 text-[10px] text-amber-400 font-bold z-10 border border-white/5">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{food.rating}</span>
                  </div>

                  {/* Food Image */}
                  <div className="h-44 relative bg-brand-deep overflow-hidden">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] text-brand-orange font-bold uppercase tracking-wider block">
                        {food.hotelName}
                      </span>
                      <h4 className="font-extrabold text-sm text-white line-clamp-1 mt-0.5">{food.name}</h4>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[10px] text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-orange" /> {food.deliveryTime}m
                        </span>
                        <span>•</span>
                        <span>{food.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-base font-extrabold text-white">₹{food.price}</span>
                      <button
                        onClick={() => addToCart(food)}
                        className="bg-brand-orange/10 hover:bg-brand-orange border border-brand-orange/20 hover:border-brand-orange text-brand-orange hover:text-white text-xs font-bold py-1.5 px-3.5 rounded-full transition-all active:scale-95 flex items-center gap-1"
                      >
                        Add <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-gray-500 text-xs">
                No items match your search or filter. Try a different category!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-out Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-[#0F0F12] border-l border-white/10 shadow-2xl z-50 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-brand-deep/30">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-orange" />
                  <h3 className="font-extrabold text-base text-white">Your Food Basket</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-white/5 text-gray-500 hover:text-white rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.food.id}
                      className="bg-white/5 border border-white/5 p-3 rounded-2xl flex items-center justify-between gap-4"
                    >
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] text-brand-orange font-bold uppercase tracking-wider block">
                          {item.food.hotelName}
                        </span>
                        <h4 className="font-bold text-xs text-white line-clamp-1 mt-0.5">{item.food.name}</h4>
                        <span className="text-xs font-semibold text-gray-400 block mt-1">₹{item.food.price}</span>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.food.id, -1)}
                          className="w-7 h-7 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-all flex items-center justify-center active:scale-90"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-mono font-bold text-white w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.food.id, 1)}
                          className="w-7 h-7 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-all flex items-center justify-center active:scale-90"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => removeFromCart(item.food.id)}
                          className="w-7 h-7 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-all flex items-center justify-center ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 text-gray-500 text-xs flex flex-col items-center gap-2">
                    <span>🧺</span>
                    <span>Basket is empty. Load some hot meals!</span>
                  </div>
                )}
              </div>

              {/* Checkout Controls */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/5 bg-brand-deep/30 space-y-6">
                  {/* Gate selector - Very Important! */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 block">
                      Choose Designated Gate Counter
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSelectedCounter(num)}
                          className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                            selectedCounter === num
                              ? "bg-brand-orange border-brand-orange text-white shadow-lg shadow-brand-orange/20"
                              : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          C{num}
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-500 block italic">
                      * Delivery inside the hostel campus is strictly prohibited. Orders always drop at counter.
                    </span>
                  </div>

                  {/* Delivery Radius Tester (For testing charges) */}
                  <div className="space-y-2 bg-white/5 p-3 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400">Rider Distance (KM):</span>
                      <strong className="text-white">{deliveryRadius} KM</strong>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="10.0"
                      step="0.5"
                      value={deliveryRadius}
                      onChange={(e) => setDeliveryRadius(parseFloat(e.target.value))}
                      className="w-full accent-brand-orange h-1 rounded-lg cursor-pointer bg-white/10"
                    />
                    <div className="flex justify-between text-[9px] text-gray-500">
                      <span>1 KM (Free Delivery)</span>
                      <span>10 KM (+₹25 Fee)</span>
                    </div>
                  </div>

                  {/* Total Calcs */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span className="font-semibold text-white">₹{cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Delivery Fee</span>
                      <span className="font-semibold text-white">
                        {deliveryFee === 0 ? <strong className="text-emerald-500">Free</strong> : `₹${deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-white/5">
                      <strong className="text-white">Order Total</strong>
                      <strong className="text-brand-orange text-lg">₹{cartSubtotal + deliveryFee}</strong>
                    </div>
                  </div>

                  {/* Cash On Delivery locked Alert */}
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-500 flex justify-between items-center font-semibold">
                    <span>💳 Online Razorpay payments only.</span>
                    <span>COD coming soon.</span>
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleCheckoutClick}
                    className="w-full py-4 bg-gradient-to-r from-brand-orange to-brand-red hover:shadow-xl hover:shadow-brand-orange/20 text-white font-bold text-sm rounded-2xl active:scale-95 transition-all flex items-center justify-center gap-2 group"
                  >
                    Proceed to Razorpay <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Razorpay Simulation Modal */}
      <AnimatePresence>
        {showRazorpay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRazorpay(false)}
              className="absolute inset-0 bg-black"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-sm bg-[#131317] border border-white/10 p-6 rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              {/* Succession Overlay */}
              <AnimatePresence>
                {paymentSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center text-center p-6 z-20"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce mb-4" />
                    <h4 className="font-extrabold text-base text-emerald-500">Payment Approved!</h4>
                    <p className="text-xs text-gray-500 mt-2">
                      Razorpay Txn: {Math.floor(100000 + Math.random() * 900000)}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1">Generating order tickets inside batch...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="text-lg">💳</span>
                  <div>
                    <h4 className="font-extrabold text-xs text-white">Razorpay Secure Checkout</h4>
                    <p className="text-[9px] text-gray-500">Merchant: Vidial Drop Platform</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRazorpay(false)}
                  className="p-1 hover:bg-white/5 text-gray-500 hover:text-white rounded-lg transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Total amount */}
              <div className="text-center py-5 bg-brand-deep/50 rounded-2xl border border-white/5 my-4">
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">
                  Amount Payable
                </span>
                <span className="text-3xl font-extrabold text-white">₹{cartSubtotal + deliveryFee}</span>
              </div>

              {/* Form details */}
              <form onSubmit={handlePaySubmit} className="space-y-4">
                {/* Method selector */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { type: "UPI", label: "UPI ID" },
                    { type: "CARD", label: "Card" },
                    { type: "WALLET", label: "Wallet" }
                  ].map((m) => (
                    <button
                      key={m.type}
                      type="button"
                      onClick={() => setPaymentMethod(m.type as any)}
                      className={`py-2 text-[10px] uppercase font-bold tracking-wider rounded-xl border text-center transition-all ${
                        paymentMethod === m.type
                          ? "bg-white/10 border-brand-orange text-brand-orange font-bold"
                          : "bg-transparent border-white/5 text-gray-500"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {paymentMethod === "UPI" && (
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Virtual Payment Address</label>
                    <input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. name@upi"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none font-mono"
                    />
                  </div>
                )}

                {paymentMethod === "CARD" && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-gray-400">Card Number</label>
                      <input
                        type="text"
                        required
                        placeholder="4111 2222 3333 4444"
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold text-gray-400">Expiry</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase font-bold text-gray-400">CVV</label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          placeholder="•••"
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none text-center font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "WALLET" && (
                  <div className="py-2 text-center text-xs text-gray-500">
                    UPI and Cards are highly recommended for faster student processing.
                  </div>
                )}

                {/* Info and Pay button */}
                <p className="text-[9px] text-gray-500 text-center">
                  🔐 Secured by Razorpay 256-bit AES encryption.
                </p>

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full py-3.5 bg-brand-orange text-white font-bold text-xs rounded-xl hover:shadow-lg hover:shadow-brand-orange/20 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isPaying ? "Processing Payment..." : `Pay ₹${cartSubtotal + deliveryFee} Securely`}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/85 backdrop-blur-lg border-t border-white/5 py-2.5 px-6 flex justify-around items-center">
        <button
          onClick={() => setActiveTabMobile("catalog")}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTabMobile === "catalog" ? "text-brand-orange scale-110 font-bold" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[9px]">Menu Shop</span>
        </button>

        <button
          onClick={() => {
            setIsCartOpen(true);
          }}
          className="flex flex-col items-center gap-1 text-gray-500 hover:text-gray-300 relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-orange text-white text-[8px] font-black w-4 h-4 rounded-full border border-black flex items-center justify-center">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <span className="text-[9px]">Basket</span>
        </button>

        <button
          onClick={() => setActiveTabMobile("orders")}
          className={`flex flex-col items-center gap-1 transition-all relative ${
            activeTabMobile === "orders" ? "text-brand-orange scale-110 font-bold" : "text-gray-500 hover:text-gray-300"
          }`}
        >
          <div className="relative">
            <Clock className="w-5 h-5" />
            {activeOrders.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-orange w-2 h-2 rounded-full animate-ping" />
            )}
          </div>
          <span className="text-[9px]">Track Runs</span>
        </button>
      </div>
    </div>
  );
}
