/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import GsapScrollProvider from "@/components/GsapScrollProvider";

export const metadata: Metadata = {
  title: "Voomet Design | Turnkey Interior Design & Fenestration Studio · Bangalore",
  description:
    "Established in 2010, Voomet Design is a Bangalore-based turnkey interior design and fenestration studio delivering residential, hospitality, education, and commercial interiors with Aluminium & uPVC systems, façade glazing, and custom furniture.",
  authors: [
    {
      name: "Sahil Sheikh",
      url: "https://www.instagram.com/sahil_sheikh78",
    },
  ],
  creator: "Sahil Sheikh",
  publisher: "Voomet Design",
  icons: {
    icon: "/logo/logo-dark.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Pinyon+Script&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#1a1614] antialiased selection:bg-[#1a1614] selection:text-white">
        <GsapScrollProvider>
          <CustomCursor />
          {children}
        </GsapScrollProvider>
      </body>
    </html>
  );
}
