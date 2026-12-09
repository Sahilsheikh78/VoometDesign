"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const getScrollTop = () =>
      Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );

    const handleScroll = () => {
      const currentScrollY = getScrollTop();
      setScrolled(currentScrollY > 40);

      // Keep navbar visible if mobile drawer is open
      if (isOpen) {
        setVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      // Always show at top of page (inside Hero)
      if (currentScrollY <= 50) {
        setVisible(true);
      } else if (currentScrollY > lastScrollYRef.current + 6) {
        // Scrolling down (page moving up) -> hide navbar cleanly
        setVisible(false);
      } else if (currentScrollY < lastScrollYRef.current - 6) {
        // Scrolling up -> reveal navbar with solid dark backdrop
        setVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.body.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setVisible(true);
    setScrolled(false);
    lastScrollYRef.current = 0;
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        } ${
          scrolled
            ? "bg-[#14110f]/95 backdrop-blur-md shadow-md"
            : "bg-transparent"
        }`}
      >
        {/* Slender, crisp luxury navbar */}
        <div className="w-full flex items-stretch h-[54px] md:h-[58px] border-b border-white/15">
          {/* Left: VOOMET Design Logo (vertical divider only on desktop) */}
          <div className="flex items-center px-5 sm:px-10 md:border-r md:border-white/15">
            <Link href="/" className="relative block w-36 sm:w-40 md:w-44 h-8 md:h-9 flex-shrink-0">
              <Image
                src="/logo/logo-white.png"
                alt="VOOMET Design"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>
          </div>

          {/* Center-Right: Desktop Nav Links */}
          <nav className="hidden md:flex flex-1 items-center justify-end space-x-8 lg:space-x-12 pr-8 lg:pr-12 text-[10px] lg:text-[11px] tracking-[0.22em] uppercase font-medium text-[#f5efe6]">
            <Link
              href="/about"
              className={`hover:text-white transition-colors pb-0.5 ${
                pathname === "/about" ? "text-white font-semibold border-b border-white" : "text-[#ded7ce]"
              }`}
            >
              ABOUT US
            </Link>
            <Link
              href="/portfolio"
              className={`hover:text-white transition-colors pb-0.5 ${
                pathname === "/portfolio" ? "text-white font-semibold border-b border-white" : "text-[#ded7ce]"
              }`}
            >
              PORTFOLIO
            </Link>
            <Link
              href="/services"
              className={`hover:text-white transition-colors pb-0.5 ${
                pathname === "/services" ? "text-white font-semibold border-b border-white" : "text-[#ded7ce]"
              }`}
            >
              SERVICES
            </Link>
            <Link
              href="/journal"
              className={`hover:text-white transition-colors pb-0.5 ${
                pathname === "/journal" ? "text-white font-semibold border-b border-white" : "text-[#ded7ce]"
              }`}
            >
              JOURNAL
            </Link>
          </nav>

          {/* Right: Contact button with left vertical divider */}
          <div className="hidden md:flex items-center px-6 sm:px-8 border-l border-white/15">
            <Link
              href="/contact"
              className={`text-[10px] lg:text-[11px] tracking-[0.22em] uppercase font-medium text-[#f5efe6] hover:text-white transition-colors pb-0.5 ${
                pathname === "/contact" ? "text-white font-semibold border-b border-white" : "text-[#ded7ce]"
              }`}
            >
              CONTACT
            </Link>
          </div>

          {/* Mobile 2-Line Minimalist Hamburger Button (Matches reference) */}
          <div className="flex md:hidden flex-1 justify-end items-center pr-5">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              <div className="w-5 h-2 flex flex-col justify-between items-end">
                <span className="w-5 h-px bg-white" />
                <span className="w-5 h-px bg-white" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu (Exact match to reference mockup) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#17120e] text-[#f5f2eb] flex flex-col justify-between px-6 pt-4 pb-8 overflow-y-auto md:hidden"
          >
            {/* Top Bar with Logo & Thin Geometric Close Button */}
            <div className="flex items-center justify-between pb-4 border-b border-[#2d231c]">
              <div className="relative w-40 sm:w-44 h-10">
                <Image
                  src="/logo/logo-white.png"
                  alt="VOOMET Design"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-[#ded7ce] p-1.5 transition-colors focus:outline-none"
                aria-label="Close Menu"
              >
                <svg
                  className="w-6 h-6 stroke-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="1.2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Menu Items with Large Bodoni Serif & Dividers */}
            <div className="py-2">
              <div className="pt-4 pb-3 border-b border-[#2d231c]">
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#8c8277] font-medium block">
                  MENU
                </span>
              </div>

              <div className="flex flex-col divide-y divide-[#2d231c]">
                {[
                  { num: "01", label: "ABOUT US", href: "/about" },
                  { num: "02", label: "PORTFOLIO", href: "/portfolio" },
                  { num: "03", label: "SERVICES", href: "/services" },
                  { num: "04", label: "JOURNAL", href: "/journal" },
                  { num: "05", label: "CONTACT", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.num}
                    href={item.href}
                    className="py-4 sm:py-5 flex items-baseline space-x-6 group"
                  >
                    <span className="text-xs text-[#8c8277] font-mono shrink-0 w-6">
                      {item.num}
                    </span>
                    <span className="font-bodoni font-normal text-3xl sm:text-4xl uppercase tracking-wider text-white group-hover:text-[#ded7ce] transition-colors">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Actions with GET IN TOUCH & Social Links */}
            <div className="pt-6 space-y-5">
              <Link
                href="/contact"
                className="w-full pb-2.5 border-b border-white/60 flex items-center justify-between text-white text-xs tracking-[0.22em] uppercase font-medium hover:text-[#ded7ce] transition-colors"
              >
                <span>GET IN TOUCH</span>
                <span className="text-base">&rarr;</span>
              </Link>

              <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#ded7ce]">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  INSTAGRAM
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  PINTEREST
                </a>
                <a href="https://behance.net" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  BEHANCE
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  LINKEDIN
                </a>
              </div>

              <div className="text-[11px] text-[#8c8277] font-normal tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href="mailto:business@voometdesign.com" className="hover:text-white transition-colors">
                  business@voometdesign.com
                </a>
                <span>&middot;</span>
                <a
                  href="https://wa.me/919845014279"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +91 98450 14279
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
