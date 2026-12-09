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
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";

type FaqCategory =
  | "ALL"
  | "TURNKEY & TIMELINE"
  | "FENESTRATION & GLAZING"
  | "FURNITURE & DOORS"
  | "STUDIO & PROCESS";

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "ALL">;
  q: string;
  a: string;
  keywords: string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "01",
    category: "TURNKEY & TIMELINE",
    q: "WHAT MAKES VOOMET DESIGN A TURNKEY INTERIOR DESIGN STUDIO?",
    a: "Established in 2010 in Bangalore, Voomet Design handles architecture interiors, space planning, 3D visualization, civil execution, custom furniture fabrication, fenestration installation, soft styling, and snag-free final handover through a single in-house team — eliminating multi-vendor handoffs.",
    keywords: ["Turnkey Interiors", "Bangalore Studio", "Est. 2010", "Single Team"],
  },
  {
    id: "02",
    category: "TURNKEY & TIMELINE",
    q: "HOW ARE RESIDENTIAL INTERIORS COMPLETED IN AROUND 45 DAYS?",
    a: "Once design layouts, 3D visuals, and material palettes are finalized, our Bangalore factory pre-fabricates custom wardrobes, kitchen units, millwork, and doors in parallel with on-site civil, electrical, painting, and fenestration work. Paired with express 60-minute material sourcing via IntriHub, standard residential turnkey projects typically finish in around 45 days.",
    keywords: ["45-Day Turnkey Delivery", "Residential Interiors", "Parallel Execution"],
  },
  {
    id: "03",
    category: "TURNKEY & TIMELINE",
    q: "WHICH SECTORS DO YOU DESIGN AND BUILD ACROSS?",
    a: "We specialize across four priority sectors: 01 Hospitality (hotels, boutique resorts, executive suites, and dining lounges), 02 Residential (luxury apartments and private villas), 03 Education (learning campuses, classrooms, and studios), and 04 Commercial (corporate headquarters, acoustic cabins, retail, and workspaces).",
    keywords: ["Hospitality", "Residential", "Education", "Commercial Interiors"],
  },
  {
    id: "04",
    category: "FENESTRATION & GLAZING",
    q: "WHAT IS THE DIFFERENCE BETWEEN ALUMINIUM SYSTEMS AND UPVC SYSTEMS?",
    a: "Aluminium Systems feature ultra-slim architectural frames ideal for large-span floor-to-ceiling sliding doors, balconies, and modern façades requiring high structural wind-load strength. uPVC Systems offer superior multi-chamber thermal insulation and acoustic noise reduction, ideal for bedrooms, urban apartments, and energy-efficient windows. Both are engineered alongside associate partner Altech Enterprises.",
    keywords: ["Aluminium System", "uPVC System", "Altech Enterprises", "Acoustic Windows"],
  },
  {
    id: "05",
    category: "FENESTRATION & GLAZING",
    q: "DO YOU PROVIDE STRUCTURAL FAÇADE GLAZING AND CURTAIN WALLS?",
    a: "Yes. Working jointly with Altech Enterprises, we design, engineer, and install architectural Façade Glazing, curtain walls, skylights, and patio enclosures. Because fenestration is planned alongside interiors from day one, natural daylight, solar heat control, and window trims integrate cleanly with interior ceilings and walls.",
    keywords: ["Façade Glazing", "Curtain Walls", "Daylight Control", "Skylights"],
  },
  {
    id: "06",
    category: "FURNITURE & DOORS",
    q: "DO YOU MANUFACTURE CUSTOM FURNITURE AND DOORS IN-HOUSE?",
    a: "Yes. Every piece of custom furniture — including fluted wall panelling, upholstered beds, modular wardrobes, TV consoles, dining tables, bar counters, hospitality joinery, and solid wood, veneer, or flush doors — is custom-built to exact room dimensions with factory-grade finishing.",
    keywords: ["Custom Furniture", "Veneer & Flush Doors", "Millwork", "Wardrobes"],
  },
  {
    id: "07",
    category: "FURNITURE & DOORS",
    q: "CAN WE COMMISSION ONLY DOORS, FENESTRATION, OR CUSTOM FURNITURE?",
    a: "Yes. While most clients engage us for full turnkey interior execution, you can also book standalone consultations for Aluminium Systems, uPVC Systems, Façade Glazing, bespoke furniture batches, or main and interior flush doors through our Services page.",
    keywords: ["Standalone Fenestration", "Custom Doors", "Furniture Manufacturing"],
  },
  {
    id: "08",
    category: "STUDIO & PROCESS",
    q: "HOW DO YOU SOURCE ORIGINAL INTERIOR AND CONSTRUCTION MATERIALS?",
    a: "For tiles, engineered stone, BWP plywood, decorative laminates, fluted panels, architectural hardware, paints, and MEP utilities, our execution teams source unique, modern, and 100% original materials via IntriHub — delivered directly to active Bangalore sites in under 60 minutes without middleman markups.",
    keywords: ["IntriHub", "60-Minute Delivery", "Original Materials", "Site Logistics"],
  },
  {
    id: "09",
    category: "STUDIO & PROCESS",
    q: "DO YOU WORK ONLY IN BANGALORE OR ACROSS INDIA?",
    a: "Our design studio and manufacturing hub are based in Yelahanka Hobli, Bangalore (5th Floor, Affinity Akash, Avalahalli Village). Residential and turnkey projects operate primarily across Bengaluru, while Hospitality, Commercial, Education, and Façade projects are executed across Karnataka and pan-India for leading brands.",
    keywords: ["Bangalore", "Yelahanka Hobli", "Pan-India Hospitality & Commercial"],
  },
  {
    id: "10",
    category: "STUDIO & PROCESS",
    q: "HOW DO WE START A CONSULTATION OR SITE VISIT?",
    a: "Submit your space details, sector, and required services on our Services Consultation form or Contact page, email business@voometdesign.com, or message our team directly on WhatsApp at +91 98450 14279 to schedule an initial project briefing and site assessment.",
    keywords: ["Site Visit", "Free Consultation", "Project Estimate", "WhatsApp Support"],
  },
];

const CATEGORIES: FaqCategory[] = [
  "ALL",
  "TURNKEY & TIMELINE",
  "FENESTRATION & GLAZING",
  "FURNITURE & DOORS",
  "STUDIO & PROCESS",
];

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>("ALL");
  const [openId, setOpenId] = useState<string | null>("01");

  const filteredFaqs =
    selectedCategory === "ALL"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative w-full h-[52vh] min-h-[380px] max-h-[520px] bg-[#14110f] text-white flex flex-col justify-end pb-12 sm:pb-16 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Work/projects/golden-orchid/06.jpg"
            alt="Voomet Design Frequently Asked Questions"
            fill
            priority
            className="object-cover object-center brightness-[0.42]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/95 via-[#14110f]/55 to-[#14110f]/65" />
        </div>

        <HeroGlow />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-3">
            FAQ &middot; TURNKEY INTERIORS &amp; FENESTRATION
          </span>
          <h1 className="font-bodoni font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] tracking-tight leading-[1.0] uppercase text-white mb-4">
            <span className="swash text-[1.12em] leading-none inline-block mr-1.5">
              F
            </span>
            REQUENTLY ASKED
            <br />
            QUESTIONS
          </h1>
          <p className="text-xs sm:text-[13px] text-[#ded7ce] max-w-xl leading-relaxed">
            Detailed answers on our 45-day turnkey residential delivery,
            hospitality &amp; commercial interiors, Aluminium &amp; uPVC systems,
            fa&ccedil;ade glazing, custom furniture, doors, and Bangalore execution process.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="w-full bg-[#faf8f5] border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 py-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 sm:gap-8 text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase overflow-x-auto scrollbar-none pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`pb-2 border-b whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? "text-[#1c1815] border-[#1c1815] font-semibold"
                      : "text-[#786f66] border-transparent hover:text-[#1c1815]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <span className="text-xs font-mono text-[#786f66]">
              {filteredFaqs.length < 10
                ? `0${filteredFaqs.length}`
                : filteredFaqs.length}{" "}
              topics
            </span>
          </div>
        </div>
      </section>

      {/* ACCORDION LIST */}
      <section className="w-full bg-white py-14 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-14 xl:px-16 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1200px] mx-auto divide-y divide-[#e8e2d8] border-t border-b border-[#e8e2d8]">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-7 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-start justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="text-xs font-mono font-semibold text-[#786f66] shrink-0">
                      {faq.id}
                    </span>
                    <div>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#8e8170] block mb-1.5">
                        {faq.category}
                      </span>
                      <h2 className="font-bodoni font-normal text-xl sm:text-2xl lg:text-[1.7rem] uppercase tracking-wide text-[#1c1815] group-hover:text-[#5c5248] transition-colors">
                        {faq.q}
                      </h2>
                    </div>
                  </div>
                  <span
                    className={`text-xl shrink-0 transition-transform duration-300 mt-1 ${
                      isOpen ? "rotate-90 text-[#1c1815]" : "text-[#786f66]"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-8 sm:pl-11 pt-4 space-y-4">
                        <p className="text-xs sm:text-[14px] text-[#3a332d] leading-relaxed max-w-3xl">
                          {faq.a}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {faq.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="text-[10px] tracking-[0.14em] uppercase px-3 py-1 bg-[#faf8f5] border border-[#e8e2d8] text-[#61574d]"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Cross-navigation & CTA */}
        <div className="w-full max-w-[1200px] mx-auto mt-14 sm:mt-16 pt-10 border-t border-[#e8e2d8] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#786f66] font-semibold block mb-1.5">
              STILL HAVE QUESTIONS?
            </span>
            <p className="text-xs sm:text-[13px] text-[#4a423b]">
              Explore our services consultation form or review our Privacy Policy &amp; Terms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/services#service-inquiry"
              className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1.5 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
            >
              <span>REQUEST CONSULTATION</span>
              <span className="ml-4">&rarr;</span>
            </Link>
            <Link
              href="/privacy"
              className="text-xs tracking-[0.16em] uppercase text-[#786f66] hover:text-[#1c1815] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs tracking-[0.16em] uppercase text-[#786f66] hover:text-[#1c1815] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
