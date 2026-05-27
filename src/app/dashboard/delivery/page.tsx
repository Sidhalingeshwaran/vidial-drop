"use client";

import React, { useState } from "react";
import { useAppState, Order, Batch } from "@/context/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Map,
  Clock,
  CheckSquare,
  Navigation,
  Sparkles,
  Phone,
  ShieldAlert,
  AlertCircle,
  Play,
  CheckCircle2,
  TrendingUp,
  MapPin
} from "lucide-react";

export default function DeliveryDashboard() {
  const {
    orders,
    batches,
    deliveryPartners,
    batchTimer,
    forceDispatchBatch,
    deliveryLocationProgress
  } = useAppState();

  // Active driver context for demo purposes
  const [selectedDriverId, setSelectedDriverId] = useState<string>("d1");

  const activeDriver = deliveryPartners.find((d) => d.id === selectedDriverId) || deliveryPartners[0];

  // Find active batches for this driver
  const driverBatches = batches.filter((b) => b.driverId === activeDriver.id);
  const activeBatch = driverBatches.find((b) => b.status !== "COMPLETED");

  // Orders waiting to be batched
  const pendingOrdersToBatch = orders.filter(
    (o) => (o.status === "ACCEPTED" || o.status === "PREPARING" || o.status === "READY_FOR_PICKUP") && !o.batchId
  );

  // Grouped orders for active batch
  const batchOrders = activeBatch
    ? orders.filter((o) => activeBatch.orderIds.includes(o.id))
    : [];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="container mx-auto px-3 py-6 sm:px-4 sm:py-8 max-w-6xl flex-1 flex flex-col gap-6 sm:gap-8">
      {/* Top Selector Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl" />
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Delivery Agent Mode
            </span>
            <span className="text-xs text-gray-500 font-medium">Driver Phone: {activeDriver.phone}</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-1">
            Agent {activeDriver.name}
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Manage optimized batch routing and log Gate Counter drops.</p>
        </div>

        {/* Driver Selector */}
        <div className="w-full md:w-auto flex items-center justify-between sm:justify-start gap-2 bg-brand-deep/50 border border-white/5 p-2 rounded-2xl">
          <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider px-2">Swap Rider:</label>
          <select
            value={selectedDriverId}
            onChange={(e) => setSelectedDriverId(e.target.value)}
            className="bg-[#121216] border border-white/5 text-xs text-white p-2 rounded-xl focus:outline-none cursor-pointer focus:border-brand-orange"
          >
            {deliveryPartners.map((d) => (
              <option key={d.id} value={d.id}>
                🛵 {d.name} ({d.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Side: Active Batch Panel */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
              <Truck className="w-4 h-4" /> Active Batch Run
            </h3>
            <span className="text-xs text-gray-500 font-medium">Status: {activeDriver.status}</span>
          </div>

          <AnimatePresence mode="wait">
            {activeBatch ? (
              <motion.div
                key="active-batch"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-white/10 space-y-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

                {/* Batch meta info */}
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500">Active Routing Code</span>
                    <h4 className="font-extrabold text-sm text-white mt-1">{activeBatch.id}</h4>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-gray-500 block">Orders Loaded</span>
                    <strong className="text-base text-brand-orange mt-1 block">
                      {activeBatch.orderIds.length} Orders
                    </strong>
                  </div>
                </div>

                {/* Simulated GPS Route Tracker Map */}
                <div className="bg-brand-deep/50 p-4 rounded-xl sm:rounded-2xl border border-white/5 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-semibold flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5 text-brand-orange" /> Route Navigation Overlay
                    </span>
                    <span className="text-[10px] text-gray-500 font-bold">Progress: {deliveryLocationProgress}%</span>
                  </div>

                  {/* SVG Map Layout */}
                  <div className="relative w-full h-32 bg-black rounded-xl overflow-hidden border border-white/5">
                    {/* Road girds */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:15px_15px]" />

                    {/* Schematics path */}
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M 30,70 L 150,30 L 300,90 L 450,40 L 600,80"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.05)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <motion.path
                        d="M 30,70 L 150,30 L 300,90 L 450,40 L 600,80"
                        fill="none"
                        stroke="#FF6B00"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: "800", strokeDashoffset: "800" }}
                        animate={{ strokeDashoffset: 800 - (deliveryLocationProgress / 100) * 800 }}
                      />
                    </svg>

                    {/* Nodes */}
                    <div className="absolute left-6 top-14 w-5 h-5 rounded-full bg-brand-deep border border-white/10 flex items-center justify-center text-[9px]">
                      🏨
                    </div>

                    <div className="absolute right-6 top-16 w-5 h-5 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-[9px]">
                      G
                    </div>

                    {/* Moving motorcycle */}
                    <div
                      className="absolute w-7 h-7 rounded-full bg-brand-deep border border-brand-orange flex items-center justify-center shadow-lg text-sm"
                      style={{
                        left: `calc(20px + (${deliveryLocationProgress}% * 0.88))`,
                        top: `${50 - Math.sin((deliveryLocationProgress / 100) * Math.PI) * 15}px`,
                        transition: "all 0.5s ease-out"
                      }}
                    >
                      🛵
                    </div>
                  </div>
                </div>

                {/* Batch stops checklist */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-bold text-gray-500">Stops Checklist (Optimized Order)</h4>

                  <div className="space-y-2">
                    {batchOrders.map((o) => (
                      <div
                        key={o.id}
                        className="bg-white/5 p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border border-white/5 flex justify-between items-center text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange font-extrabold text-[10px] shrink-0">
                            C{o.counterNumber}
                          </div>
                          <div className="min-w-0">
                            <h5 className="font-extrabold text-white truncate">{o.customerName}</h5>
                            <span className="text-[9px] text-gray-500 block truncate">
                              Room {o.customerRoom} • Phone: {o.customerPhone}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-extrabold text-white block">₹{o.total}</span>
                          <span className="text-[9px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded-full block mt-1 uppercase tracking-wider">
                            {o.status === "ARRIVED_AT_GATE" ? "Arrived" : o.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 text-[10px] text-gray-400 flex gap-2">
                  <AlertCircle className="w-4 h-4 text-brand-orange shrink-0" />
                  <span>
                    Confirm that food orders are dropped off precisely at the gate counter numbered. Campus administration strictly forbids delivery inside boundaries.
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center text-gray-500 text-xs glass-panel rounded-2xl sm:rounded-3xl border-white/5 flex flex-col items-center justify-center gap-3"
              >
                <span>📦</span>
                <span>You are currently Idle. Wait for order batches to pool.</span>

                {pendingOrdersToBatch.length > 0 && (
                  <button
                    onClick={forceDispatchBatch}
                    className="mt-2 bg-brand-orange hover:bg-brand-red text-white text-xs font-bold py-2 px-5 rounded-full transition-all shadow-lg active:scale-95 flex items-center gap-1.5"
                  >
                    Force Batch Dispatch ({pendingOrdersToBatch.length} Orders) <Sparkles className="w-3.5 h-3.5" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Smart Batching status logs */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <h3 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange flex items-center gap-2">
            🧭 Batching Dispatch Center
          </h3>

          {/* 10-Minute Dispatcher Ticker */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5 space-y-4">
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-orange" /> Pooling Countdown
            </h4>

            <div className="text-center py-6 bg-brand-deep/50 rounded-2xl border border-white/5">
              <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider block mb-1">
                Batch Closes In
              </span>
              <span className="text-2xl sm:text-3xl md:text-4xl font-mono font-bold text-white tracking-widest text-glow-orange">
                {formatTime(batchTimer)}
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-gray-400 pt-2">
              <div className="flex justify-between items-center">
                <span>Cooking/Ready Orders Waiting:</span>
                <strong className="text-white">{pendingOrdersToBatch.length}</strong>
              </div>
              <div className="flex justify-between items-center">
                <span>Smart Routing Mode:</span>
                <strong className="text-emerald-500">Enabled Stop Grouping</strong>
              </div>
              <div className="flex justify-between items-center">
                <span>Active Delivery Radius:</span>
                <strong className="text-white">Within 5 KM (Free Delivery)</strong>
              </div>
            </div>

            {pendingOrdersToBatch.length > 0 && (
              <button
                onClick={forceDispatchBatch}
                className="w-full py-3 bg-brand-orange hover:bg-brand-red text-white text-xs font-bold rounded-2xl active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-brand-orange/15"
              >
                Force Dispatch Grouped Batch <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Historical Trips count */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl sm:rounded-3xl border-white/5 space-y-3">
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider">
              Rider Trip Logs
            </h4>

            <div className="space-y-2 text-xs">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center">
                <span className="text-gray-400">Total Trips Completed</span>
                <strong className="text-white">{activeDriver.totalDeliveries} runs</strong>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center">
                <span className="text-gray-400">Batched Efficiency Index</span>
                <strong className="text-emerald-500">+82% Trips Reduced</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
