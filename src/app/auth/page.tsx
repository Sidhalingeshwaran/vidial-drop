"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppStateContext";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Phone, User, Home, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

type AuthTab = "EMAIL" | "OTP" | "GOOGLE";

export default function AuthPage() {
  const router = useRouter();
  const { updateUser, setActiveRole } = useAppState();

  const [isLogin, setIsLogin] = useState(true);
  const [activeTab, setActiveTab] = useState<AuthTab>("EMAIL");

  // Signup fields state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [room, setRoom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // OTP Simulation
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpCountdown, setOtpCountdown] = useState(30);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (otpSent && otpCountdown > 0) {
      timer = setTimeout(() => setOtpCountdown(otpCountdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [otpSent, otpCountdown]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setOtpSent(true);
    setOtpCountdown(30);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Bootstrap user details
    const userName = name || "Priya Sharma";
    const userRoom = room || "302-A";
    const userPhone = phone || "+91 98765 43210";
    const userEmail = email || "priya.sharma@hostel.com";

    // Update global app context user profile
    updateUser(userName, userRoom, userPhone, userEmail);
    setActiveRole("CUSTOMER"); // Logged in as customer by default

    // Route to Customer Dashboard
    router.push("/dashboard/customer");
  };

  const handleGoogleLogin = () => {
    updateUser("Priya Sharma (Google)", "210-B", "+91 95432 10987", "priya.google@hostel.com");
    setActiveRole("CUSTOMER");
    router.push("/dashboard/customer");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-3 sm:p-4 overflow-hidden bg-brand-deep">
      {/* Floating Holographic Food Illustrations in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[10%] left-[15%] text-4xl sm:text-6xl opacity-20 animate-float-slow">🍕</div>
        <div className="absolute top-[45%] left-[5%] text-3xl sm:text-5xl opacity-15 animate-float-medium">🥤</div>
        <div className="absolute bottom-[10%] left-[20%] text-4xl sm:text-6xl opacity-20 animate-float-fast">🍦</div>
        <div className="absolute top-[20%] right-[10%] text-4xl sm:text-6xl opacity-15 animate-float-fast">🍔</div>
        <div className="absolute bottom-[20%] right-[15%] text-4xl sm:text-6xl opacity-20 animate-float-medium">🥭</div>
        <div className="absolute top-[50%] right-[5%] text-3xl sm:text-5xl opacity-10 animate-float-slow">🍟</div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo Header */}
        <div className="text-center mb-6 sm:mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-brand-orange to-brand-red bg-clip-text text-transparent">
              Vidial Drop
            </h1>
          </Link>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest font-bold">
            Drop. Pick. Enjoy.
          </p>
        </div>

        {/* Glassmorphic Container */}
        <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-white/10 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-full blur-2xl pointer-events-none" />

          {/* Toggle Tabs (Login vs Register) */}
          <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/5 rounded-full mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all ${
                isLogin
                  ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-full transition-all ${
                !isLogin
                  ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          {/* Mode Tabs (Email vs OTP vs Google) - Only shown in Sign In */}
          {isLogin && (
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { type: "EMAIL", label: "Email" },
                { type: "OTP", label: "Mobile" },
                { type: "GOOGLE", label: "Google" }
              ].map((t) => (
                <button
                  key={t.type}
                  onClick={() => setActiveTab(t.type as AuthTab)}
                  className={`py-1.5 px-1 rounded-xl text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold border text-center transition-all ${
                    activeTab === t.type
                      ? "bg-white/10 border-brand-orange text-brand-orange"
                      : "bg-transparent border-white/5 text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {/* Forms */}
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === "EMAIL" && (
                  <form onSubmit={handleAuthSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Hostel Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@hostel.com"
                          className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/5 border border-white/5 rounded-xl text-xs sm:text-sm text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/5 border border-white/5 rounded-xl text-xs sm:text-sm text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold text-xs sm:text-sm rounded-xl hover:shadow-lg hover:shadow-brand-orange/20 active:scale-98 transition-all flex items-center justify-center gap-2"
                    >
                      Authenticate <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {activeTab === "OTP" && (
                  <div className="space-y-4">
                    {!otpSent ? (
                      <form onSubmit={handleSendOtp} className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400">Phone Number</label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 XXXXX XXXXX"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white/5 border border-white/5 rounded-xl text-xs sm:text-sm text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold text-xs sm:text-sm rounded-xl hover:shadow-lg hover:shadow-brand-orange/20 active:scale-98 transition-all flex items-center justify-center gap-2"
                        >
                          Send OTP Code <Sparkles className="w-4 h-4" />
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleAuthSubmit} className="space-y-4">
                        <div className="text-center p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-[10px] sm:text-xs flex gap-2 items-center justify-center">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>Simulated OTP sent to {phone}! Code is: 4892</span>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400">Verification Code</label>
                          <input
                            type="text"
                            required
                            maxLength={4}
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            placeholder="Enter 4-digit OTP"
                            className="w-full px-4 py-2.5 sm:py-3 bg-white/5 border border-white/5 rounded-xl text-center font-mono text-base sm:text-lg tracking-widest text-white focus:border-brand-orange focus:outline-none transition-all"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold text-xs sm:text-sm rounded-xl hover:shadow-lg hover:shadow-brand-orange/20 active:scale-98 transition-all flex items-center justify-center gap-2"
                        >
                          Verify & Login <ArrowRight className="w-4 h-4" />
                        </button>

                        <div className="text-center">
                          {otpCountdown > 0 ? (
                            <span className="text-[10px] text-gray-500">Resend OTP in {otpCountdown}s</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setOtpCountdown(30);
                              }}
                              className="text-[10px] text-brand-orange hover:underline font-semibold"
                            >
                              Resend OTP Code
                            </button>
                          )}
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {activeTab === "GOOGLE" && (
                  <div className="py-4 sm:py-6 text-center space-y-4">
                    <p className="text-xs text-gray-400">
                      Login instantly using your pre-authorized student Google account.
                    </p>
                    <button
                      onClick={handleGoogleLogin}
                      className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-gray-100 text-black font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-lg active:scale-98"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.93h6.58c-.28 1.45-1.11 2.68-2.35 3.51v2.91h3.79c2.22-2.05 3.5-5.07 3.5-8.28z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.79-2.91c-1.05.7-2.4 1.12-4.14 1.12-3.18 0-5.88-2.15-6.84-5.04H1.28v3h4.64C7.88 21.41 12 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.16 14.26a7.2 7.2 0 0 1 0-4.52v-3H1.28a11.96 11.96 0 0 0 0 10.52l3.88-3z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.88 0 3.76 2.59 1.8 6.48l3.88 3c.96-2.89 3.66-5.04 6.84-5.04z"
                        />
                      </svg>
                      Continue with Google
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <form onSubmit={handleAuthSubmit} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Sharma"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Hostel Room Number</label>
                    <div className="relative">
                      <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="text"
                        required
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                        placeholder="e.g. 302-A, 104-Block C"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="priya.sharma@hostel.com"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white placeholder-gray-500 focus:border-brand-orange focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold text-xs rounded-xl hover:shadow-lg hover:shadow-brand-orange/20 active:scale-98 transition-all flex items-center justify-center gap-2"
                  >
                    Register Account <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link href="/" className="text-xs text-gray-500 hover:text-white transition-colors">
            ← Back to Vidial Drop Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
