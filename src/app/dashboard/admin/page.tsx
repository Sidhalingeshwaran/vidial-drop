"use client";

import React, { useState } from "react";
import { useAppState, Hotel, Order } from "@/context/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  Percent,
  TrendingUp,
  DollarSign,
  Users,
  Store,
  QrCode,
  Download,
  AlertTriangle,
  Clock,
  ListOrdered,
  Search,
  CheckCircle2,
  FileCheck
} from "lucide-react";
import confetti from "canvas-confetti";

export default function AdminDashboard() {
  const {
    hotels,
    orders,
    batches,
    deliveryPartners,
    updateCommissionRate
  } = useAppState();

  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingFlyer, setDownloadingFlyer] = useState(false);

  // Global calculations
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const platformCommissionsCollected = orders.reduce((sum, o) => sum + o.commission, 0);
  const activeHotelsCount = hotels.length;
  const activeBatchesCount = batches.filter((b) => b.status !== "COMPLETED").length;

  const handleDownloadFlyer = () => {
    setDownloadingFlyer(true);
    setTimeout(() => {
      setDownloadingFlyer(false);
      confetti({
        particleCount: 100,
        spread: 40,
        origin: { y: 0.6 },
        colors: ["#FF6B00", "#FFFFFF"]
      });
      // Simulate browser trigger download
      try {
        window.print();
      } catch (e) {}
    }, 1500);
  };

  // Filter orders for global monitor search
  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.hotelName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-3 py-6 sm:px-4 sm:py-8 max-w-6xl flex-1 flex flex-col gap-6 sm:gap-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl" />
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Control Panel Mode
            </span>
            <span className="text-xs text-gray-500 font-medium">Secured Node Console</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-1">
            Vidial Drop Admin Board
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Global operations supervisor, kitchen billing controls, and batch monitoring.</p>
        </div>

        {/* Global flyer shortcut */}
        <button
          onClick={handleDownloadFlyer}
          disabled={downloadingFlyer}
          className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black font-bold text-xs px-5 py-2.5 rounded-full transition-all active:scale-95 flex items-center justify-center gap-2 shadow"
        >
          {downloadingFlyer ? (
            "Generating Flyer PDF..."
          ) : (
            <>
              Flyer Center <Download className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Main Scorecard stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Gross Platform Sales", val: `₹${totalSales}`, icon: DollarSign, color: "text-brand-orange bg-brand-orange/10" },
          { label: "Commissions Collected", val: `₹${platformCommissionsCollected}`, icon: Percent, color: "text-emerald-400 bg-emerald-500/10" },
          { label: "Active Kitchen Partners", val: activeHotelsCount, icon: Store, color: "text-blue-400 bg-blue-500/10" },
          { label: "Live Delivery Batches", val: activeBatchesCount, icon: TrendingUp, color: "text-purple-400 bg-purple-500/10" }
        ].map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl sm:rounded-2xl flex items-center gap-4 justify-between">
              <div>
                <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider block">{s.label}</span>
                <strong className="text-lg sm:text-xl md:text-2xl font-extrabold text-white mt-1 block">{s.val}</strong>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Operations Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Side: Kitchen billing & Commission slider manager */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
            ⚙️ Commission Rate & Kitchen controls
          </h3>

          <div className="space-y-4">
            {hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5 space-y-4 relative overflow-hidden"
              >
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-xl bg-white/5 p-1 rounded">{hotel.logo}</span>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">{hotel.name}</h4>
                      <span className="text-[9px] text-gray-500 font-semibold">Orders: {hotel.ordersCount}</span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-brand-orange">{hotel.commissionRate}% platform cut</span>
                </div>

                {/* Adjusting Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-gray-400">
                    <span>Adjust Commission Rate:</span>
                    <strong className="text-white">{hotel.commissionRate}%</strong>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="10"
                    step="0.5"
                    value={hotel.commissionRate}
                    onChange={(e) => updateCommissionRate(hotel.id, parseFloat(e.target.value))}
                    className="w-full accent-brand-orange h-1 rounded-lg cursor-pointer bg-white/10"
                  />
                  <div className="flex justify-between text-[8px] text-gray-500">
                    <span>Min Fee: 8%</span>
                    <span>Max Fee: 10%</span>
                  </div>
                </div>

                <div className="flex justify-between text-[10px] text-gray-400 pt-2 border-t border-white/5">
                  <span>Simulated Earned platform cut:</span>
                  <strong className="text-emerald-500">
                    ₹{Math.round(hotel.earnings * (hotel.commissionRate / 100))}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Global live order feed monitor */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
              <ListOrdered className="w-4 h-4" /> Global Orders monitor
            </h3>

            {/* Search */}
            <div className="relative w-full sm:max-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders..."
                className="w-full pl-8 pr-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-[10px] text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange"
              />
            </div>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((o) => (
                <div
                  key={o.id}
                  className="bg-white/5 border border-white/5 p-3.5 rounded-xl sm:rounded-2xl flex justify-between items-center text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-white font-bold">{o.id}</strong>
                      <span className="text-[9px] text-gray-500 font-semibold">{o.hotelName}</span>
                    </div>
                    <p className="text-[9px] text-gray-400 mt-1">
                      Room {o.customerRoom} • Gate: Counter {o.counterNumber}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="font-extrabold text-white block">₹{o.total}</span>
                    <span
                      className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-full block mt-1 uppercase tracking-wider ${
                        o.status === "COMPLETED"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : o.status === "ARRIVED_AT_GATE"
                          ? "bg-blue-500/20 text-blue-400 animate-pulse"
                          : "bg-brand-orange/20 text-brand-orange"
                      }`}
                    >
                      {o.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-gray-500 text-xs">
                No orders registered on platform yet. Place orders to test! 🥗
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Downloadable QR Code Flyer Showcase */}
      <section className="py-6 border-t border-white/5">
        <div className="max-w-xl mx-auto glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-white/10 text-center space-y-4 relative">
          <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 rounded bg-brand-orange/20 text-brand-orange text-[9px] font-bold uppercase tracking-wider">
            Flyer Preview
          </div>

          <span className="text-lg">📢</span>
          <h3 className="font-extrabold text-base text-white">Vidial Drop scan poster</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Printed flyers containing this QR code are placed in every hostel study block and entrance gate. Scan to order in 1-click.
          </p>

          {/* Styled Flyer Visualizer */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl w-full max-w-[180px] sm:max-w-[200px] h-52 mx-auto flex flex-col items-center justify-between text-black shadow-xl">
            <span className="font-black text-xs tracking-tight bg-gradient-to-r from-brand-orange to-brand-red bg-clip-text text-transparent">
              Vidial Drop
            </span>
            <QrCode className="w-20 h-20 sm:w-24 sm:h-24 text-black" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-gray-500">
              “Drop. Pick. Enjoy.”
            </span>
          </div>

          <button
            onClick={handleDownloadFlyer}
            className="bg-brand-orange hover:bg-brand-red text-white text-xs font-bold py-2.5 px-5 rounded-full transition-all active:scale-95 flex items-center gap-1.5 mx-auto"
          >
            <Download className="w-3.5 h-3.5" /> Download Flyer PDF
          </button>
        </div>
      </section>
    </div>
  );
}
