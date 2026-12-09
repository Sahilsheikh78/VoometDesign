"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";

const PRIVACY_SECTIONS = [
  {
    num: "01",
    title: "INFORMATION WE COLLECT",
    keywords: ["Consultation Enquiries", "Project Floor Plans", "Contact Records"],
    content: [
      "When you submit an interior design inquiry, fenestration quote request, or newsletter subscription on Voomet Design (Bangalore), we collect only the contact and project details you voluntarily share — including your full name, phone or WhatsApp number, email address, project location or city, space sector (Hospitality, Residential, Education, or Commercial), and scope requirements.",
      "We do not sell, rent, or distribute client contact records, architectural drawings, or private residential floor plans to unrelated third parties or external marketing brokers.",
    ],
  },
  {
    num: "02",
    title: "HOW WE USE YOUR INFORMATION",
    keywords: ["Turnkey Execution", "45-Day Planning", "Custom Furniture & Doors"],
    content: [
      "Your submitted details are used strictly to prepare project estimates, schedule Bangalore studio or site visits, plan 3D architectural visuals, coordinate custom furniture, modular wardrobes, and veneer or flush door manufacturing, and manage end-to-end turnkey project handover.",
      "Where Aluminium Systems, uPVC Systems, Façade Glazing, or express under-60-minute building material procurement is part of your project scope, relevant site dimensions and technical specifications may be shared on a confidential need-to-know basis with associate partner Altech Enterprises or logistics partner IntriHub solely to fulfill your project.",
    ],
  },
  {
    num: "03",
    title: "ARCHITECTURAL DRAWINGS & SITE MEDIA",
    keywords: ["3D Visuals", "Client Confidentiality", "Site Photography"],
    content: [
      "All floor plans, MEP drawings, residential layouts, and commercial workspace schematics shared with our team are treated as confidential client records.",
      "Completed interior or fenestration photography is featured in the Voomet Design portfolio or studio journal only after project handover and with appropriate respect for residential privacy and corporate confidentiality.",
    ],
  },
  {
    num: "04",
    title: "DATA STORAGE, SECURITY & COOKIES",
    keywords: ["Secure Communication", "Browser Storage", "Zero Ad Tracking"],
    content: [
      "We maintain administrative and technical safeguards across our studio communication channels (website inquiry forms, WhatsApp Business, and studio email) to protect client information from unauthorized access.",
      "This website uses lightweight browser capabilities required solely for responsive navigation, portfolio gallery filtering, and smooth hero transitions — without intrusive third-party advertising cookies.",
    ],
  },
  {
    num: "05",
    title: "YOUR RIGHTS & STUDIO GRIEVANCE CONTACT",
    keywords: ["Bangalore Studio", "Data Access & Deletion", "Voomet Design"],
    content: [
      "Under applicable Indian data protection principles, you may request access to, updates to, or permanent deletion of your submitted inquiry details at any time by writing to our team.",
      "Voomet Design (Est. 2010) — 5th Floor, Affinity Akash, Avalahalli Village, Yelahanka Hobli, Bangalore – 560064 | Email: business@voometdesign.com | Phone / WhatsApp: +91 98450 14279.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO BANNER */}
      <section className="relative w-full h-[48vh] min-h-[360px] max-h-[480px] bg-[#14110f] text-white flex flex-col justify-end pb-12 sm:pb-16 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Work/projects/rosetta-hotel/01.jpg"
            alt="Voomet Design Privacy Policy"
            fill
            priority
            className="object-cover object-center brightness-[0.38]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/95 via-[#14110f]/55 to-[#14110f]/70" />
        </div>

        <HeroGlow />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-3">
            LEGAL &middot; BANGALORE STUDIO POLICY &middot; 2026
          </span>
          <h1 className="font-bodoni font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[4.4rem] tracking-tight leading-[1.0] uppercase text-white mb-3">
            <span className="swash text-[1.12em] leading-none inline-block mr-1.5">
              P
            </span>
            RIVACY POLICY
          </h1>
          <p className="text-xs sm:text-[13px] text-[#ded7ce] max-w-xl leading-relaxed">
            How Voomet Design safeguards residential, hospitality, education,
            and commercial client inquiries, architectural plans, and fenestration project records.
          </p>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="w-full bg-white py-16 sm:py-24 px-6 sm:px-10 lg:px-14 xl:px-16 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-[#e8e2d8]">
            <div className="lg:col-span-4">
              <span className="text-[11px] tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-2">
                OVERVIEW
              </span>
              <h2 className="font-bodoni text-2xl sm:text-3xl uppercase text-[#1c1815]">
                VOOMET DESIGN PRIVACY COMMITMENT
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-[14px] text-[#3a332d] leading-relaxed">
                Voomet Design is a Bangalore-based turnkey interior design and
                fenestration studio (established in 2010) delivering residential,
                hospitality, education, and commercial interiors along with
                custom furniture, architectural doors, Aluminium Systems, uPVC
                Systems, and Fa&ccedil;ade Glazing. This Privacy Policy governs all
                client inquiries, drawings, and project consultations shared with us.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#e8e2d8]">
            {PRIVACY_SECTIONS.map((sec) => (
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
                href="/terms"
                className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
              >
                <span>TERMS &amp; CONDITIONS</span>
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
