"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-hidden selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION (Fits completely in a single 100vh viewport matching target reference) */}
      <section className="relative w-full h-screen h-[100dvh] min-h-[580px] max-h-[960px] bg-[#1c1714] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 lg:justify-end lg:pt-0 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden">
        {/* Clean background image without ghost text or baked-in navbar */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-clean.jpg"
            alt="About Voomet Design"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col justify-between lg:justify-end">
          {/* Middle: Heading vertically centered on mobile matching reference */}
          <div className="my-auto lg:my-0 lg:mb-8">
            {/* Top Tag: ABOUT US */}
            <div className="mb-4 sm:mb-6">
              <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-white/90 font-semibold block">
                ABOUT US
              </span>
            </div>

            {/* Heading: SPACES / SHAPED (indented) / BY INTENTION. (Exact Figma mobile alignment) */}
            <div>
              <h1 className="font-bodoni font-medium text-[2.75rem] xs:text-[3rem] sm:text-6xl md:text-7xl lg:text-[4.6rem] xl:text-[5.4rem] tracking-tight leading-[0.92] text-white uppercase drop-shadow-sm">
                <span className="block sm:inline">
                  <span className="swash text-[3.5rem] xs:text-[3.8rem] sm:text-7xl md:text-8xl lg:text-[5.6rem] xl:text-[6.5rem] leading-none mr-1.5 sm:mr-3.5">
                    S
                  </span>
                  PACES{" "}
                </span>
                <span className="block pl-9 sm:pl-0 sm:inline mt-1 sm:mt-0">
                  SHAPED
                </span>
                <br className="hidden sm:inline" />
                <span className="block sm:inline mt-1 sm:mt-0">
                  BY INTENTION.
                </span>
              </h1>
            </div>
          </div>

          {/* Body Paragraph pinned to bottom */}
          <div className="shrink-0">
            <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[310px] sm:max-w-[340px] font-normal leading-relaxed drop-shadow-sm">
              Voomet Design is a Bengaluru-based interior design and fenestration
              studio. We take every project from first sketch to final handover.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE (Full screen single viewport matching exact reference UI) */}
      <section className="w-full bg-white border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto min-h-screen lg:h-screen lg:max-h-[960px] flex flex-col justify-between pt-14 sm:pt-20 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 px-6 sm:px-10 lg:px-12 xl:px-16">
          {/* Top: Tag & Title */}
          <div className="shrink-0 mb-6 lg:mb-8">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-3 sm:mb-4">
              WHO WE ARE
            </span>
            <h2 className="font-bodoni font-normal text-xl sm:text-2xl lg:text-[2.1rem] xl:text-[2.4rem] tracking-tight leading-[1.28] text-[#1c1815] uppercase max-w-6xl">
              <span className="block">A BENGALURU STUDIO FOR INTERIORS AND FENESTRATION,</span>
              <span className="block mt-1.5 sm:mt-2.5">GUIDING EVERY PROJECT FROM SKETCH TO HANDOVER.</span>
            </h2>
          </div>

          {/* Content: Left Slender Photo (~28% width) & Right Spacious Narrative + Metrics */}
          <div className="flex-1 flex flex-col lg:flex-row items-stretch justify-between min-h-0 gap-6 sm:gap-8 lg:gap-0 pb-2">
            {/* Left Column: Slender Bedroom Photo */}
            <div className="w-full lg:w-[27.5%] shrink-0 relative h-[260px] sm:h-[340px] lg:h-auto min-h-0 overflow-hidden group shadow-sm bg-[#f5f2eb]">
              <Image
                src="/images/about-bedroom-clean.jpg"
                alt="Sculpted Bedroom Window"
                fill
                className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 28vw"
                priority
              />
            </div>

            {/* Right Column: Paragraphs + Divider + Metrics */}
            <div className="w-full lg:w-[53%] xl:w-[52%] flex flex-col justify-between py-0.5 min-h-0">
              {/* Top 2 Columns of Narrative */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 text-xs sm:text-[13px] text-[#2a2521] font-normal leading-relaxed pt-1">
                <p>
                  Voomet Design brings interior design and execution under one
                  roof. From hotels and homes to offices and schools, we design
                  spaces that work hard and feel effortless.
                </p>
                <p>
                  Alongside interiors, our fenestration work, done with
                  associate partner Altech Enterprises, means windows, façades
                  and light are planned from day one, not added at the end.
                </p>
              </div>

              {/* Divider Line */}
              <div className="border-t border-[#e2dcd4] my-6 lg:my-8" />

              {/* 3 Metrics: 04, 01, BLR */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 pb-1">
                <div>
                  <span className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[3.2rem] text-[#1c1815] block mb-1.5 leading-none">
                    04
                  </span>
                  <p className="text-[10px] sm:text-xs font-normal text-[#4a423b] leading-tight sm:leading-snug">
                    Sectors: hotel, residential,
                    <br />
                    commercial & education
                  </p>
                </div>
                <div>
                  <span className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[3.2rem] text-[#1c1815] block mb-1.5 leading-none">
                    01
                  </span>
                  <p className="text-[10px] sm:text-xs font-normal text-[#4a423b] leading-tight sm:leading-snug">
                    Team, from first concept
                    <br />
                    to final handover
                  </p>
                </div>
                <div>
                  <span className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[3.2rem] text-[#1c1815] block mb-1.5 leading-none">
                    BLR
                  </span>
                  <p className="text-[10px] sm:text-xs font-normal text-[#4a423b] leading-tight sm:leading-snug">
                    Studio based in Bengaluru
                    <br />
                    working across city
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="w-full bg-white border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto min-h-screen lg:h-screen lg:max-h-[960px] flex flex-col justify-center py-14 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-3 sm:mb-5">
              OUR APPROACH
            </span>
            <h2 className="font-bodoni font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] xl:text-[3.8rem] tracking-tight leading-none text-[#1c1815] uppercase whitespace-normal lg:whitespace-nowrap">
              FROM CONCEPT TO{" "}
              <span className="inline-flex items-baseline">
                <span className="swash text-[1.15em] leading-none inline-block -mr-1">
                  C
                </span>
                <span>OMPLETION</span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                num: "01",
                title: "LISTEN & BRIEF",
                desc: "We start with your space, your goals and your budget, mapping needs before any drawing begins.",
              },
              {
                num: "02",
                title: "DESIGN & DETAIL",
                desc: "Layouts, materials and lighting are developed together, with clear drawings and 3D visuals.",
              },
              {
                num: "03",
                title: "BUILD & EXECUTE",
                desc: "Our team manages vendors, timelines and quality on site, so the design you approved is the one built.",
              },
              {
                num: "04",
                title: "HANDOVER & CARE",
                desc: "A snag-free handover, followed by support long after the last piece of furniture arrives.",
              },
            ].map((step) => (
              <div key={step.num} className="border-t border-[#e2dcd4] pt-4 sm:pt-5 lg:pt-6">
                <span className="text-xs font-mono font-medium text-[#786f66] block mb-2 sm:mb-3">
                  {step.num}
                </span>
                <h3 className="font-bodoni font-normal text-lg sm:text-xl text-[#1c1815] uppercase tracking-wide mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DESIGN: FOUR SECTORS */}
      <section className="w-full bg-white border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto min-h-screen flex flex-col justify-between py-14 sm:py-20 lg:py-20 pb-16 sm:pb-20 lg:pb-24 px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-10 gap-3 sm:gap-6 shrink-0">
            <div>
              <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2 sm:mb-4">
                WHAT WE DESIGN
              </span>
              <h2 className="font-bodoni font-normal text-[2.35rem] sm:text-4xl lg:text-[2.75rem] xl:text-[3.2rem] tracking-tight leading-[1.05] sm:leading-[1.28] uppercase text-[#1c1815]">
                <span className="block">DESIGN ACROSS</span>
                <span className="inline-flex items-baseline mt-1 sm:mt-3.5">
                  <span className="swash text-[1.12em] leading-none inline-block -mr-1">
                    F
                  </span>
                  <span>OUR SECTORS</span>
                </span>
              </h2>
            </div>
            <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal max-w-[280px] md:text-right leading-relaxed mt-2 md:mt-0 pb-1">
              Each sector asks for something different.
              <br className="hidden md:inline" />
              We bring the same care to all four.
            </p>
          </div>

          {/* Mobile 2-column staggered masonry layout (matching phone mockup) */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:hidden">
            {/* Column 1: Hotels & Commercial */}
            <div className="flex flex-col gap-7 sm:gap-8">
              {/* HOTELS */}
              <div className="group">
                <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src="/images/sector-hotels.jpg"
                    alt="Hotels"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="50vw"
                  />
                </div>
                <div className="mt-2.5 sm:mt-3">
                  <h3 className="font-bodoni font-normal text-sm sm:text-base uppercase tracking-wider text-[#1c1815]">
                    HOTELS
                  </h3>
                </div>
              </div>

              {/* COMMERCIAL */}
              <div className="group">
                <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src="/images/sector-commercial.jpg"
                    alt="Commercial"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="50vw"
                  />
                </div>
                <div className="mt-2.5 sm:mt-3">
                  <h3 className="font-bodoni font-normal text-sm sm:text-base uppercase tracking-wider text-[#1c1815]">
                    COMMERCIAL
                  </h3>
                </div>
              </div>
            </div>

            {/* Column 2: Residential & Education (Staggered down ~70px matching reference) */}
            <div className="flex flex-col gap-7 sm:gap-8 pt-14 sm:pt-20">
              {/* RESIDENTIAL */}
              <div className="group">
                <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src="/images/sector-residential.jpg"
                    alt="Residential"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="50vw"
                  />
                </div>
                <div className="mt-2.5 sm:mt-3">
                  <h3 className="font-bodoni font-normal text-sm sm:text-base uppercase tracking-wider text-[#1c1815]">
                    RESIDENTIAL
                  </h3>
                </div>
              </div>

              {/* EDUCATION */}
              <div className="group">
                <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src="/images/sector-education.jpg"
                    alt="Education"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="50vw"
                  />
                </div>
                <div className="mt-2.5 sm:mt-3">
                  <h3 className="font-bodoni font-normal text-sm sm:text-base uppercase tracking-wider text-[#1c1815]">
                    EDUCATION
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop 4-column row (Locked) */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8 flex-1 items-start">
            {[
              {
                title: "HOTELS",
                num: "01",
                img: "/images/sector-hotels.jpg",
                offset: false,
              },
              {
                title: "RESIDENTIAL",
                num: "02",
                img: "/images/sector-residential.jpg",
                offset: true,
              },
              {
                title: "COMMERCIAL",
                num: "03",
                img: "/images/sector-commercial.jpg",
                offset: false,
              },
              {
                title: "EDUCATION",
                num: "04",
                img: "/images/sector-education.jpg",
                offset: true,
              },
            ].map((sector) => (
              <div
                key={sector.num}
                className={`group ${
                  sector.offset ? "lg:mt-8 xl:mt-10" : ""
                }`}
              >
                <div className="relative aspect-[0.74] max-h-[310px] xl:max-h-[340px] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src={sector.img}
                    alt={sector.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="25vw"
                  />
                </div>
                <div className="flex justify-between items-baseline mt-4">
                  <h3 className="font-bodoni font-normal text-lg uppercase tracking-wider text-[#1c1815]">
                    {sector.title}
                  </h3>
                  <span className="text-xs font-mono font-medium text-[#786f66]">
                    {sector.num}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FENESTRATION SECTION */}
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
              <h2 className="font-bodoni font-medium text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.2rem] tracking-tight leading-[1.28] uppercase mb-6 text-white">
                <span className="inline-flex items-baseline">
                  <span className="swash text-[1.12em] leading-none inline-block -mr-1">
                    F
                  </span>
                  <span>ENESTRATION</span>
                </span>
                <span className="block mt-2.5 sm:mt-3.5">DONE WITH PRECISION</span>
              </h2>
              <p className="text-xs sm:text-[13px] text-[#ded7ce] font-normal leading-relaxed mb-8 max-w-lg">
                Windows, doors and façades shape how a space feels. Working with
                associate company Altech Enterprises, we plan fenestration
                alongside the interiors, so light, ventilation and finish are
                resolved together.
              </p>
              <div>
                <Link
                  href="/contact"
                  className="editorial-link font-medium text-white pb-1.5 border-b border-white hover:text-amber-100 transition-colors inline-flex items-center gap-6 text-xs sm:text-[13px] tracking-wider uppercase"
                >
                  <span>GET IN TOUCH</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Card: Associate Partner */}
            <div className="lg:col-span-5 flex justify-end">
              <div className="bg-white text-[#1a1614] p-6 sm:p-10 shadow-xl w-full max-w-[440px]">
                <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#4a423b] font-medium block mb-6">
                  Associate partner
                </span>
                <div className="relative aspect-[1.15] overflow-hidden mb-6 bg-[#f5f2eb]">
                  <Image
                    src="/images/fenestration-partner.jpg"
                    alt="Fenestration Systems"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal leading-relaxed mb-6">
                  Windows and façade systems, planned with our interiors team.
                </p>
                <h4 className="font-bodoni text-lg sm:text-xl tracking-wider uppercase font-medium text-[#1c1815]">
                  ALTECH ENTERPRISES
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA: LET'S BEGIN A CONVERSATION (Grand 70% width editorial headline) */}
      <section className="w-full bg-white min-h-screen lg:h-screen lg:max-h-[960px] flex flex-col justify-center items-center text-center py-20 px-6 sm:px-10 lg:px-12 xl:px-16 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto flex flex-col items-center">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#38302a] font-semibold block mb-6 sm:mb-8">
            CONTACT US
          </span>
          <h2 className="font-bodoni font-medium text-[2.2rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] tracking-tight leading-[1.08] uppercase text-[#1c1815] mb-8 lg:mb-10 w-full max-w-[1300px]">
            <span className="block">LET'S BEGIN A</span>
            <span className="inline-flex items-baseline mt-3 sm:mt-4 lg:mt-6">
              <span className="swash text-[1.12em] leading-none inline-block -mr-1">
                C
              </span>
              <span>ONVERSATION</span>
            </span>
          </h2>
          <p className="text-xs sm:text-[14px] text-[#4a423b] font-normal max-w-lg mx-auto mb-10 lg:mb-12 leading-relaxed">
            Tell us about your space and your plans. We'll guide you through the
            next steps with care and intention.
          </p>
          <div>
            <Link
              href="/contact"
              className="editorial-link font-medium text-[#1c1815] pb-2 border-b border-[#1c1815] inline-flex items-center gap-6 text-xs sm:text-sm tracking-[0.2em] uppercase hover:text-[#5c5248] transition-colors"
            >
              <span>GET IN TOUCH</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
