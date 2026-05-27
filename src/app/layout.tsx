import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { AppStateProvider } from "@/context/AppStateContext";
import DevRoleSwitcher from "@/components/DevRoleSwitcher";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Vidial Drop - Premium Hostel Food Delivery Reimagined",
  description: "Get food from your favorite local hotels batch-delivered directly to numbered hostel gate counters. Fast. Organized. Batch Delivered. Drop. Pick. Enjoy.",
  keywords: "Vidial Hostel, food delivery, hostel gate counter, batch delivery, hotel partner, delivery partner, dark orange food theme, Vidial Drop",
  authors: [{ name: "Vidial Drop team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-brand-deep text-brand-light font-sans selection:bg-brand-orange selection:text-white overflow-x-hidden">
        <AppStateProvider>
          <div className="mesh-bg" />
          <div className="flex-1 flex flex-col relative z-10">
            {children}
          </div>
          {/* Global Dev Overlay so users can easily toggle roles during test */}
          <DevRoleSwitcher />
        </AppStateProvider>
      </body>
    </html>
  );
}
