"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppStateContext";

export default function DashboardRoot() {
  const { activeRole } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (activeRole === "CUSTOMER") {
      router.replace("/dashboard/customer");
    } else if (activeRole === "HOTEL") {
      router.replace("/dashboard/hotel");
    } else if (activeRole === "DELIVERY") {
      router.replace("/dashboard/delivery");
    } else if (activeRole === "ADMIN") {
      router.replace("/dashboard/admin");
    }
  }, [activeRole, router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-xs text-gray-500 bg-brand-deep">
      <div className="text-center space-y-2">
        <span className="w-6 h-6 rounded-full border-t-2 border-brand-orange animate-spin block mx-auto" />
        <span>Authorizing Dashboard Session...</span>
      </div>
    </div>
  );
}
