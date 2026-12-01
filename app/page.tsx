"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  const portfolioSlides = [
    {
      id: "01/08",
      title: "SERRA NICHE",
      location: "Mallorca, 2024",
      description:
        "Mediterranean calm meets sculptural tactility. Muted tones and raw textures shape a serene dining atmosphere.",
      caption: "Design concept for a boutique restaurant interior.",
      accent: "Accent palette: sandstone, olive, and soft linen white",
      image1: "/images/portfolio-serra-1-clean.jpg",
      image2: "/images/portfolio-serra-2-clean.jpg",
    },
    {
      id: "02/08",
      title: "SCULPTED BEDROOM",
      location: "Bengaluru, 2024",
      description:
        "Curvilinear timber headboard feature embracing panoramic forest canopy horizons.",
      caption: "Private master suite residence.",
      accent: "Accent palette: warm oak, textured bouclé, and soft travertine",
      image1: "/images/about-bedroom-clean.jpg",
      image2: "/images/about-fireplace-clean.jpg",
    },
  ];

  const currentSlide = portfolioSlides[portfolioIndex];

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-hidden selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION (Exact placement matching reference mockup) */}
      <section className="relative w-full h-screen min-h-[620px] max-h-[960px] bg-[#1a1614] text-white flex flex-col justify-between lg:justify-start pt-[11vh] sm:pt-[15vh] lg:pt-[20.5vh] pb-8 sm:pb-12 lg:pb-14 px-6 sm:px-10 lg:px-0 overflow-hidden">
        {/* Background Clean Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-clean.jpg"
            alt="Interior Atmosphere"
            fill
            priority
            className="object-cover object-center brightness-[1.04] contrast-[1.04]"
          />
          {/* Subtle warm architectural vignetting */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/50 via-transparent to-[#14110f]/20" />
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
                Sōl Haus is a boutique interior design studio creating
                light-filled, emotionally resonant spaces with purpose and
                depth.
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
              Sōl Haus is a boutique interior design studio creating
              light-filled, emotionally resonant spaces with purpose and
              depth.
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
                Every space has a character of its own. We look at how light moves through a room, how materials age together, and how people actually live in a space before drawing the first line.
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
            {/* Center Bedroom Photo */}
            <div className="w-[62%] relative h-full min-h-[280px] sm:min-h-[340px] max-h-[460px] xl:max-h-[500px] aspect-[0.68] overflow-hidden group shadow-sm bg-[#f5f2eb]">
              <Image
                src="/images/about-bedroom-clean.jpg"
                alt="Sculpted Bedroom Window"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 60vw, 42vw"
              />
            </div>
            {/* Right Fireplace Photo */}
            <div className="w-[38%] relative aspect-[0.86] max-h-[240px] overflow-hidden group shadow-sm bg-[#f5f2eb]">
              <Image
                src="/images/about-fireplace-clean.jpg"
                alt="Fireplace Lounge"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 40vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PORTFOLIO */}
      <section className="w-full bg-white lg:h-screen lg:min-h-[560px] lg:max-h-[720px] flex flex-col justify-between py-14 sm:py-20 lg:py-5 px-6 sm:px-10 lg:px-12 max-w-[1440px] mx-auto border-b border-[#e8e2d8]">
        {/* Centered Heading */}
        <div className="text-center mb-6 lg:mb-3 shrink-0">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2 sm:mb-1">
            PORTFOLIO
          </span>
          <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-[2.8rem] xl:text-[3.2rem] tracking-tight leading-[1.05] text-[#1c1815] uppercase font-normal">
            <span className="block sm:inline">IMPRESSIONS </span>
            <span className="inline-flex items-baseline mt-1 sm:mt-0">
              <span>THAT</span>
              <span className="swash text-[1.12em] leading-none inline-block mx-1.5 sm:mx-2">
                E
              </span>
              <span>NDURE</span>
            </span>
          </h2>
        </div>

        {/* 3-Column Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch flex-1 min-h-0">
          {/* Left Large Dining Photo */}
          <div className="lg:col-span-6 relative w-full h-[260px] sm:h-[320px] lg:h-full min-h-0 max-h-[460px] aspect-[1.1] overflow-hidden group shadow-sm bg-[#f5f2eb]">
            <Image
              src={currentSlide.image1}
              alt={currentSlide.title}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-3 flex flex-col justify-between py-1 min-h-0">
            <div>
              <div className="flex lg:block justify-between items-baseline mb-2">
                <span className="text-xs font-semibold text-[#423932] tracking-wider block">
                  {currentSlide.location}
                </span>
                <span className="text-xs font-mono font-semibold text-[#786f66] lg:hidden">
                  {currentSlide.id}
                </span>
              </div>
              <h3 className="font-bodoni text-xl lg:text-2xl uppercase tracking-wider mb-2 text-[#1c1815]">
                {currentSlide.title}
              </h3>
              <p className="text-[12px] sm:text-[13px] text-[#4a423b] leading-relaxed font-normal max-w-sm">
                {currentSlide.description}
              </p>
            </div>

            {/* Bottom: Concept Note */}
            <div className="mt-4 lg:mt-auto pt-2">
              <p className="text-xs font-medium text-[#786f66] leading-relaxed max-w-[240px]">
                {currentSlide.caption}
              </p>
            </div>
          </div>

          {/* Right Column: Counter, Sub-image, Palette, and Arrow Controls */}
          <div className="lg:col-span-3 flex flex-col justify-between py-1 w-full max-w-full lg:max-w-[250px] ml-auto min-h-0">
            {/* Top counter (Desktop) */}
            <div className="hidden lg:flex w-full justify-end mb-1">
              <span className="text-xs font-mono font-semibold text-[#38302a]">
                {currentSlide.id}
              </span>
            </div>

            {/* Accent Photo & Palette */}
            <div className="w-full flex lg:block items-center gap-4">
              <div className="relative w-28 sm:w-36 lg:w-full aspect-[0.9] max-h-[220px] overflow-hidden group shadow-sm bg-[#f5f2eb] shrink-0">
                <Image
                  src={currentSlide.image2}
                  alt="Accent Detail"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 40vw, 25vw"
                />
              </div>
              <p className="text-xs font-medium text-[#786f66] leading-relaxed mt-0 lg:mt-2">
                {currentSlide.accent}
              </p>
            </div>

            {/* Bottom: Slider Link & Circular Controls */}
            <div className="w-full flex items-center justify-between lg:justify-end space-x-3 mt-6 lg:mt-auto pt-2">
              <Link
                href="/portfolio"
                className="editorial-link lg:hidden text-xs uppercase tracking-wider font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815]"
              >
                VIEW ALL (08) &rarr;
              </Link>
              <div className="flex space-x-3">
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
                  className="w-9 h-9 rounded-full bg-[#d0c5b7] text-[#1a1614] flex items-center justify-center hover:bg-[#1a1614] hover:text-white transition-colors shadow-sm"
                  aria-label="Next Project"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES */}
      <section className="w-full relative bg-[#1c1714] text-white lg:h-screen lg:min-h-[580px] lg:max-h-[720px] flex flex-col justify-center py-14 sm:py-20 lg:py-6 px-6 sm:px-10 lg:px-12 overflow-hidden border-b border-[#2d2420]">
        {/* Full-bleed background image */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/images/services-new-bg.jpg"
            alt="Services Atmosphere"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[#161210]/35 backdrop-blur-[0.5px]" />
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
                <p className="text-xs sm:text-[13px] text-[#f4efe8] leading-relaxed mb-6 max-w-sm lg:max-w-[220px] font-normal">
                  We offer more than design – we craft experiences through
                  clarity, texture, intention, and thoughtful presence.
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

            {/* Card 01: DESIGN PROJECT */}
            <div className="lg:col-start-3 lg:row-start-1 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">01</span>
                <div className="relative w-[110px] sm:w-[96px] h-[130px] sm:h-[125px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/images/service-1-clean.jpg"
                    alt="Design Project"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider mb-1 text-[#1a1614]">
                  DESIGN PROJECT
                </h3>
                <p className="text-xs sm:text-[11px] text-[#4a423b] leading-relaxed mb-2.5 font-normal">
                  Full design package with plans, moodboards, and drawings –
                  crafted for your lifestyle and spatial identity.
                </p>
                <div className="editorial-link text-[11px] font-medium text-[#1a1614] pb-0.5 border-b border-[#1a1614] inline-flex items-center space-x-2">
                  <span>from 120 $/m²</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </div>

            {/* Card 02: SOURCING */}
            <div className="lg:col-start-4 lg:row-start-1 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">02</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/images/service-2-clean.jpg"
                    alt="Sourcing"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  SOURCING
                </h3>
              </div>
            </div>

            {/* Card 03: STYLING */}
            <div className="lg:col-start-2 lg:row-start-2 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">03</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/images/service-3-clean.jpg"
                    alt="Styling"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  STYLING
                </h3>
              </div>
            </div>

            {/* Card 04: SUPERVISION */}
            <div className="lg:col-start-3 lg:row-start-2 bg-white text-[#1a1614] p-5 sm:p-6 flex flex-col justify-between min-h-[220px] lg:h-[275px] shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono font-semibold text-[#786f66]">04</span>
                <div className="relative w-[130px] h-[155px] sm:h-[165px] overflow-hidden bg-[#f5f2eb] shrink-0">
                  <Image
                    src="/images/service-4-clean.jpg"
                    alt="Supervision"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-bodoni font-medium text-lg sm:text-base uppercase tracking-wider text-[#1a1614]">
                  SUPERVISION
                </h3>
              </div>
            </div>

            {/* Tagline Note */}
            <div className="lg:col-start-4 lg:row-start-2 flex flex-col justify-end p-2 pb-1 min-h-[80px] lg:min-h-[275px] w-full">
              <p className="text-xs text-[#ded5cb] font-normal leading-relaxed max-w-sm lg:max-w-[210px] text-center lg:text-right mx-auto lg:ml-auto">
                Each service is planned to suit the scale and demands of your project.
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
          {/* Col 1: SPACES THAT BREATHE */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[395px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/images/journal-1-clean.jpg"
                alt="Spaces That Breathe"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 30vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              SPACES THAT BREATHE
            </h3>
          </Link>

          {/* Col 2: TEXTURES OF STILLNESS */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/images/journal-2-clean.jpg"
                alt="Textures of Stillness"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              TEXTURES OF STILLNESS
            </h3>
          </Link>

          {/* Col 3: LIGHT AS A MATERIAL */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0 lg:pt-[145px] xl:pt-[150px]"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/images/journal-3-clean.jpg"
                alt="Light as a Material"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              LIGHT AS A MATERIAL
            </h3>
          </Link>

          {/* Col 4: THE BEAUTY OF RESTRAINT */}
          <Link
            href="/journal"
            className="group flex flex-col w-full min-h-0"
          >
            <div className="relative w-full aspect-[0.78] max-h-[250px] overflow-hidden mb-2.5 bg-[#f5f2eb] shadow-sm">
              <Image
                src="/images/journal-4-clean.jpg"
                alt="The Beauty of Restraint"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <h3 className="font-bodoni font-normal text-xs sm:text-[13px] uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors leading-snug">
              THE BEAUTY OF RESTRAINT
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
              Tell us more about your space, your ideas, and your aspirations.
              We'll guide you through the next steps with care and intention.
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
