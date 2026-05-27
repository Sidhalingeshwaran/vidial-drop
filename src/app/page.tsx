"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppState } from "@/context/AppStateContext";
import {
  ShoppingBag,
  Clock,
  MapPin,
  QrCode,
  Shield,
  Star,
  ChevronRight,
  TrendingUp,
  Flame,
  ArrowRight,
  Users,
  Smartphone,
  Info,
  Menu,
  X
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const { batchTimer, forceDispatchBatch } = useAppState();
  const [qrScanned, setQrScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Format countdown for batch timer
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setQrScanned(true);
      setTimeout(() => {
        router.push("/auth");
      }, 1500);
    }, 3000);
  };

  // Mock data
  const testimonials = [
    {
      name: "Ananya Iyer",
      role: "Hostel Student (Block C)",
      text: "No more confusing phone calls during study week! I just select Counter 3, pay on UPI, and pick up my warm biryani. It is incredibly organized.",
      rating: 5,
      avatar: "👩‍🎓"
    },
    {
      name: "Mrs. Meenakshi",
      role: "Vidial Hostel Warden",
      text: "We used to have delivery riders crowding the main gate constantly, which was a security hazard. With Vidial Drop's batch counters, it is perfectly streamlined.",
      rating: 5,
      avatar: "👩‍🏫"
    },
    {
      name: "Chef Gunasekaran",
      role: "Owner, Biryani Mahal",
      text: "The 10-minute batching is a lifesaver. Instead of sending 5 riders for 5 separate orders, we bundle them into one drop. We save 40% on delivery costs!",
      rating: 5,
      avatar: "👨‍🍳"
    }
  ];

  const popularFoods = [
    { name: "Hyderabadi Chicken Biryani", hotel: "Biryani Mahal", price: "₹220", rating: "4.8", img: "🌶️" },
    { name: "Double Cheese Juicy Burger", hotel: "Creamy Delights", price: "₹140", rating: "4.9", img: "🍔" },
    { name: "Fresh Mango Pulp Shake", hotel: "Juice Palace", price: "₹70", rating: "4.6", img: "🥭" }
  ];

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 transition-all">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-brand-orange to-brand-red bg-clip-text text-transparent tracking-tight">
              Vidial Drop
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#how-it-works" className="hover:text-brand-orange transition-colors">How It Works</a>
            <a href="#batching" className="hover:text-brand-orange transition-colors">Batch Delivery</a>
            <a href="#popular" className="hover:text-brand-orange transition-colors">Popular Foods</a>
            <a href="#qr-section" className="hover:text-brand-orange transition-colors">Scan to Order</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/auth"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth"
              className="bg-gradient-to-r from-brand-orange to-brand-red hover:shadow-lg hover:shadow-brand-orange/20 text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all active:scale-95 flex items-center gap-2"
            >
              Order Now <ShoppingBag className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-b border-white/5 overflow-hidden z-30"
          >
            <div className="flex flex-col gap-4 p-6 text-sm font-semibold text-gray-300">
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-2 border-b border-white/5"
              >
                How It Works
              </a>
              <a
                href="#batching"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-2 border-b border-white/5"
              >
                Batch Delivery
              </a>
              <a
                href="#popular"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-2 border-b border-white/5"
              >
                Popular Foods
              </a>
              <a
                href="#qr-section"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-orange transition-colors py-2 border-b border-white/5"
              >
                Scan to Order
              </a>

              <div className="flex items-center justify-between pt-4 mt-2 border-t border-white/5">
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-gradient-to-r from-brand-orange to-brand-red text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-lg shadow-brand-orange/20 flex items-center gap-2"
                >
                  Order Now <ShoppingBag className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden flex-1 flex flex-col justify-center">
        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-semibold uppercase tracking-wider animate-pulse">
              <Flame className="w-3.5 h-3.5" /> Premium Hostel Delivery
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hostel Food Delivery <br />
              <span className="bg-gradient-to-r from-brand-orange via-amber-400 to-brand-red bg-clip-text text-transparent">
                Reimagined.
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl mx-auto md:mx-0">
              No more confusing phone calls. Fast, organized, and smart batch-delivered directly to designated Vidial Hostel gate counters.
              <span className="text-white font-medium block mt-1">Drop. Pick. Enjoy.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link
                href="/auth"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-brand-orange/25 transition-all text-center flex items-center justify-center gap-2 group"
              >
                Order Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => router.push("/auth")}
                className="w-full sm:w-auto glass-panel hover:bg-white/5 border-white/10 text-white font-semibold px-8 py-4 rounded-full transition-all text-center flex items-center justify-center gap-2"
              >
                Become a Hotel Partner
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-white/5 max-w-md mx-auto md:mx-0">
              <div>
                <span className="block text-2xl font-bold text-white">5</span>
                <span className="text-xs text-gray-500">Gate Counters</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">10 Min</span>
                <span className="text-xs text-gray-500">Batching Window</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">100%</span>
                <span className="text-xs text-gray-500">Hostel Friendly</span>
              </div>
            </div>
          </div>

          {/* Graphical Side - Smart Counter Visualizer */}
          <div className="md:col-span-5 relative flex justify-center">
            <div className="w-full max-w-[380px] glass-panel p-6 rounded-3xl relative overflow-hidden shadow-2xl border-white/10 animate-float-medium">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-3xl" />

              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-gray-400">Live Counters Monitor</span>
                </div>
                <span className="text-[10px] bg-brand-orange/20 text-brand-orange font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Vidial Campus
                </span>
              </div>

              {/* Graphical counters */}
              <div className="space-y-3 mt-4">
                {[1, 2, 3, 4, 5].map((num) => (
                  <div
                    key={num}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      num === 3
                        ? "bg-brand-orange/10 border-brand-orange/30 text-brand-orange"
                        : "bg-white/5 border-white/5 text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        num === 3 ? "bg-brand-orange text-white" : "bg-white/10 text-white"
                      }`}>
                        G{num}
                      </div>
                      <div>
                        <h4 className="font-semibold text-xs text-white">Counter {num}</h4>
                        <p className="text-[10px] text-gray-500">Hostel Entrance {num}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold">
                        {num === 3 ? "2 Orders Incoming" : "0 active"}
                      </span>
                      <span className={`w-1.5 h-1.5 rounded-full ${num === 3 ? "bg-brand-orange animate-pulse" : "bg-gray-600"}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-2.5 rounded-xl bg-white/5 border border-white/5 text-[10px] text-gray-400 flex gap-2">
                <Info className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Orders will only drop at these counters. Inside hostel delivery is strictly prohibited.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient floating elements */}
        <div className="absolute top-1/4 left-10 text-3xl opacity-10 animate-float-slow">🍕</div>
        <div className="absolute bottom-1/3 left-1/4 text-4xl opacity-10 animate-float-fast">🍔</div>
        <div className="absolute top-1/3 right-12 text-3xl opacity-10 animate-float-medium">🥭</div>
        <div className="absolute bottom-10 right-1/4 text-4xl opacity-10 animate-float-slow">🍦</div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-brand-dark/50 relative border-t border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange">Workflow</h2>
            <h3 className="text-3xl font-extrabold text-white">How Vidial Drop Operates</h3>
            <p className="text-gray-400 text-sm">
              We reimagined the typical delivery flow to fit the restrictions and rhythms of campus life.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Browse & Select Counter",
                text: "Open the platform, browse premium hotels, add foods to cart, and choose your pickup Gate Counter (1 to 5).",
                icon: MapPin
              },
              {
                step: "02",
                title: "Simulated UPI Payment",
                text: "We support quick, cardless payments via Razorpay mock gateway. Cash on Delivery is currently locked.",
                icon: Shield
              },
              {
                step: "03",
                title: "10-Minute Pool Batching",
                text: "Nearby orders pool together in a 10-minute window, assigned to one of our smart batch riders to save time.",
                icon: Clock
              },
              {
                step: "04",
                title: "Pickup at the Gate",
                text: "Track your rider on a live map. Once the delivery agent drops it off at your gate counter, grab your food and scan!",
                icon: QrCode
              }
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="glass-panel p-6 rounded-2xl border-white/5 relative group hover:border-brand-orange/20 transition-all">
                  <div className="absolute top-4 right-4 text-4xl font-black text-white/5 group-hover:text-brand-orange/5 transition-colors">
                    {s.step}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg text-white mb-2">{s.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Batching Explanation Section */}
      <section id="batching" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 relative order-last md:order-first">
            <div className="glass-panel p-6 rounded-3xl border-white/10 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-orange" /> Active Batch Dispatcher
                </span>
                <span className="text-xs bg-amber-500/20 text-amber-500 font-bold px-2 py-0.5 rounded-full">
                  10-Min Pool
                </span>
              </div>

              {/* Clock Timer */}
              <div className="text-center py-6 bg-brand-deep/50 rounded-2xl border border-white/5 mb-6">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider block mb-1">
                  Next Batch Dispatches In
                </span>
                <span className="text-4xl md:text-5xl font-mono font-bold text-white tracking-widest text-glow-orange">
                  {formatTime(batchTimer)}
                </span>
              </div>

              {/* Algorithm details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase">Algorithm Pooling Status</h4>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                  <span className="text-gray-300">Grouped Hostel Orders</span>
                  <span className="text-brand-orange font-bold">8 Orders</span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                  <span className="text-gray-300">Riders Utilized</span>
                  <span className="text-white font-bold">1 Rider</span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                  <span className="text-gray-300">Estimated Carbon Reduction</span>
                  <span className="text-emerald-500 font-bold">80% Less Trips</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-semibold uppercase tracking-wider">
              Smart Eco-Batching
            </div>

            <h3 className="text-3xl md:text-4xl font-extrabold text-white">
              The 10-Minute Batch <br />
              Delivery System
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              To drastically minimize the congestion of riders at the gates and keep delivery charges absolutely free for students, we built a smart grouping dispatcher.
            </p>

            <blockquote className="border-l-2 border-brand-orange pl-4 text-xs italic text-gray-400">
              “If 8 orders arrive within a 10-minute slot, our delivery partner carries all of them together in one clean, optimized trip to the designated counters.”
            </blockquote>

            <div className="grid grid-cols-2 gap-4 pt-4 text-xs">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-orange" />
                <span className="text-gray-300">2 Initial Active Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span className="text-gray-300">Optimized Counter Stop Routing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Foods */}
      <section id="popular" className="py-24 bg-brand-dark/30 border-t border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange">Trending Tonight</h2>
              <h3 className="text-3xl font-extrabold text-white">Student Favorites</h3>
            </div>
            <Link href="/auth" className="text-brand-orange text-sm font-semibold flex items-center gap-1 hover:underline">
              See Entire Menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {popularFoods.map((f, idx) => (
              <div key={idx} className="glass-card p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-xs text-brand-orange font-bold block mb-1">{f.hotel}</span>
                    <h4 className="font-bold text-base text-white line-clamp-1">{f.name}</h4>
                  </div>
                  <span className="text-3xl">{f.img}</span>
                </div>

                <div className="flex items-center justify-between mt-8 pt-4 border-t border-white/5">
                  <span className="font-extrabold text-lg text-white">{f.price}</span>
                  <div className="flex items-center gap-1.5 text-xs text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="font-bold text-white">{f.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section id="qr-section" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-4xl glass-panel p-8 md:p-12 rounded-3xl border-white/10 relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-orange/5 to-transparent pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs uppercase font-extrabold tracking-wider text-brand-orange">Scan To Go</span>
              <h3 className="text-3xl font-extrabold text-white">Scan to Order instantly</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Scan the QR code with your mobile camera to launch the Vidial Drop web platform immediately. No installations required. Simple, responsive, web-first.
              </p>

              <div className="p-4 bg-brand-deep/50 rounded-2xl border border-white/5 space-y-2 text-xs text-gray-400">
                <p className="font-bold text-white">How to test:</p>
                <p>1. Click the "Simulate Scan" button on the card.</p>
                <p>2. Witness the animated holographic scan trigger.</p>
                <p>3. Complete immediate redirect to signup/login portal!</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="p-6 bg-white rounded-3xl shadow-2xl relative group overflow-hidden">
                <QrCode className="w-48 h-48 text-black" />

                {/* Scanning Laser Simulator */}
                <AnimatePresence>
                  {scanning && (
                    <motion.div
                      initial={{ top: 0 }}
                      animate={{ top: "100%" }}
                      exit={{ top: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 bg-brand-orange shadow-lg shadow-brand-orange/50 pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                {qrScanned && (
                  <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                    <span className="text-4xl mb-2">🎉</span>
                    <h4 className="font-bold text-emerald-500 text-sm">QR Code Scanned!</h4>
                    <p className="text-[10px] text-gray-400 mt-1">Redirecting to Vidial Drop Portal...</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleStartScan}
                disabled={scanning || qrScanned}
                className="mt-6 bg-gradient-to-r from-brand-orange to-brand-red text-white text-xs font-bold px-6 py-3 rounded-full hover:shadow-lg hover:shadow-brand-orange/20 active:scale-95 transition-all disabled:opacity-50"
              >
                {scanning ? "Scanning Hologram..." : qrScanned ? "Scanned!" : "Simulate Scan"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-dark/50 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-wider text-brand-orange">Campus Feedback</h2>
            <h3 className="text-3xl font-extrabold text-white mt-2">Loved by Hostelites & Management</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col justify-between">
                <p className="text-gray-400 text-xs italic leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-white">{t.name}</h4>
                    <span className="text-[10px] text-gray-500 block">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download app CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-brand-deep to-black">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Ready to Drop in and Eat?
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Experience the future of campus delivery. Browse nearby hotel menus and place batches with zero coordination hassles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => router.push("/auth")}
              className="w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-brand-orange/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Order Now <ShoppingBag className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push("/auth")}
              className="w-full sm:w-auto glass-panel hover:bg-white/5 border-white/10 text-white font-semibold px-8 py-4 rounded-full active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Smartphone className="w-5 h-5" /> Get Web App Flyer
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/5 text-gray-500 text-xs">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold text-white">Vidial Drop</span>
            <span className="text-[10px]">“Drop. Pick. Enjoy.” — Streamlining hostel deliveries.</span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#how-it-works" className="hover:text-white transition-colors">How</a>
            <a href="#batching" className="hover:text-white transition-colors">Batching</a>
            <a href="#popular" className="hover:text-white transition-colors">Popular</a>
            <a href="#qr-section" className="hover:text-white transition-colors">Flyer</a>
          </div>

          <span>© 2026 Vidial Drop. Designed for Vidial Hostel. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
