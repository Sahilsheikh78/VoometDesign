"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "SCOPE OF TURNKEY & FENESTRATION SERVICES",
    keywords: ["Turnkey Interiors", "4 Sectors", "Custom Furniture & Doors"],
    content: [
      "Voomet Design (established in 2010, Bangalore) offers end-to-end turnkey interior architecture, civil execution, custom furniture, bespoke veneer & flush doors, modular wardrobes, and architectural fenestration solutions across Hospitality, Residential, Education, and Commercial projects.",
      "Website descriptions, project galleries, and indicative residential completion estimates (around 45 days for standard residential turnkey execution) are provided for general reference. Formal project scope, BOQ deliverables, material brands, and milestone schedules are governed strictly by the mutually executed agreement or work order.",
    ],
  },
  {
    num: "02",
    title: "CONSULTATIONS, 45-DAY DELIVERY & SITE READINESS",
    keywords: ["45-Day Residential Delivery", "Single-Team Execution", "Milestone Approvals"],
    content: [
      "Turnkey delivery timelines commence once final layout drawings, 3D renders, material finish sign-offs, clear site handover, and agreed mobilization payments are completed.",
      "Post-approval design revisions, civil structural alterations, building association work-hour restrictions, or delays in third-party utility permissions may adjust the completion calendar with written client acknowledgment.",
    ],
  },
  {
    num: "03",
    title: "ALUMINIUM, UPVC, FAÇADE GLAZING & MATERIALS",
    keywords: ["Aluminium System", "uPVC System", "Façade Glazing", "Altech Enterprises"],
    content: [
      "Aluminium Systems, uPVC Systems, curtain walls, skylights, and architectural Façade Glazing executed in collaboration with associate partner Altech Enterprises follow approved structural glazing tolerances, acoustic/thermal specifications, and manufacturer hardware warranties.",
      "Natural materials including timber veneers, granite, marble, linen textiles, and custom upholstery carry organic grain and colour variations characteristic of authentic craftsmanship. Building and finishing materials procured via express partners such as IntriHub remain covered under standard manufacturer quality assurance.",
    ],
  },
  {
    num: "04",
    title: "INTELLECTUAL PROPERTY & DEVELOPER RIGHTS",
    keywords: ["3D Renders", "Working Drawings", "Sahil Sheikh · UI & Code Rights"],
    content: [
      "All conceptual moodboards, architectural working drawings, MEP layouts, custom furniture joinery details, project renders, photography, and editorial notes published on Voomet Design remain the intellectual property of Voomet Design unless explicitly assigned upon full commercial settlement.",
      "Website architecture, UI implementation, and codebase are designed & developed by Sahil Sheikh (Instagram: @sahil_sheikh78 | Developer WhatsApp: +91 9264920211). Unauthorized scraping, commercial reproduction, or redistribution of project visuals, source code, or brand assets from this website is strictly prohibited.",
    ],
  },
  {
    num: "05",
    title: "WARRANTIES, LIABILITY & BENGALURU JURISDICTION",
    keywords: ["Post-Handover Support", "Bengaluru Jurisdiction", "Workmanship"],
    content: [
      "Every completed project undergoes a snag-free inspection and walkthrough prior to handover, supported by post-handover workmanship care as detailed in the client contract.",
      "Voomet Design shall not be held liable for indirect delays resulting from force majeure events, third-party client vendors, or statutory approvals. These Terms & Conditions are governed by the laws of India, with exclusive jurisdiction in the courts of Bengaluru, Karnataka.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative w-full h-[48vh] min-h-[360px] max-h-[480px] bg-[#14110f] text-white flex flex-col justify-end pb-12 sm:pb-16 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Work/projects/raghu-hotel/01.jpg"
            alt="Voomet Design Terms and Conditions"
            fill
            priority
            className="object-cover object-center brightness-[0.38]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/95 via-[#14110f]/55 to-[#14110f]/70" />
        </div>

        <HeroGlow />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-3">
            LEGAL &middot; ENGAGEMENT TERMS &middot; 2026
          </span>
          <h1 className="font-bodoni font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[4.4rem] tracking-tight leading-[1.0] uppercase text-white mb-3">
            <span className="swash text-[1.12em] leading-none inline-block mr-1.5">
              T
            </span>
            ERMS &amp; CONDITIONS
          </h1>
          <p className="text-xs sm:text-[13px] text-[#ded7ce] max-w-xl leading-relaxed">
            Engagement guidelines for Voomet Design turnkey interiors, custom
            furniture &amp; doors, and Aluminium, uPVC &amp; Fa&ccedil;ade Glazing projects.
          </p>
        </div>
      </section>

      {/* TERMS CONTENT */}
      <section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-10 lg:px-14 xl:px-16 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-[#e8e2d8]">
            <div className="lg:col-span-4">
              <span className="text-[11px] tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2">
                TERMS OF USE
              </span>
              <h2 className="font-bodoni text-2xl sm:text-3xl uppercase text-[#1c1815]">
                STUDIO ENGAGEMENT TERMS
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-[14px] text-[#3a332d] leading-relaxed">
                By accessing the Voomet Design website, browsing our architectural
                portfolio, or requesting a consultation at our Bangalore studio,
                you agree to the terms below covering design deliverables,
                execution timelines, custom millwork, fenestration standards,
                and intellectual property.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#e8e2d8]">
            {TERMS_SECTIONS.map((sec) => (
              <div
                key={sec.num}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <span className="text-xs font-mono font-semibold text-[#786f66] block mb-2">
                    {sec.num}
                  </span>
                  <h3 className="font-bodoni text-xl sm:text-2xl uppercase tracking-wide text-[#1c1815] mb-3">
                    {sec.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {sec.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="text-[10px] tracking-[0.12em] uppercase px-2.5 py-0.5 bg-[#faf8f5] border border-[#e8e2d8] text-[#61574d]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  {sec.content.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-xs sm:text-[13px] text-[#4a423b] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-[#e8e2d8] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/privacy"
                className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
              >
                <span>PRIVACY POLICY</span>
                <span className="ml-4">&rarr;</span>
              </Link>
              <Link
                href="/faq"
                className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
              >
                <span>READ FAQS</span>
                <span className="ml-4">&rarr;</span>
              </Link>
            </div>
            <Link
              href="/contact"
              className="text-xs tracking-[0.18em] uppercase font-medium text-[#786f66] hover:text-[#1c1815] transition-colors"
            >
              Contact Studio &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
