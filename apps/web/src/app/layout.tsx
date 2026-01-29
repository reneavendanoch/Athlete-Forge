import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { GlobalProvider } from "@/context/global-context";
import { AuthProvider } from "@/context/auth-context";
import { DevToolbar } from "@/components/dev-toolbar";
import { Toaster } from "@/components/ui/toaster";
import { RegionSwitcher } from "@/components/region-switcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AthleteForge",
  description: "The Professional Platform for Athletes",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "AthleteForge",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover", // Important for notched iphones
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <GlobalProvider>
          <AuthProvider>
            {children}
            <DevToolbar />
            <RegionSwitcher />
            <Toaster />
            <MobileBottomNav />
          </AuthProvider>
        </GlobalProvider>
      </body>
    </html>
  );
}
