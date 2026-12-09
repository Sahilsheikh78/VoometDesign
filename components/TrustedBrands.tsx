/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React from "react";

interface BrandItem {
  name: string;
  src: string;
  sizeClass: string;
}

const TRUSTED_BRANDS: BrandItem[] = [
  { name: "IndiGo", src: "/images/brands/indigo.webp", sizeClass: "max-h-9 sm:max-h-11" },
  { name: "AirAsia", src: "/images/brands/airasia.webp", sizeClass: "max-h-9 sm:max-h-10" },
  { name: "Emirates SkyCargo", src: "/images/brands/emirates-skycargo.webp", sizeClass: "max-h-9 sm:max-h-11" },
  { name: "Physics Wallah", src: "/images/brands/physics-wallah.webp", sizeClass: "max-h-10 sm:max-h-12" },
  { name: "Edureka", src: "/images/brands/edureka.webp", sizeClass: "max-h-8 sm:max-h-9" },
  { name: "Scripbox", src: "/images/brands/scripbox.webp", sizeClass: "max-h-8 sm:max-h-9" },
  { name: "AppsForBharat", src: "/images/brands/appsforbharat.webp", sizeClass: "max-h-5 sm:max-h-6" },
  { name: "Gokaldas Exports", src: "/images/brands/gokaldas-exports.webp", sizeClass: "max-h-9 sm:max-h-11" },
  { name: "Zluri", src: "/images/brands/zluri.webp", sizeClass: "max-h-7 sm:max-h-9" },
  { name: "QpiAI", src: "/images/brands/qpiai.webp", sizeClass: "max-h-9 sm:max-h-11" },
  { name: "Intrihub", src: "/images/brands/intrihub.png", sizeClass: "max-h-8 sm:max-h-10" },
  { name: "Juego Studios", src: "/images/brands/juego-studios.webp", sizeClass: "max-h-9 sm:max-h-11" },
  { name: "Aufait", src: "/images/brands/aufait.webp", sizeClass: "max-h-8 sm:max-h-9" },
  { name: "Mantra Lounge", src: "/images/brands/mantra-lounge.webp", sizeClass: "max-h-8 sm:max-h-10" },
];

export default function TrustedBrands() {
  return (
    <section className="w-full bg-white py-14 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-12 border-b border-[#e8e2d8]">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 lg:mb-14 gap-4">
          <div>
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2 sm:mb-3">
              CLIENTS &amp; PARTNERS
            </span>
            <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-[2.8rem] xl:text-[3.2rem] tracking-tight leading-[1.08] text-[#1c1815] uppercase font-normal">
              TRUSTED BY{" "}
              <span className="inline-flex items-baseline">
                <span className="swash text-[1.12em] leading-none inline-block mr-1 sm:mr-1.5">
                  L
                </span>
                <span>EADING</span>
              </span>{" "}
              <br className="sm:hidden" />
              BRANDS
            </h2>
          </div>

          <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal max-w-xs md:text-right leading-relaxed">
            Workspaces, lounges, and commercial environments delivered for leading
            teams across India.
          </p>
        </div>

        {/* Hairline Architectural Brand Grid (2x7 mobile, 7x2 desktop — zero empty cells) */}
        <div className="grid grid-cols-2 md:grid-cols-7 gap-px bg-[#e8e2d8] border border-[#e8e2d8]">
          {TRUSTED_BRANDS.map((brand) => (
            <div
              key={brand.name}
              title={brand.name}
              className="bg-white hover:bg-[#faf8f5] transition-colors duration-300 h-24 sm:h-28 lg:h-32 px-4 sm:px-5 flex items-center justify-center group"
            >
              <img
                src={brand.src}
                alt={brand.name}
                loading="lazy"
                className={`${brand.sizeClass} w-auto max-w-[85%] object-contain opacity-85 grayscale-[20%] group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
