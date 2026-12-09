"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";
import HeroSlideshow, { HeroSlideImage } from "@/components/HeroSlideshow";
import { portfolioProjects, ProjectItem } from "@/data/portfolioProjects";

const PORTFOLIO_HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/Work/commercial/11.webp",
    alt: "Voomet Design Commercial Interiors",
  },
  {
    src: "/Work/projects/sapphire-hotel-suite/01.jpg",
    alt: "Voomet Design Hospitality Suites",
  },
  {
    src: "/Work/resedential/r11.webp",
    alt: "Voomet Design Residential Interiors",
  },
  {
    src: "/Work/education/e1.webp",
    alt: "Voomet Design Education Campuses",
  },
];

const INITIAL_VISIBLE = 16;
const LOAD_MORE_STEP = 16;

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleFilterChange = (val: string) => {
    setSelectedFilter(val);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveGalleryIndex(0);
  };

  const activeGallery = selectedProject
    ? selectedProject.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : [selectedProject.image]
    : [];

  const counts = {
    ALL: portfolioProjects.length,
    HOTELS: portfolioProjects.filter((p) => p.category === "HOTELS").length,
    RESIDENTIAL: portfolioProjects.filter((p) => p.category === "RESIDENTIAL").length,
    COMMERCIAL: portfolioProjects.filter((p) => p.category === "COMMERCIAL").length,
    EDUCATION: portfolioProjects.filter((p) => p.category === "EDUCATION").length,
  };

  const filteredProjects =
    selectedFilter === "ALL"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedFilter);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const col1Projects = visibleProjects.filter((_, idx) => idx % 2 === 0);
  const col2Projects = visibleProjects.filter((_, idx) => idx % 2 === 1);

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handleModalPrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    openProject(filteredProjects[prevIdx]);
  };

  const handleModalNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    openProject(filteredProjects[nextIdx]);
  };

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen h-[100dvh] min-h-[580px] max-h-[960px] bg-[#14110f] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 lg:justify-end lg:pt-0 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        {/* Background Real Studio Project Slideshow */}
        <div className="absolute inset-0 z-0">
          <HeroSlideshow
            images={PORTFOLIO_HERO_IMAGES}
            imageClassName="brightness-[0.42] contrast-[1.08]"
          />
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#14110f]/90 via-[#14110f]/35 to-[#14110f]/60" />
        </div>

        <HeroGlow />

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
            <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[360px] font-normal leading-relaxed drop-shadow-sm md:text-right">
              Turnkey interiors, custom furniture, and fenestration across
              hospitality, residential, education, and commercial spaces — crafted
              in Bangalore since 2010.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER TABS (Matching exact mobile mockup with Showing all and 08 projects on top) */}
      <section className="w-full bg-white border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto pt-8 sm:pt-16 pb-4 sm:pb-6 px-6 sm:px-10 lg:px-12 xl:px-16">
          {/* Top Info Row matching Figma: Showing all | total projects */}
          <div className="flex items-center justify-between text-xs text-[#786f66] font-normal mb-4 sm:mb-6">
            <span>
              {selectedFilter === "ALL"
                ? "Showing all"
                : selectedFilter === "HOTELS"
                ? "Showing hospitality"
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
              { label: `ALL (${counts.ALL})`, val: "ALL" },
              { label: `HOSPITALITY (${counts.HOTELS})`, val: "HOTELS" },
              { label: `RESIDENTIAL (${counts.RESIDENTIAL})`, val: "RESIDENTIAL" },
              { label: `EDUCATION (${counts.EDUCATION})`, val: "EDUCATION" },
              { label: `COMMERCIAL (${counts.COMMERCIAL})`, val: "COMMERCIAL" },
            ].map((tab) => (
              <button
                key={tab.val}
                onClick={() => handleFilterChange(tab.val)}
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
          {/* Mobile 2-column staggered layout (renders only below lg) */}
          {!isDesktop && (
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Column 1 */}
              <div className="flex flex-col gap-6 sm:gap-8">
                {col1Projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => openProject(project)}
                    className="group cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {project.gallery && project.gallery.length > 1 && (
                        <span className="absolute bottom-2.5 left-2.5 bg-[#1c1815]/90 text-white text-[9px] tracking-[0.18em] uppercase font-medium px-2.5 py-1">
                          {project.gallery.length} Photos
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between items-baseline mt-2.5 sm:mt-3 text-[#786f66]">
                      <span className="font-mono text-xs">{project.id}</span>
                      <span className="text-xs capitalize font-normal">
                        {project.category === "HOTELS"
                          ? "Hospitality"
                          : project.category.charAt(0) + project.category.slice(1).toLowerCase()}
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
                    onClick={() => openProject(project)}
                    className="group cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {project.gallery && project.gallery.length > 1 && (
                        <span className="absolute bottom-2.5 left-2.5 bg-[#1c1815]/90 text-white text-[9px] tracking-[0.18em] uppercase font-medium px-2.5 py-1">
                          {project.gallery.length} Photos
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between items-baseline mt-2.5 sm:mt-3 text-[#786f66]">
                      <span className="font-mono text-xs">{project.id}</span>
                      <span className="text-xs capitalize font-normal">
                        {project.category === "HOTELS"
                          ? "Hospitality"
                          : project.category.charAt(0) + project.category.slice(1).toLowerCase()}
                      </span>
                    </div>
                    <h3 className="font-bodoni font-normal text-base sm:text-lg uppercase tracking-wider text-[#1c1815] mt-1 leading-snug">
                      {project.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Desktop 4-column layout (renders only at lg+) */}
          {isDesktop && (
            <div className="grid grid-cols-4 gap-8 items-start">
              {visibleProjects.map((project, index) => (
                <div
                  key={project.id}
                  onClick={() => openProject(project)}
                  className={`group cursor-pointer flex flex-col ${
                    index % 2 === 1 ? "lg:mt-10 xl:mt-12" : ""
                  }`}
                >
                  <div className="relative aspect-[0.74] overflow-hidden bg-[#f5f2eb] shadow-sm">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {project.gallery && project.gallery.length > 1 && (
                      <span className="absolute bottom-3 left-3 bg-[#1c1815]/90 text-white text-[10px] tracking-[0.18em] uppercase font-medium px-2.5 py-1">
                        {project.gallery.length} Photos
                      </span>
                    )}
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
                </div>
              ))}
            </div>
          )}

          {/* Progressive Load More Controls */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#e8e2d8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#786f66] font-mono">
              Showing {visibleProjects.length} of {filteredProjects.length} projects
            </span>
            {hasMore && (
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + LOAD_MORE_STEP, filteredProjects.length)
                    )
                  }
                  className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1.5 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors inline-flex items-center"
                >
                  <span>
                    LOAD MORE PROJECTS (
                    {Math.min(
                      LOAD_MORE_STEP,
                      filteredProjects.length - visibleProjects.length
                    )}
                    )
                  </span>
                  <span className="ml-4">&rarr;</span>
                </button>
              </div>
            )}
          </div>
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

              <div className="relative aspect-[16/10] w-full mb-3 sm:mb-4 overflow-hidden bg-[#f5f2eb] group">
                <img
                  src={activeGallery[activeGalleryIndex] || selectedProject.image}
                  alt={`${selectedProject.title} view ${activeGalleryIndex + 1}`}
                  className="w-full h-full object-contain"
                />
                {activeGallery.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActiveGalleryIndex(
                          (activeGalleryIndex - 1 + activeGallery.length) % activeGallery.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#1c1815] flex items-center justify-center shadow hover:bg-[#1c1815] hover:text-white transition-colors"
                      aria-label="Previous Image"
                    >
                      &larr;
                    </button>
                    <button
                      onClick={() =>
                        setActiveGalleryIndex((activeGalleryIndex + 1) % activeGallery.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#1c1815] flex items-center justify-center shadow hover:bg-[#1c1815] hover:text-white transition-colors"
                      aria-label="Next Image"
                    >
                      &rarr;
                    </button>
                    <span className="absolute bottom-3 right-3 bg-[#1c1815]/85 text-white text-[10px] font-mono px-2.5 py-1">
                      {activeGalleryIndex + 1} / {activeGallery.length}
                    </span>
                  </>
                )}
              </div>

              {/* Project Multi-Photo Thumbnails */}
              {activeGallery.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
                  {activeGallery.map((imgSrc, i) => (
                    <button
                      key={imgSrc}
                      onClick={() => setActiveGalleryIndex(i)}
                      className={`relative w-16 h-12 shrink-0 overflow-hidden border transition-all ${
                        activeGalleryIndex === i
                          ? "border-[#1c1815] ring-1 ring-[#1c1815] opacity-100"
                          : "border-[#e8e2d8] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${selectedProject.title} thumb ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-bodoni font-semibold text-xl sm:text-2xl md:text-3xl uppercase tracking-wider">
                  {selectedProject.title}
                </h3>
                <span className="text-xs sm:text-sm font-mono font-semibold text-[#38302a]">
                  {selectedIndex + 1} / {filteredProjects.length}
                </span>
              </div>
              <p className="text-xs font-medium text-[#423932] mb-3 sm:mb-4">
                {selectedProject.location}
              </p>
              <p className="text-xs sm:text-sm text-[#2e2621] font-normal leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/contact"
                  className="editorial-link font-semibold text-[#1a1614] pb-1 border-b border-[#1a1614] text-xs sm:text-sm"
                >
                  <span>INQUIRE ABOUT THIS PROJECT</span>
                  <span className="ml-4 sm:ml-8">&rarr;</span>
                </Link>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleModalPrev}
                    className="w-9 h-9 rounded-full border border-[#d0c5b7] text-[#1a1614] flex items-center justify-center hover:bg-[#1a1614] hover:text-white transition-colors"
                    aria-label="Previous Project"
                  >
                    &larr;
                  </button>
                  <button
                    onClick={handleModalNext}
                    className="w-9 h-9 rounded-full bg-[#d0c5b7] text-[#1a1614] flex items-center justify-center hover:bg-[#1a1614] hover:text-white transition-colors"
                    aria-label="Next Project"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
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
          Planning a hospitality, residential, education, or commercial space?
          Talk to our Bangalore team about turnkey interiors, custom furniture,
          or fenestration systems.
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
