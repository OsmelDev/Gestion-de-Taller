import type React from "react";
import type { Metadata } from "next";
// import { Geist } from "next/font/google";
// import { Geist_Mono } from "next/font/google";

import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Gestión Taller Electrónica",
  description: "Sistema de gestión para taller de electrónica",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" >
      <body className="font-sans antialiased">
        <Toaster />
        {children}</body>
    </html>
  );
}
