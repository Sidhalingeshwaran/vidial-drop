"use client";

import React, { useState } from "react";
import { useAppState, Role } from "@/context/AppStateContext";
import { User, Store, Truck, ShieldAlert, Sparkles, ChevronUp, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function DevRoleSwitcher() {
  const { activeRole, setActiveRole, orders } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Find notification badges for each role
  const pendingHotelOrders = orders.filter((o) => o.status === "PLACED").length;
  const pendingDeliveryOrders = orders.filter(
    (o) => (o.status === "ACCEPTED" || o.status === "PREPARING" || o.status === "READY_FOR_PICKUP") && !o.batchId
  ).length;

  const roles: { type: Role; label: string; icon: any; color: string; path: string; badge?: number }[] = [
    {
      type: "CUSTOMER",
      label: "Customer Portal",
      icon: User,
      color: "from-orange-500 to-amber-500",
      path: "/dashboard/customer"
    },
    {
      type: "HOTEL",
      label: "Hotel Dashboard",
      icon: Store,
      color: "from-red-500 to-orange-500",
      path: "/dashboard/hotel",
      badge: pendingHotelOrders
    },
    {
      type: "DELIVERY",
      label: "Delivery Agent",
      icon: Truck,
      color: "from-blue-500 to-indigo-500",
      path: "/dashboard/delivery",
      badge: pendingDeliveryOrders
    },
    {
      type: "ADMIN",
      label: "Admin Panel",
      icon: ShieldAlert,
      color: "from-purple-500 to-pink-500",
      path: "/dashboard/admin"
    }
  ];

  const handleRoleChange = (role: Role, path: string) => {
    setActiveRole(role);
    router.push(path);
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            className="mb-3 w-64 glass-panel-heavy p-4 rounded-2xl shadow-2xl border border-white/10"
          >
            <div className="flex items-center gap-2 pb-3 mb-3 border-b border-white/10">
              <Sparkles className="w-4 h-4 text-brand-orange animate-pulse" />
              <h3 className="font-semibold text-xs text-white uppercase tracking-wider">
                Dev Simulator Sandbox
              </h3>
            </div>

            <div className="space-y-2">
              {roles.map((r) => {
                const Icon = r.icon;
                const isActive = activeRole === r.type;

                return (
                  <button
                    key={r.type}
                    onClick={() => handleRoleChange(r.type, r.path)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-sm transition-all relative overflow-hidden group ${
                      isActive
                        ? "bg-brand-orange text-white font-semibold shadow-lg shadow-brand-orange/20"
                        : "hover:bg-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3 z-10">
                      <div
                        className={`p-1.5 rounded-lg ${
                          isActive ? "bg-white/20" : "bg-white/5 group-hover:bg-white/10"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span>{r.label}</span>
                    </div>

                    {/* Pending notification counts */}
                    {r.badge !== undefined && r.badge > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold z-10 ${
                          isActive ? "bg-white text-brand-orange" : "bg-brand-orange text-white"
                        } animate-bounce`}
                      >
                        {r.badge}
                      </span>
                    )}

                    {isActive && (
                      <motion.div
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-[10px] text-gray-500 text-center">
              * Click any role to instantly log in as that persona and trace order batches.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-panel p-3.5 px-4 rounded-full flex items-center gap-2 hover:border-brand-orange/40 text-brand-light transition-all shadow-xl hover:shadow-brand-orange/10 group active:scale-95"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
        <span className="text-xs font-semibold uppercase tracking-wider group-hover:text-brand-orange transition-colors">
          Role: {activeRole}
        </span>
        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
      </button>
    </div>
  );
}
