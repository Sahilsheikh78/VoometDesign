"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-hidden selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen h-[100dvh] min-h-[580px] max-h-[960px] bg-[#1a1410] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 lg:justify-end lg:pt-0 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-clean.jpg"
            alt="Services at Voomet Design"
            fill
            priority
            className="object-cover object-center brightness-[0.70] contrast-[1.02]"
          />
          <div className="absolute inset-0 bg-[#140f0c]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140f0c]/80 via-transparent to-[#140f0c]/40" />
        </div>

        <div className="relative z-10 w-full max-w-[1720px] mx-auto flex-1 flex flex-col justify-between lg:justify-end">
          {/* Middle: Heading vertically centered on mobile matching reference */}
          <div className="my-auto lg:my-0 lg:mb-8">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-4 sm:mb-6 drop-shadow-sm">
              SERVICES
            </span>
            <h1 className="font-bodoni font-normal text-[2.85rem] xs:text-[3.2rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.4rem] tracking-tight leading-[0.95] text-white uppercase drop-shadow-sm">
              <span className="block sm:inline">
                <span className="swash text-[3.6rem] xs:text-[4rem] sm:text-7xl md:text-8xl lg:text-[5.5rem] xl:text-[6.4rem] leading-none inline-block mr-1 sm:mr-2">
                  F
                </span>
                <span>ROM</span>{" "}
              </span>
              <span className="block pl-9 sm:pl-0 sm:inline mt-1 sm:mt-0">
                SKETCH
              </span>
              <br className="hidden sm:inline" />
              <span className="block sm:inline mt-1.5 sm:mt-3">
                TO SITE.
              </span>
            </h1>
          </div>

          {/* Body Paragraph on Bottom matching reference */}
          <div className="shrink-0">
            <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[360px] font-normal leading-relaxed drop-shadow-sm">
              From the first sketch to the final handover, our team designs,
              sources, styles and supervises every detail so the space you
              approved is the one you walk into.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="w-full bg-white py-28 md:py-36 px-6 md:px-16 border-b border-[#e8e2d8] space-y-32 max-w-[1400px] mx-auto">
        <div className="border-b border-[#e8e2d8] pb-8">
          <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] font-semibold block">
            WHAT WE OFFER
          </span>
        </div>

        {/* 01 DESIGN PROJECT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-semibold text-[#38302a] block mb-4">
              01
            </span>
            <h2 className="font-bodoni font-semibold text-3xl sm:text-4xl uppercase tracking-wider mb-4">
              DESIGN PROJECT
            </h2>
            <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal leading-relaxed mb-8">
              Full design package with plans, moodboards and drawings, crafted
              for your lifestyle and the way you use the space.
            </p>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e8e2d8] lg:pl-12 space-y-4">
            {[
              "Space planning & layouts",
              "Moodboards & material palettes",
              "3D visuals",
              "Working drawings",
            ].map((item, i) => (
              <div
                key={i}
                className="editorial-link font-medium text-xs text-[#1a1614] w-full py-2 border-b border-[#ece6dc] cursor-pointer"
              >
                <span>{item}</span>
                <span>&rarr;</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden group">
            <Image
              src="/images/service-detail-1.jpg"
              alt="Design Project"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* 02 SOURCING */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden group order-3 lg:order-1">
            <Image
              src="/images/service-detail-2.jpg"
              alt="Sourcing"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="lg:col-span-4 order-1 lg:order-2">
            <span className="text-xs font-mono font-semibold text-[#38302a] block mb-4">
              02
            </span>
            <h2 className="font-bodoni font-semibold text-3xl sm:text-4xl uppercase tracking-wider mb-4">
              SOURCING
            </h2>
            <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal leading-relaxed mb-8">
              Furniture, lighting, fabrics and finishes sourced from trusted
              makers and vendors, matched to your budget.
            </p>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e8e2d8] lg:pl-12 space-y-4 order-2 lg:order-3">
            {[
              "Furniture & fixtures",
              "Lighting & décor",
              "Materials & finishes",
              "Vendor coordination",
            ].map((item, i) => (
              <div
                key={i}
                className="editorial-link font-medium text-xs text-[#1a1614] w-full py-2 border-b border-[#ece6dc] cursor-pointer"
              >
                <span>{item}</span>
                <span>&rarr;</span>
              </div>
            ))}
          </div>
        </div>

        {/* 03 STYLING */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-semibold text-[#38302a] block mb-4">
              03
            </span>
            <h2 className="font-bodoni font-semibold text-3xl sm:text-4xl uppercase tracking-wider mb-4">
              STYLING
            </h2>
            <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal leading-relaxed mb-8">
              The final layer: art, textiles and objects arranged to give each
              room warmth and a point of view.
            </p>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e8e2d8] lg:pl-12 space-y-4">
            {[
              "Soft furnishings",
              "Art & accessories",
              "Room-by-room styling",
              "Handover styling day",
            ].map((item, i) => (
              <div
                key={i}
                className="editorial-link font-medium text-xs text-[#1a1614] w-full py-2 border-b border-[#ece6dc] cursor-pointer"
              >
                <span>{item}</span>
                <span>&rarr;</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden group">
            <Image
              src="/images/service-detail-3.jpg"
              alt="Styling"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* 04 SUPERVISION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden group order-3 lg:order-1">
            <Image
              src="/images/service-detail-4.jpg"
              alt="Supervision"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="lg:col-span-4 order-1 lg:order-2">
            <span className="text-xs font-mono font-semibold text-[#38302a] block mb-4">
              04
            </span>
            <h2 className="font-bodoni font-semibold text-3xl sm:text-4xl uppercase tracking-wider mb-4">
              SUPERVISION
            </h2>
            <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal leading-relaxed mb-8">
              Our team on site, keeping quality, timelines and details on track
              from first cut to final handover.
            </p>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e8e2d8] lg:pl-12 space-y-4 order-2 lg:order-3">
            {[
              "Site coordination",
              "Quality checks",
              "Timeline tracking",
              "Snag-free handover",
            ].map((item, i) => (
              <div
                key={i}
                className="editorial-link font-medium text-xs text-[#1a1614] w-full py-2 border-b border-[#ece6dc] cursor-pointer"
              >
                <span>{item}</span>
                <span>&rarr;</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FENESTRATION */}
      <section className="relative w-full min-h-screen lg:h-screen lg:max-h-[960px] flex items-center overflow-hidden border-b border-[#e8e2d8]">
        {/* Background Image with warm architectural espresso overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services-new-bg.jpg"
            alt="Fenestration Architectural Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[#14100e]/80 backdrop-brightness-90" />
        </div>

        <div className="relative z-10 w-full max-w-[1720px] mx-auto py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7">
              <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded5cb] font-semibold block mb-4">
                FENESTRATION
              </span>
              <h2 className="font-bodoni font-normal text-4xl sm:text-6xl lg:text-[4.2rem] xl:text-[5rem] tracking-tight leading-[1.28] uppercase text-white mb-6">
                <span className="inline-flex items-baseline">
                  <span className="swash text-[1.12em] leading-none inline-block mr-2 sm:mr-3">
                    F
                  </span>
                  <span>ENESTRATION</span>
                </span>
                <br />
                <span className="block mt-2.5 sm:mt-3.5">DONE WITH PRECISION</span>
              </h2>
              <p className="text-xs sm:text-[13px] text-[#ded7ce] font-normal leading-relaxed mb-8 max-w-lg">
                Windows, doors and façades shape how a space feels. Working with associate
                company Altech Enterprises, we plan fenestration alongside the
                interiors, so light, ventilation and finish are resolved together.
              </p>
              <div>
                <Link
                  href="/contact"
                  className="editorial-link font-semibold text-white pb-1.5 border-b border-white hover:text-amber-100"
                >
                  <span>GET IN TOUCH</span>
                  <span className="ml-8">&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Clean Associate Partner Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="bg-white text-[#1a1614] p-8 sm:p-10 shadow-xl max-w-md w-full">
                <span className="text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#61574d] font-semibold block mb-6">
                  ASSOCIATE PARTNER
                </span>
                <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-[#f5f2eb]">
                  <Image
                    src="/images/service-2-clean.jpg"
                    alt="Altech Enterprises Curved Corridor"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal mb-6 leading-relaxed">
                  Windows and façade systems, planned with our interiors team.
                </p>
                <h4 className="font-bodoni text-lg sm:text-xl tracking-wider uppercase font-semibold text-[#1a1614]">
                  ALTECH ENTERPRISES
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* START A PROJECT CTA */}
      <section className="relative w-full min-h-[600px] lg:h-screen lg:max-h-[900px] bg-white flex flex-col justify-center items-center py-24 sm:py-32 px-6 sm:px-10 lg:px-12 text-center border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto flex flex-col items-center">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-4 sm:mb-6">
            CONTACT US
          </span>

          <h2 className="font-bodoni font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] tracking-tight leading-[1.28] uppercase text-[#1c1815] mb-6 sm:mb-8 max-w-[90vw]">
            <span className="block">LET'S BEGIN A</span>
            <span className="inline-flex items-baseline mt-2.5 sm:mt-3.5">
              <span className="swash text-[1.12em] leading-none inline-block mr-2 sm:mr-3">
                C
              </span>
              <span>ONVERSATION</span>
            </span>
          </h2>

          <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal max-w-md mx-auto mb-10 leading-relaxed">
            Tell us about your space and your plans. We'll guide you through the
            next steps with care and intention.
          </p>

          <Link
            href="/contact"
            className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] pb-2 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
          >
            <span>GET IN TOUCH</span>
            <span className="ml-8">&rarr;</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
