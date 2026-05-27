"use client";

import React, { useState, useEffect } from "react";
import { useAppState, Order, OrderStatus } from "@/context/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Store,
  Clock,
  TrendingUp,
  DollarSign,
  PieChart,
  Plus,
  Trash2,
  Check,
  X,
  PlusCircle,
  FileText,
  Percent,
  CheckCircle2,
  AlertTriangle,
  Play
} from "lucide-react";

export default function HotelDashboard() {
  const {
    hotels,
    orders,
    updateOrderStatus,
    rejectOrder,
    addMenuItem
  } = useAppState();

  // Select hotel context for demo purposes
  const [selectedHotelId, setSelectedHotelId] = useState<string>("h1");

  // Form states for new menu item
  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState("Biriyani");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemPrep, setNewItemPrep] = useState("20");
  const [newItemImage, setNewItemImage] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const activeHotel = hotels.find((h) => h.id === selectedHotelId) || hotels[0];

  // Filters orders placed for this specific hotel
  const hotelOrders = orders.filter((o) => o.hotelId === activeHotel.id);
  const incomingOrders = hotelOrders.filter((o) => o.status === "PLACED");
  const preparingOrders = hotelOrders.filter(
    (o) => o.status === "ACCEPTED" || o.status === "PREPARING" || o.status === "READY_FOR_PICKUP"
  );
  const completedOrders = hotelOrders.filter((o) => o.status === "COMPLETED");

  // Trigger sound effect on new incoming orders for testing
  useEffect(() => {
    if (incomingOrders.length > 0) {
      try {
        const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav");
        audio.volume = 0.3;
        audio.play().catch(() => {});
      } catch (e) {}
    }
  }, [incomingOrders.length]);

  // Handle adding new food item
  const handleAddFoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) return;

    const defaultImg = newItemImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60";

    addMenuItem(activeHotel.id, {
      name: newItemName,
      price: parseFloat(newItemPrice),
      image: defaultImg,
      category: newItemCategory,
      rating: 4.5,
      deliveryTime: parseInt(newItemPrep)
    });

    setNewItemName("");
    setNewItemPrice("");
    setNewItemImage("");
    setShowAddForm(false);
  };

  // Commission calculations
  const totalOrdersCount = hotelOrders.length;
  const grossRevenue = hotelOrders.reduce((sum, o) => sum + o.subtotal, 0);
  const commissionPaid = Math.round(grossRevenue * (activeHotel.commissionRate / 100));
  const netEarnings = grossRevenue - commissionPaid;

  return (
    <div className="container mx-auto px-3 py-6 sm:px-4 sm:py-8 max-w-6xl flex-1 flex flex-col gap-6 sm:gap-8">
      {/* Top Selector Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl" />
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Hotel Partner Mode
            </span>
            <span className="text-xs text-gray-500 font-medium">Platform Fee: {activeHotel.commissionRate}%</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-1">
            {activeHotel.name} Kitchen
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Manage live order requests, advance chef status, and track commissions.</p>
        </div>

        {/* Hotel Switcher */}
        <div className="w-full md:w-auto flex items-center justify-between sm:justify-start gap-2 bg-brand-deep/50 border border-white/5 p-2 rounded-2xl">
          <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider px-2">Swap Kitchen:</label>
          <select
            value={selectedHotelId}
            onChange={(e) => setSelectedHotelId(e.target.value)}
            className="bg-[#121216] border border-white/5 text-xs text-white p-2 rounded-xl focus:outline-none cursor-pointer focus:border-brand-orange"
          >
            {hotels.map((h) => (
              <option key={h.id} value={h.id}>
                {h.logo} {h.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Incoming Orders Panel (Flashing alarm sound) */}
      <AnimatePresence>
        {incomingOrders.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-red-500 flex items-center gap-2 animate-pulse">
              <AlertTriangle className="w-4 h-4" /> Live Incoming Orders ({incomingOrders.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {incomingOrders.map((o) => (
                <div
                  key={o.id}
                  className="glass-panel-orange p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-brand-orange/40 relative overflow-hidden animate-pulse-glow"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs bg-brand-orange text-white font-extrabold px-2 py-0.5 rounded-md">
                        {o.id}
                      </span>
                      <h4 className="font-extrabold text-sm text-white mt-2">
                        Deliver to: <strong className="text-brand-orange">Counter {o.counterNumber}</strong>
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">Ordered by Priya (Room {o.customerRoom})</p>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-bold text-white block">₹{o.subtotal}</span>
                      <span className="text-[9px] text-gray-500">Platform Comm: -₹{o.commission}</span>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="mt-4 pt-3 border-t border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-gray-500">Dish Items:</span>
                    {o.items.map((i, idx) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span className="text-gray-300">
                          {i.food.name} <strong className="text-brand-orange">x{i.quantity}</strong>
                        </span>
                        <span className="text-gray-500">₹{i.food.price * i.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={() => updateOrderStatus(o.id, "ACCEPTED")}
                      className="flex-1 bg-brand-orange hover:bg-brand-red text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-4 h-4" /> Accept Order
                    </button>
                    <button
                      onClick={() => rejectOrder(o.id)}
                      className="glass-panel border-white/5 hover:bg-white/5 text-gray-400 hover:text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all text-center active:scale-95"
                    >
                      <X className="w-4 h-4 inline-block mr-1" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Kitchen Operations Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Side: Kitchen Active preparing queue */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
            🍳 Chef's Cooking Board ({preparingOrders.length} active)
          </h3>

          <div className="space-y-4">
            {preparingOrders.length > 0 ? (
              preparingOrders.map((o) => (
                <div
                  key={o.id}
                  className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start border-b border-white/5 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs text-white">{o.id}</span>
                        <span className="text-[10px] text-gray-500 font-semibold">Counter {o.counterNumber}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">Room {o.customerRoom} • Placed at {o.placedAt}</p>
                    </div>

                    <div className="text-right">
                      {o.status === "ACCEPTED" && (
                        <span className="text-[9px] bg-yellow-500/10 text-yellow-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                          Pending Prep
                        </span>
                      )}
                      {o.status === "PREPARING" && (
                        <span className="text-[9px] bg-brand-orange/20 text-brand-orange font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                          Cooking
                        </span>
                      )}
                      {o.status === "READY_FOR_PICKUP" && (
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Ready for Rider
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="py-3 space-y-1">
                    {o.items.map((i, idx) => (
                      <div key={idx} className="flex justify-between text-xs">
                        <span className="text-gray-300">{i.food.name} <strong className="text-brand-orange">x{i.quantity}</strong></span>
                        <span className="text-gray-500">₹{i.food.price * i.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Kitchen Status triggers */}
                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-end gap-2">
                    {o.status === "ACCEPTED" && (
                      <button
                        onClick={() => updateOrderStatus(o.id, "PREPARING")}
                        className="bg-brand-orange text-white font-bold text-xs p-2 px-4 rounded-xl hover:shadow-lg active:scale-95 transition-all flex items-center gap-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" /> Start Preparing
                      </button>
                    )}
                    {o.status === "PREPARING" && (
                      <button
                        onClick={() => updateOrderStatus(o.id, "READY_FOR_PICKUP")}
                        className="bg-emerald-500 text-white font-bold text-xs p-2 px-4 rounded-xl hover:shadow-lg active:scale-95 transition-all flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Mark Prepared
                      </button>
                    )}
                    {o.status === "READY_FOR_PICKUP" && (
                      <span className="text-[10px] text-gray-500 italic">
                        Waiting for batch dispatch courier...
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-gray-500 text-xs glass-panel rounded-2xl sm:rounded-3xl border-white/5">
                No orders are currently in preparation. Take a breath! 🥗
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Operations management & Earnings */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
            📈 Kitchen Analytics & Menu
          </h3>

          {/* Stats widget grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/5 p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Total Orders</span>
              <strong className="text-lg sm:text-xl font-extrabold text-white mt-1 block">{totalOrdersCount}</strong>
            </div>
            <div className="bg-white/5 border border-white/5 p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Gross Sales</span>
              <strong className="text-lg sm:text-xl font-extrabold text-white mt-1 block">₹{grossRevenue}</strong>
            </div>
            <div className="bg-white/5 border border-white/5 p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Commission</span>
              <strong className="text-lg sm:text-xl font-extrabold text-red-400 mt-1 block">₹{commissionPaid}</strong>
              <span className="text-[8px] text-gray-500">Cut: {activeHotel.commissionRate}%</span>
            </div>
            <div className="bg-white/5 border border-white/5 p-4 rounded-xl sm:rounded-2xl">
              <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">Net Profit</span>
              <strong className="text-lg sm:text-xl font-extrabold text-emerald-500 mt-1 block">₹{netEarnings}</strong>
            </div>
          </div>

          {/* Peak Timings chart */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5">
            <h4 className="font-extrabold text-xs text-white mb-4 uppercase tracking-wider flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-brand-orange" /> Peak Order Timings
            </h4>

            {/* Glowing bar chart */}
            <div className="h-28 flex items-end gap-3 px-2 pt-4 relative">
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/10" />

              {[
                { label: "12PM", height: "40%", current: false },
                { label: "4PM", height: "15%", current: false },
                { label: "8PM", height: "95%", current: true }, // Peak hostel hours
                { label: "11PM", height: "70%", current: false }
              ].map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      bar.current
                        ? "bg-gradient-to-t from-brand-orange to-brand-red shadow-lg shadow-brand-orange/30"
                        : "bg-white/10"
                    }`}
                    style={{ height: bar.height }}
                  />
                  <span className="text-[9px] text-gray-500 font-bold">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Management Box */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <h4 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Store className="w-4 h-4 text-brand-orange" /> Menu Catalog ({activeHotel.menu.length})
              </h4>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="text-brand-orange text-xs font-bold hover:underline flex items-center gap-0.5"
              >
                <PlusCircle className="w-3.5 h-3.5" /> Add Dish
              </button>
            </div>

            {/* Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAddFoodSubmit}
                  className="bg-brand-deep/60 p-4 rounded-xl border border-white/5 space-y-3 overflow-hidden text-xs"
                >
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Dish Name</label>
                    <input
                      type="text"
                      required
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      placeholder="e.g. Szechuan Fried Rice"
                      className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-gray-400">Category</label>
                      <select
                        value={newItemCategory}
                        onChange={(e) => setNewItemCategory(e.target.value)}
                        className="w-full p-2 bg-[#121216] border border-white/5 rounded-xl text-xs text-white focus:outline-none"
                      >
                        {["Meals", "Snacks", "Juice", "Biriyani", "Fast Food", "Ice Cream", "Healthy Food"].map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] uppercase font-bold text-gray-400">Price (₹)</label>
                      <input
                        type="number"
                        required
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value)}
                        placeholder="150"
                        className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1 col-span-2">
                      <label className="text-[9px] uppercase font-bold text-gray-400">Image Cover URL (Optional)</label>
                      <input
                        type="text"
                        value={newItemImage}
                        onChange={(e) => setNewItemImage(e.target.value)}
                        placeholder="https://unsplash..."
                        className="w-full px-3 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:border-brand-orange focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-brand-orange hover:bg-brand-red text-white font-bold text-xs rounded-xl active:scale-95 transition-all flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Inject to Catalog
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* List */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {activeHotel.menu.map((food) => (
                <div key={food.id} className="flex justify-between items-center p-2.5 bg-white/5 border border-white/5 rounded-xl text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded bg-brand-orange/10 flex items-center justify-center text-xs">🍲</span>
                    <div>
                      <h5 className="font-bold text-white">{food.name}</h5>
                      <span className="text-[9px] text-gray-500 font-semibold">{food.category} • ₹{food.price}</span>
                    </div>
                  </div>
                  <span className="text-[9px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                    In Stock
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
