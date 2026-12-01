import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import GsapScrollProvider from "@/components/GsapScrollProvider";

export const metadata: Metadata = {
  title: "VOOMET Design | Boutique Interior & Fenestration Studio",
  description:
    "Voomet Design is a boutique interior design studio creating light-filled, emotionally resonant spaces with purpose and depth.",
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
