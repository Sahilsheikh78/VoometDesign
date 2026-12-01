"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ProjectItem {
  id: string;
  title: string;
  category: "HOTELS" | "RESIDENTIAL" | "COMMERCIAL" | "EDUCATION";
  location: string;
  image: string;
  offset: boolean;
  description: string;
}

const projects: ProjectItem[] = [
  {
    id: "01",
    title: "DINING LOUNGE",
    category: "HOTELS",
    location: "Hotels · Bengaluru",
    image: "/images/port-item-1.jpg",
    offset: false,
    description:
      "Sculptural linen banquettes and distressed wood tables anchored in warm textured lime plaster.",
  },
  {
    id: "02",
    title: "SCULPTED BEDROOM",
    category: "RESIDENTIAL",
    location: "Residential · Bengaluru",
    image: "/images/port-item-2.jpg",
    offset: true,
    description:
      "Curvilinear timber headboard feature embracing panoramic forest canopy horizons.",
  },
  {
    id: "03",
    title: "ARCHED RETREAT",
    category: "COMMERCIAL",
    location: "Commercial · Bengaluru",
    image: "/images/port-item-3.jpg",
    offset: false,
    description:
      "Monolithic arches, limestone water features, and tranquil ambient illumination.",
  },
  {
    id: "04",
    title: "QUIET CORNER",
    category: "RESIDENTIAL",
    location: "Residential · Bengaluru",
    image: "/images/port-item-4.jpg",
    offset: true,
    description:
      "Sheer linen drapery diffusing morning sun across raw sandstone accents.",
  },
  {
    id: "05",
    title: "TEXTURE STUDY",
    category: "COMMERCIAL",
    location: "Commercial · Bengaluru",
    image: "/images/port-item-5.jpg",
    offset: false,
    description:
      "Tactile exploration of organic river stone and rough-hewn raw linen textiles.",
  },
  {
    id: "06",
    title: "LIGHT STUDY",
    category: "EDUCATION",
    location: "Education · Bengaluru",
    image: "/images/port-item-6.jpg",
    offset: true,
    description:
      "Architectural fenestration study capturing rhythmic shadow geometries across plaster walls.",
  },
  {
    id: "07",
    title: "LOUNGE NOOK",
    category: "RESIDENTIAL",
    location: "Residential · Bengaluru",
    image: "/images/port-item-7.jpg",
    offset: false,
    description:
      "Cozy hearth fireside gathering space with tactile organic seating.",
  },
  {
    id: "08",
    title: "DINING DETAIL",
    category: "HOTELS",
    location: "Hotels · Bengaluru",
    image: "/images/port-item-8.jpg",
    offset: true,
    description:
      "Woven jute pendant lights casting warm dappled silhouettes over banquet tables.",
  },
];

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedFilter === "ALL"
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  const col1Projects = filteredProjects.filter((_, idx) => idx % 2 === 0);
  const col2Projects = filteredProjects.filter((_, idx) => idx % 2 === 1);

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-hidden selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen h-[100dvh] min-h-[580px] max-h-[960px] bg-[#14110f] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 lg:justify-end lg:pt-0 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        {/* Background Image: Cleaned Pure Image with no baked-in Figma text */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-clean.jpg"
            alt="Portfolio Voomet Design"
            fill
            priority
            className="object-cover object-center brightness-[0.42] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/90 via-[#14110f]/30 to-[#14110f]/60" />
        </div>

        <div className="relative z-10 w-full max-w-[1720px] mx-auto flex-1 flex flex-col justify-between lg:justify-end">
          {/* Middle: Heading vertically centered on mobile matching reference */}
          <div className="my-auto lg:my-0 lg:mb-8">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-4 sm:mb-6 drop-shadow-sm">
              PORTFOLIO
            </span>
            <h1 className="font-bodoni font-normal text-[2.85rem] xs:text-[3.2rem] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.8rem] tracking-tight leading-[0.92] text-white uppercase drop-shadow-sm">
              <span className="block sm:inline">
                <span className="swash text-[3.6rem] xs:text-[4rem] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.8rem] leading-none inline-block mr-1 sm:mr-3">
                  S
                </span>
                <span>ELECTED</span>
              </span>
              <br className="hidden sm:inline" />
              <span className="block text-right sm:text-left mt-1.5 sm:mt-3">
                PROJECTS
              </span>
            </h1>
          </div>

          {/* Body Paragraph on Bottom matching reference */}
          <div className="shrink-0">
            <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[340px] font-normal leading-relaxed drop-shadow-sm md:text-right">
              A selection of interiors across hotels, homes, offices and
              schools, designed and built by the Voomet Design team.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER TABS (Matching exact mobile mockup with Showing all and 08 projects on top) */}
      <section className="w-full bg-white border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto pt-8 sm:pt-16 pb-4 sm:pb-6 px-6 sm:px-10 lg:px-12 xl:px-16">
          {/* Top Info Row matching Figma: Showing all | 08 projects */}
          <div className="flex items-center justify-between text-xs text-[#786f66] font-normal mb-4 sm:mb-6">
            <span>
              {selectedFilter === "ALL"
                ? "Showing all"
                : `Showing ${selectedFilter.toLowerCase()}`}
            </span>
            <span className="font-mono text-[#4a423b]">
              {filteredProjects.length < 10
                ? `0${filteredProjects.length}`
                : filteredProjects.length}{" "}
              projects
            </span>
          </div>

          {/* Filter Tabs Row */}
          <div className="flex items-center gap-6 sm:gap-8 lg:gap-10 text-[11px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.2em] uppercase overflow-x-auto scrollbar-none pb-1 sm:pb-0 -mx-6 px-6 sm:mx-0 sm:px-0">
            {[
              { label: "ALL (08)", val: "ALL" },
              { label: "HOTELS", val: "HOTELS" },
              { label: "RESIDENTIAL", val: "RESIDENTIAL" },
              { label: "COMMERCIAL", val: "COMMERCIAL" },
              { label: "EDUCATION", val: "EDUCATION" },
            ].map((tab) => (
              <button
                key={tab.val}
                onClick={() => setSelectedFilter(tab.val)}
                className={`pb-2 border-b whitespace-nowrap transition-all ${
                  selectedFilter === tab.val
                    ? "text-[#1c1815] border-[#1c1815] font-semibold"
                    : "text-[#786f66] border-transparent hover:text-[#1c1815]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="w-full bg-white py-10 sm:py-20 lg:py-24 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
          {/* Mobile 2-column staggered layout (matching exact Figma mockup abb0c755.jpg) */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:hidden">
            {/* Column 1 */}
            <div className="flex flex-col gap-6 sm:gap-8">
              {col1Projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="50vw"
                    />
                  </div>
                  <div className="flex justify-between items-baseline mt-2.5 sm:mt-3 text-[#786f66]">
                    <span className="font-mono text-xs">{project.id}</span>
                    <span className="text-xs capitalize font-normal">
                      {project.category.charAt(0) + project.category.slice(1).toLowerCase()}
                    </span>
                  </div>
                  <h3 className="font-bodoni font-normal text-base sm:text-lg uppercase tracking-wider text-[#1c1815] mt-1 leading-snug">
                    {project.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Column 2 (Staggered offset down ~80px) */}
            <div className="flex flex-col gap-6 sm:gap-8 pt-14 sm:pt-20">
              {col2Projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="50vw"
                    />
                  </div>
                  <div className="flex justify-between items-baseline mt-2.5 sm:mt-3 text-[#786f66]">
                    <span className="font-mono text-xs">{project.id}</span>
                    <span className="text-xs capitalize font-normal">
                      {project.category.charAt(0) + project.category.slice(1).toLowerCase()}
                    </span>
                  </div>
                  <h3 className="font-bodoni font-normal text-base sm:text-lg uppercase tracking-wider text-[#1c1815] mt-1 leading-snug">
                    {project.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop 4-column layout (Locked) */}
          <motion.div
            layout
            className="hidden lg:grid lg:grid-cols-4 gap-8 items-start"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`group cursor-pointer flex flex-col transition-transform duration-500 ${
                    project.offset ? "lg:mt-10 xl:mt-12" : ""
                  }`}
                >
                  <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="25vw"
                    />
                  </div>

                  <div className="flex justify-between items-baseline mt-4">
                    <h3 className="font-bodoni font-medium text-lg uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono font-medium text-[#4a423b]">
                      {project.id}
                    </span>
                  </div>
                  <p className="text-xs text-[#786f66] font-normal mt-0.5">
                    {project.location}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#1a1614] max-w-3xl w-full p-5 sm:p-8 md:p-12 relative shadow-2xl max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-2xl sm:text-3xl font-light text-[#5c5248] hover:text-black leading-none"
                aria-label="Close"
              >
                &times;
              </button>

              <div className="relative aspect-[16/10] w-full mb-4 sm:mb-6 overflow-hidden">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-bodoni font-semibold text-xl sm:text-2xl md:text-3xl uppercase tracking-wider">
                  {selectedProject.title}
                </h3>
                <span className="text-xs sm:text-sm font-mono font-semibold text-[#38302a]">
                  {selectedProject.id} / 08
                </span>
              </div>
              <p className="text-xs font-medium text-[#423932] mb-3 sm:mb-4">
                {selectedProject.location}
              </p>
              <p className="text-xs sm:text-sm text-[#2e2621] font-normal leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <Link
                href="/contact"
                className="editorial-link font-semibold text-[#1a1614] pb-1 border-b border-[#1a1614] text-xs sm:text-sm"
              >
                <span>INQUIRE ABOUT THIS PROJECT</span>
                <span className="ml-4 sm:ml-8">&rarr;</span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* START A PROJECT: HAVE A PROJECT IN MIND? */}
      <section className="w-full bg-white py-16 sm:py-28 md:py-40 border-t border-[#e8e2d8] px-6 md:px-16 text-center">
        <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] font-semibold block mb-3 sm:mb-4">
          START A PROJECT
        </span>
        <h2 className="font-bodoni text-4xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.95] uppercase text-[#1a1614] mb-6 sm:mb-8">
          HAVE A PROJECT
          <br />
          IN{" "}
          <span className="swash text-5xl sm:text-8xl lg:text-9xl leading-none mr-1.5 sm:mr-2">
            M
          </span>
          IND?
        </h2>
        <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal max-w-md mx-auto mb-8 sm:mb-10">
          Tell us about your space and your plans. We'll guide you through the
          next steps with care and intention.
        </p>
        <Link
          href="/contact"
          className="editorial-link font-semibold text-[#1a1614] pb-1.5 border-b border-[#1a1614] hover:text-[#5c5248] text-xs sm:text-sm"
        >
          <span>GET IN TOUCH</span>
          <span className="ml-4 sm:ml-8">&rarr;</span>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
