"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#eae5dc] text-[#1c1714] border-t border-[#d8d0c3] overflow-hidden">
      {/* 4 Columns Top Footer (Mobile 2-column + Desktop 4-column) */}
      <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 sm:pt-20 pb-12 sm:pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Col 1: Logo */}
          <div className="col-span-2 md:col-span-1 mb-2 md:mb-0">
            <Link href="/" className="inline-block relative w-40 md:w-52 h-14 md:h-16 group">
              <Image
                src="/logo/logo-dark.png"
                alt="VOOMET Design"
                fill
                className="object-contain object-left transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Col 2: Menu */}
          <div>
            <h4 className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] mb-4 sm:mb-6 font-semibold">
              MENU
            </h4>
            <ul className="space-y-3 sm:space-y-3.5 text-xs tracking-wider uppercase font-medium">
              <li>
                <Link href="/about" className="text-[#2d2621] hover:text-black transition-colors">
                  ABOUT US
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#2d2621] hover:text-black transition-colors">
                  PORTFOLIO
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#2d2621] hover:text-black transition-colors">
                  SERVICES
                </Link>
              </li>
              <li>
                <Link href="/journal" className="text-[#2d2621] hover:text-black transition-colors">
                  JOURNAL
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#2d2621] hover:text-black transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Follow Us */}
          <div>
            <h4 className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] mb-4 sm:mb-6 font-semibold">
              FOLLOW US
            </h4>
            <ul className="space-y-3 sm:space-y-3.5 text-xs tracking-wider uppercase font-medium">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#2d2621] hover:text-black transition-colors">
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="text-[#2d2621] hover:text-black transition-colors">
                  PINTEREST
                </a>
              </li>
              <li>
                <a href="https://behance.net" target="_blank" rel="noreferrer" className="text-[#2d2621] hover:text-black transition-colors">
                  BEHANCE
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#2d2621] hover:text-black transition-colors">
                  LINKEDIN
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="col-span-2 md:col-span-1 pt-3 md:pt-0">
            <h4 className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] mb-4 sm:mb-6 font-semibold">
              CONTACT
            </h4>
            <div className="space-y-2.5 sm:space-y-3 text-xs tracking-wider uppercase font-medium text-[#2d2621]">
              <p className="leading-relaxed">
                5TH FLOOR, AFFINITY AKASH,
                <br />
                AVALAHALLI VILLAGE, YELAHANKA HOBLI,
                <br />
                BANGALORE - 560064.
              </p>
              <p>
                <a href="mailto:business@voometdesign.com" className="hover:text-black transition-colors">
                  BUSINESS@VOOMETDESIGN.COM
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/919845014279"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-black transition-colors"
                >
                  +91 98450 14279
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ribbon */}
      <Link
        href="/contact"
        className="block relative w-full border-t border-[#d8d0c3] py-5 md:py-8 bg-[#eae5dc] hover:bg-[#e3dcd1] transition-colors overflow-hidden group cursor-pointer"
      >
        <div className="flex animate-marquee whitespace-nowrap items-center text-[#c2b7a7] group-hover:text-[#8e8170] transition-colors select-none">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center space-x-12 px-6">
              <span className="font-bodoni text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-widest uppercase flex items-baseline">
                <span className="swash text-5xl sm:text-7xl md:text-8xl lg:text-9xl mr-1">G</span>ET IN TOUCH
              </span>
              <span className="text-xl sm:text-2xl opacity-60">✦</span>
            </div>
          ))}
        </div>
      </Link>

      {/* Bottom Legal & Credit Bar */}
      <div className="w-full border-t border-[#d8d0c3] bg-[#eae5dc]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-[#4a423b] tracking-wide">
          <p>&copy; 2026 VoometDesign. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <Link
              href="/privacy"
              className="hover:text-[#1c1714] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-[#8e8170]">&bull;</span>
            <Link
              href="/terms"
              className="hover:text-[#1c1714] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-[#8e8170]">&bull;</span>
            <Link
              href="/faq"
              className="hover:text-[#1c1714] transition-colors"
            >
              FAQ
            </Link>
            <span className="text-[#8e8170]">&bull;</span>
            <a
              href="https://www.instagram.com/sahil_sheikh78"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1c1714] transition-colors font-medium text-[#2d2621]"
            >
              By Sahil Sheikh
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
