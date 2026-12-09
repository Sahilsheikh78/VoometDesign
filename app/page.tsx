"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";
import HeroSlideshow, { HeroSlideImage } from "@/components/HeroSlideshow";
import TrustedBrands from "@/components/TrustedBrands";
import { portfolioProjects } from "@/data/portfolioProjects";

const HOME_HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/Work/projects/rosetta-option/05.jpg",
    alt: "Voomet Design Ocean-View Hospitality Suite",
  },
  {
    src: "/Work/projects/golden-orchid/01.jpg",
    alt: "Voomet Design Golden Orchid Suite",
  },
  {
    src: "/Work/projects/raghu-hotel/01.jpg",
    alt: "Voomet Design Architectural Interior",
  },
  {
    src: "/Work/resedential/r1.webp",
    alt: "Voomet Design Residential Living Space",
  },
];

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  const portfolioSlides = [
    {
      id: "01 / 04",
      sector: "Hospitality",
      title: "GOLDEN ORCHID",
      location: "Hospitality · Bengaluru",
      description:
        "Damask wall panelling framed by slatted timber partitions, bay-window lounge seating, bespoke millwork, and warm layered illumination.",
      caption: "Turnkey Hospitality Interiors · Living Lounge, Suites & Custom Joinery",
      accent: "Walnut flutes, damask gold, sculpted travertine & warm brass",
      image1: "/Work/projects/golden-orchid/01.jpg",
      image2: "/Work/projects/golden-orchid/06.jpg",
    },
    {
      id: "02 / 04",
      sector: "Residential",
      title: "SERENE RESIDENCE",
      location: "Residential · Bengaluru",
      description:
        "Soft sage upholstered panelling paired with a curved bay-window banquette overlooking quiet daylight interiors.",
      caption: "Full Home Interiors · Living, Master Suite & Custom Millwork",
      accent: "Sage bouclé, pale oak, terrazzo sheen & muted brushed gold",
      image1: "/Work/resedential/r1.webp",
      image2: "/Work/resedential/r2.webp",
    },
    {
      id: "03 / 04",
      sector: "Education",
      title: "EARLY LEARNING STUDIO",
      location: "Education · Bengaluru",
      description:
        "Daylight-first classrooms featuring custom contoured timber seating, playful modular storage, and durable acoustic finishes.",
      caption: "Campus Design & Execution · Classrooms, Activity Zones & Fenestration",
      accent: "Natural birch wood, matte charcoal frames, mineral white & soft pastels",
      image1: "/Work/education/e1.webp",
      image2: "/Work/education/e2.webp",
    },
    {
      id: "04 / 04",
      sector: "Commercial",
      title: "QPIAI HEADQUARTERS",
      location: "Commercial · Bengaluru",
      description:
        "Curvilinear cove lighting, warm textured acoustics, and bespoke glass partitioning designed for a quantum technology workspace.",
      caption: "Design & Turnkey Build · Reception, Acoustic Lounges & Cabins",
      accent: "Terracotta plaster, warm oak veneer, fluted glass & brushed bronze",
      image1: "/Work/commercial/7.webp",
      image2: "/Work/commercial/11.webp",
    },
  ];

  const currentSlide = portfolioSlides[portfolioIndex];

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION (Exact placement matching reference mockup) */}
      <section className="relative w-full h-screen min-h-[620px] max-h-[960px] bg-[#1a1614] text-white flex flex-col justify-between lg:justify-start pt-[11vh] sm:pt-[15vh] lg:pt-[20.5vh] pb-8 sm:pb-12 lg:pb-14 px-6 sm:px-10 lg:px-0 overflow-hidden">
        {/* Background Real Studio Project Slideshow */}
        <div className="absolute inset-0 z-0">
          <HeroSlideshow
            images={HOME_HERO_IMAGES}
            imageClassName="brightness-[0.65] contrast-[1.05]"
          />
          {/* Subtle warm architectural vignetting */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#14110f]/80 via-[#14110f]/30 to-[#14110f]/45" />
        </div>

        {/* Interactive Mouse & Scroll Glow Layer */}
        <HeroGlow />

        {/* Hero Title with EXACT percentages from mockup */}
        <div className="relative z-20 w-full max-w-[1500px] mx-auto select-none my-auto lg:my-0">
          {/* Line 1: MATERIAL. */}
          <div className="pl-[2%] sm:pl-[8%] lg:pl-[11.3%]">
            <h1 className="font-bodoni text-5xl sm:text-6xl md:text-8xl lg:text-[6.5rem] xl:text-[7.2rem] tracking-tight leading-[0.9] text-white uppercase font-normal drop-shadow-sm">
              MATERIAL.
            </h1>
          </div>

          {/* Line 2: MEANING. */}
          <div className="pl-[14%] sm:pl-[25%] lg:pl-[45.0%] flex items-baseline">
            <h2 className="font-bodoni text-5xl sm:text-6xl md:text-8xl lg:text-[6.5rem] xl:text-[7.2rem] tracking-tight leading-[0.9] text-white uppercase font-normal flex items-baseline drop-shadow-sm">
              <span className="swash text-6xl sm:text-7xl md:text-9xl lg:text-[8rem] xl:text-[8.8rem] leading-none text-white mr-1 -ml-2 sm:-ml-3">
                M
              </span>
              EANING.
            </h2>
          </div>

          {/* Line 3: MOOD. */}
          <div className="pl-[18%] sm:pl-[28%] lg:pl-[49.9%]">
            <h2 className="font-bodoni text-5xl sm:text-6xl md:text-8xl lg:text-[6.5rem] xl:text-[7.2rem] tracking-tight leading-[0.9] text-white uppercase font-normal drop-shadow-sm">
              MOOD.
            </h2>
          </div>

          {/* Subtitle & CTA on Desktop */}
          <div className="hidden lg:block pl-[49.9%] mt-8">
            <div className="max-w-[360px]">
              <p className="text-[13px] sm:text-[14px] text-[#f4efe8] leading-relaxed font-normal mb-5 drop-shadow-sm">
                Established in 2010, Voomet Design is a Bangalore-based turnkey
                interior design and fenestration studio — from concept through
                execution.
              </p>
              <div>
                <Link
                  href="/contact"
                  className="w-full pb-2 border-b border-white/80 flex items-center justify-between text-white text-xs font-semibold uppercase tracking-[0.2em] hover:text-[#ded7ce] transition-colors"
                >
                  <span>GET IN TOUCH</span>
                  <span className="text-base">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Subtitle & CTA on Mobile (Pinned to bottom matching Image 2) */}
        <div className="relative z-20 w-full max-w-[1500px] mx-auto block lg:hidden">
          <div className="max-w-[340px]">
            <p className="text-xs sm:text-[13px] text-[#f4efe8] leading-relaxed font-normal mb-4 drop-shadow-sm">
              Established in 2010, Voomet Design is a Bangalore-based turnkey
              interior design and fenestration studio — from concept through
              execution.
            </p>
            <div>
              <Link
                href="/contact"
                className="w-full pb-2 border-b border-white/80 flex items-center justify-between text-white text-xs font-semibold uppercase tracking-[0.2em] hover:text-[#ded7ce] transition-colors"
              >
                <span>GET IN TOUCH</span>
                <span className="text-base">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: ABOUT US */}
      <section className="w-full bg-white lg:h-screen lg:min-h-[520px] lg:max-h-[680px] flex flex-col justify-between py-14 sm:py-20 lg:py-5 px-6 sm:px-10 lg:px-12 max-w-[1440px] mx-auto border-b border-[#e8e2d8]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center lg:items-stretch flex-1 min-h-0">
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 min-h-0">
            {/* Top Tag */}
            <div>
              <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-3 sm:mb-4">
                ABOUT US
              </span>
            </div>

            {/* Title & Body Text */}
            <div className="my-auto py-1">
              <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-[2.8rem] xl:text-[3.4rem] tracking-tight leading-[1.05] text-[#1c1815] uppercase mb-4 sm:mb-5 font-normal">
                <span className="inline-flex items-baseline">
                  <span className="swash text-[1.12em] leading-none inline-block mr-1.5 sm:mr-2">
                    D
                  </span>
                  <span>ESIGN WITH</span>
                </span>
                <br />
                <span className="block mt-1 sm:mt-2">INTENTION</span>
              </h2>
              <p className="text-xs sm:text-[13px] text-[#4a423b] leading-relaxed font-normal max-w-md">
                Established in 2010, Voomet Design delivers residential,
                hospitality, education, and commercial interiors along with
                aluminium and fa&ccedil;ade systems and custom furniture &mdash;
                managed end-to-end by one team, with homes completed in around
                45 days.
              </p>
            </div>

            {/* Bottom: Learn More Link with Underline */}
            <div className="pt-4 lg:pt-2">
              <Link
                href="/about"
                className="editorial-link inline-flex items-center text-xs uppercase tracking-[0.18em] font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#6e6358] transition-colors"
              >
                <span>LEARN MORE</span>
                <span className="ml-10">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Photos Column */}
          <div className="lg:col-span-7 flex items-start gap-4 sm:gap-6 flex-1 min-h-0 w-full">
            {/* Center Residential Portrait Photo */}
            <div className="w-[62%] relative h-full min-h-[280px] sm:min-h-[340px] max-h-[460px] xl:max-h-[500px] aspect-[0.68] overflow-hidden group shadow-sm bg-[#f5f2eb]">
              <Image
                src="/Work/resedential/r14.webp"
                alt="Bespoke Living Space by Voomet Design"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 60vw, 42vw"
              />
            </div>
            {/* Right Window Detail Photo */}
            <div className="w-[38%] relative aspect-[0.86] max-h-[240px] overflow-hidden group shadow-sm bg-[#f5f2eb]">
              <Image
                src="/Work/projects/sapphire-hotel-suite/04.jpg"
                alt="Daylight & Architectural Joinery"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 40vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PORTFOLIO (Redesigned Architectural Showcase matching Voomet Theme) */}
      <section className="w-full bg-white py-14 sm:py-20 lg:py-20 px-6 sm:px-10 lg:px-12 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1440px] mx-auto">
          {/* Header with Centered Title + Generous Spacing + Sector Tabs */}
          <div className="flex flex-col items-center text-center mb-10 sm:mb-12 lg:mb-14">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-3 sm:mb-4">
              PORTFOLIO
            </span>
            <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-[2.8rem] xl:text-[3.4rem] tracking-tight leading-[1.15] text-[#1c1815] uppercase font-normal">
              <span className="block sm:inline">IMPRESSIONS </span>
              <span className="inline-flex items-baseline mt-1.5 sm:mt-0">
                <span>THAT</span>
                <span className="swash text-[1.12em] leading-none inline-block mx-1.5 sm:mx-2">
                  E
                </span>
                <span>NDURE</span>
              </span>
            </h2>

            {/* Clean Sector Quick-Switch Bar with ample top breathing room */}
            <div className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium">
              {portfolioSlides.map((slide, idx) => (
                <button
                  key={slide.sector}
                  onClick={() => setPortfolioIndex(idx)}
                  className={`pb-2 border-b transition-all ${portfolioIndex === idx
                    ? "text-[#1c1815] border-[#1c1815] font-semibold"
                    : "text-[#786f66] border-transparent hover:text-[#1c1815]"
                    }`}
                >
                  0{idx + 1} &middot; {slide.sector}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Editorial Grid: Compact Balanced Height (420px on desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#e8e2d8] bg-white">
            {/* Left Featured Photo (7 Cols) */}
            <div className="lg:col-span-7 relative w-full h-[240px] sm:h-[320px] lg:h-[420px] overflow-hidden group bg-[#f5f2eb] border-b lg:border-b-0 lg:border-r border-[#e8e2d8]">
              <img
                src={currentSlide.image1}
                alt={currentSlide.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 bg-[#1c1815]/85 backdrop-blur-sm text-white px-3 py-1.5 text-[10px] tracking-[0.22em] uppercase font-medium">
                {currentSlide.sector}
              </div>
            </div>

            {/* Right Architectural Detail Panel (5 Cols, locked to 420px height on desktop) */}
            <div className="lg:col-span-5 lg:h-[420px] flex flex-col justify-between p-5 sm:p-7 lg:p-8 bg-[#faf8f5]/60">
              {/* Top: Metadata & Title */}
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#e8e2d8]">
                  <span className="text-[11px] sm:text-xs font-semibold text-[#786f66] uppercase tracking-[0.2em]">
                    {currentSlide.location}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#1c1815]">
                    {currentSlide.id}
                  </span>
                </div>

                <h3 className="font-bodoni text-2xl sm:text-[1.75rem] lg:text-[1.85rem] uppercase tracking-wide text-[#1c1815] leading-tight mb-2.5">
                  {currentSlide.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4a423b] leading-relaxed font-normal line-clamp-3">
                  {currentSlide.description}
                </p>
              </div>

              {/* Middle: Compact Horizontal Detail Card (Fixed low-height thumbnail) */}
              <div className="my-4 p-3.5 bg-white border border-[#e8e2d8] flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="w-full sm:w-[130px] h-[105px] sm:h-[96px] shrink-0 overflow-hidden bg-[#f5f2eb] group">
                  <img
                    src={currentSlide.image2}
                    alt={`${currentSlide.title} detail`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#786f66] font-semibold block mb-0.5">
                      Scope
                    </span>
                    <p className="text-[11px] text-[#1c1815] font-medium leading-snug">
                      {currentSlide.caption}
                    </p>
                  </div>
                  <div className="pt-1.5 border-t border-[#e8e2d8]">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#786f66] font-semibold block mb-0.5">
                      Material Palette
                    </span>
                    <p className="text-[11px] text-[#4a423b] leading-snug">
                      {currentSlide.accent}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom: Explore All Link + Prev/Next Controls */}
              <div className="flex items-center justify-between pt-3.5 border-t border-[#e8e2d8]">
                <Link
                  href="/portfolio"
                  className="editorial-link inline-flex items-center text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#6e6358] transition-colors"
                >
                  <span>VIEW ALL PROJECTS ({portfolioProjects.length})</span>
                  <span className="ml-4 sm:ml-6">&rarr;</span>
                </Link>

                <div className="flex items-center space-x-2.5">
                  <button
                    onClick={() =>
                      setPortfolioIndex(
                        portfolioIndex === 0
                          ? portfolioSlides.length - 1
                          : portfolioIndex - 1
                      )
                    }
                    className="w-9 h-9 rounded-full border border-[#d8d0c3] bg-white text-[#1a1614] flex items-center justify-center hover:bg-[#1a1614] hover:text-white transition-colors"
                    aria-label="Previous Project"
                  >
                    &larr;
                  </button>
                  <button
                    onClick={() =>
                      setPortfolioIndex(
                        (portfolioIndex + 1) % portfolioSlides.length
                      )
                    }
                    className="w-9 h-9 rounded-full bg-[#1c1815] text-white flex items-center justify-center hover:bg-[#4a423b] transition-colors shadow-sm"
                    aria-label="Next Project"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2.5: TRUSTED BRANDS */}
      <TrustedBrands />

      {/* SECTION 3: SERVICES */}
      <section className="w-full relative bg-[#1c1714] text-white lg:h-screen lg:min-h-[580px] lg:max-h-[720px] flex flex-col justify-center py-14 sm:py-20 lg:py-6 px-6 sm:px-10 lg:px-12 overflow-hidden border-b border-[#2d2420]">
        {/* Full-bleed background image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/Work/projects/rosetta-hotel/01.jpg"
            alt="Services Atmosphere"
            fill
            className="object-cover object-center brightness-[0.55]"
            priority
          />
          <div className="absolute inset-0 bg-[#161210]/55 backdrop-blur-[0.5px]" />
        </div>

        <div className="w-full max-w-[1440px] mx-auto relative z-10">
          {/* 4-Column x 2-Row Grid matching reference layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-5 items-start">
            {/* Header Area (Column 1, Rows 1 & 2) */}
            <div className="lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-2 flex flex-col justify-between pr-3 py-1 mb-4 lg:mb-0">
              <div>
                <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded5cb] font-semibold block mb-2 sm:mb-3">
                  SERVICES
                </span>
                <h2 className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-[2.9rem] tracking-tight leading-[1.05] uppercase mb-3 text-white">
                  DESIGN THAT
                  <br />
                  <span className="inline-flex items-baseline mt-1">
                    <span className="swash text-[1.12em] leading-none inline-block mr-1.5 sm:mr-2">
                      R
                    </span>
                    <span>ESONATES</span>
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-[#f4efe8] leading-relaxed mb-6 max-w-sm lg:max-w-[230px] font-normal">
                  From turnkey interiors and custom furniture to Aluminium,
                  uPVC, and Fa&ccedil;ade Glazing &mdash; delivered end-to-end
                  since 2010.
                </p>
                <div>
                  <Link
                    href="/services"
                    className="editorial-link text-xs font-semibold text-white pb-1 border-b border-white hover:text-amber-100 inline-flex items-center space-x-6"
                  >
                    <span>ALL SERVICES</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Spacer for Column 2, Row 1 (Empty on desktop for staggered layout) */}
            <div className="hidden lg:block lg:col-start-2 lg:row-start-1 h-[275px]" />

            {/* Card 01: TURNKEY INTERIORS */}
            <div className="lg:col-start-3 lg:row-start-1 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">01</span>
                <div className="relative w-[110px] sm:w-[96px] h-[130px] sm:h-[125px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/Work/projects/raghu-hotel/05.jpg"
                    alt="Turnkey Interior Design & Execution"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider mb-1 text-[#1a1614]">
                  TURNKEY INTERIORS
                </h3>
                <p className="text-xs sm:text-[11px] text-[#4a423b] leading-relaxed mb-2.5 font-normal">
                  End-to-end residential &amp; hospitality interiors &mdash; from
                  3D design to execution.
                </p>
                <Link
                  href="/services#service-inquiry"
                  className="editorial-link text-[11px] font-medium text-[#1a1614] pb-0.5 border-b border-[#1a1614] inline-flex items-center space-x-2 hover:text-[#6e6358] transition-colors"
                >
                  <span>45-day residential delivery</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Card 02: FENESTRATION & GLAZING */}
            <div className="lg:col-start-4 lg:row-start-1 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">02</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/Work/projects/rosetta-option/04.jpg"
                    alt="Aluminium, uPVC and Façade Glazing"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  FENESTRATION &amp; GLAZING
                </h3>
              </div>
            </div>

            {/* Card 03: CUSTOM FURNITURE */}
            <div className="lg:col-start-2 lg:row-start-2 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">03</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/Work/projects/golden-orchid/02.jpg"
                    alt="Custom Furniture & Millwork"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  CUSTOM FURNITURE
                </h3>
              </div>
            </div>

            {/* Card 04: SITE SUPERVISION */}
            <div className="lg:col-start-3 lg:row-start-2 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">04</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/Work/projects/rosetta-hotel/05.jpg"
                    alt="Site Supervision"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  SITE SUPERVISION
                </h3>
              </div>
            </div>

            {/* Tagline Note */}
            <div className="lg:col-start-4 lg:row-start-2 flex flex-col justify-end p-2 pb-1 min-h-[80px] lg:min-h-[275px] w-full">
              <p className="text-xs text-[#ded5cb] font-normal leading-relaxed max-w-sm lg:max-w-[210px] text-center lg:text-right mx-auto lg:ml-auto">
                Aluminium &amp; uPVC systems, fa&ccedil;ade glazing, and turnkey
                interiors by one Bangalore team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: JOURNAL (2x2 on Mobile, 4-col on Desktop) */}
      <section className="w-full bg-white lg:h-screen lg:min-h-[580px] lg:max-h-[720px] flex flex-col justify-between py-14 sm:py-20 lg:py-6 px-6 sm:px-8 lg:px-8 max-w-[1480px] mx-auto border-b border-[#e8e2d8]">
        {/* Centered Heading */}
        <div className="text-center mb-6 lg:mb-5 shrink-0">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2 sm:mb-1">
            JOURNAL
          </span>
          <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-[2.8rem] xl:text-[3.2rem] tracking-tight leading-[1.05] text-[#1c1815] uppercase font-normal">
            <span className="block sm:inline">NOTES FROM </span>
            <span className="inline-flex items-baseline mt-1 sm:mt-0">
              <span>THE</span>
              <span className="swash text-[1.12em] leading-none inline-block mx-1.5 sm:mx-2">
                S
              </span>
              <span>TUDIO</span>
            </span>
          </h2>
        </div>

        {/* 2x2 Grid on Mobile, 4-col on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-start flex-1 min-h-0">
          {/* Col 1: TURNKEY EXECUTION IN 45 DAYS */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[395px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/Work/projects/raghu-hospitality/01.jpg"
                alt="Turnkey Execution in 45 Days"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 30vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              TURNKEY IN 45 DAYS
            </h3>
          </Link>

          {/* Col 2: BESPOKE CUSTOM FURNITURE */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/Work/projects/oak-cane-suites/04.jpg"
                alt="Bespoke Custom Furniture"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              CUSTOM FURNITURE &amp; MILLWORK
            </h3>
          </Link>

          {/* Col 3: ALUMINIUM & UPVC SYSTEMS */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0 lg:pt-[145px] xl:pt-[150px]"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/Work/projects/golden-orchid-suite/04.jpg"
                alt="Aluminium and uPVC Systems"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              ALUMINIUM &amp; UPVC SYSTEMS
            </h3>
          </Link>

          {/* Col 4: HOSPITALITY SUITES TO ENDURE */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/Work/projects/rosetta-option/02.jpg"
                alt="Façade Glazing & Daylight"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              FA&Ccedil;ADE GLAZING &amp; DAYLIGHT
            </h3>
          </Link>
        </div>
      </section>

      {/* SECTION 5: CONTACT US */}
      <section className="w-full bg-white py-16 sm:py-24 md:py-32 px-6 sm:px-10 lg:px-12 max-w-[1500px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Title */}
          <div className="lg:col-span-5">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-3 sm:mb-4">
              CONTACT US
            </span>
            <h2 className="font-bodoni font-normal text-3xl sm:text-5xl lg:text-7xl tracking-tight leading-[1.05] uppercase text-[#1c1815] mb-4 sm:mb-6">
              LET'S BEGIN A
              <br />
              <span className="inline-flex items-baseline mt-1 sm:mt-2">
                <span className="swash text-[1.12em] leading-none inline-block mr-1.5 sm:mr-2">
                  C
                </span>
                <span>ONVERSATION</span>
              </span>
            </h2>
            <p className="text-xs sm:text-[13px] text-[#4a423b] leading-relaxed max-w-sm font-normal">
              Share your interior, custom furniture, or Aluminium, uPVC &amp;
              Fa&ccedil;ade Glazing requirements. Our Bangalore studio team will
              guide you from design through handover.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 pt-2">
            {formSubmitted ? (
              <div className="p-8 bg-[#f5f2eb] border border-[#e8e2d8] text-center">
                <h3 className="font-bodoni text-2xl uppercase mb-2">
                  THANK YOU FOR YOUR MESSAGE
                </h3>
                <p className="text-xs sm:text-[13px] text-[#2e2621]">
                  We'll guide you through the next steps with care and intention.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="border-b border-[#1c1815]/30 pb-2">
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                  />
                </div>

                <div className="border-b border-[#1c1815]/30 pb-2">
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                  />
                </div>

                <div className="border-b border-[#1c1815]/30 pb-2">
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                  />
                </div>

                <div className="border-b border-[#1c1815]/30 pb-2">
                  <input
                    type="text"
                    placeholder="Tell us about your space"
                    className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="editorial-link text-xs font-semibold text-[#1c1815] pb-1.5 border-b border-[#1c1815] hover:text-[#5c5248] uppercase tracking-wider inline-flex items-center"
                  >
                    <span>SEND REQUEST</span>
                    <span className="ml-8">&rarr;</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
