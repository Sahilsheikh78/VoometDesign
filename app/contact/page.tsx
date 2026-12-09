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
import HeroSlideshow, { HeroSlideImage } from "@/components/HeroSlideshow";

const CONTACT_HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/Work/projects/raghu-hospitality/01.jpg",
    alt: "Contact Voomet Design",
  },
  {
    src: "/Work/projects/rosetta-option/03.jpg",
    alt: "Voomet Design Warm Architectural Suite",
  },
  {
    src: "/Work/projects/golden-orchid/06.jpg",
    alt: "Voomet Design Bay Lounge Interiors",
  },
  {
    src: "/Work/projects/rosetta-hotel/05.jpg",
    alt: "Voomet Design Custom Millwork",
  },
];

export default function ContactPage() {
  const [selectedType, setSelectedType] = useState<string>("Hospitality");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "HOW LONG DOES A RESIDENTIAL PROJECT TAKE?",
      a: "Residential turnkey projects are typically completed in around 45 days, managed end-to-end by a single Voomet Design team from design through handover.",
    },
    {
      q: "DO YOU HANDLE DESIGN AND EXECUTION?",
      a: "Yes. Established in 2010, our team manages architecture interiors, custom furniture manufacturing, and site supervision under one roof.",
    },
    {
      q: "WHICH SECTORS DO YOU WORK ON?",
      a: "We deliver turnkey solutions across Hospitality, Residential, Education, and Commercial spaces across Bangalore and pan-India.",
    },
    {
      q: "DO YOU OFFER ALUMINIUM, UPVC & FAÇADE GLAZING?",
      a: "Yes. Together with associate company Altech Enterprises, we engineer Aluminium Systems, uPVC Systems, and Façade Glazing planned directly with your interiors.",
    },
  ];

  const projectTypes = [
    "Hospitality",
    "Residential",
    "Education",
    "Commercial",
    "Aluminium / uPVC / Façade",
    "Custom Furniture",
  ];

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen min-h-[600px] max-h-[960px] bg-[#1a1410] text-white flex flex-col justify-end pb-14 sm:pb-16 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <HeroSlideshow
            images={CONTACT_HERO_IMAGES}
            imageClassName="brightness-[0.52] contrast-[1.04]"
          />
          <div className="absolute inset-0 z-10 pointer-events-none bg-[#140f0c]/45" />
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#140f0c]/85 via-transparent to-[#140f0c]/45" />
        </div>

        <HeroGlow />

        <div className="relative z-10 w-full max-w-[1720px] mx-auto flex flex-col justify-end">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-4 sm:mb-6 drop-shadow-sm">
            CONTACT US
          </span>
          <h1 className="font-bodoni font-normal text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.4rem] tracking-tight leading-[0.95] text-white uppercase drop-shadow-sm">
            <span className="block">GET IN</span>
            <span className="inline-flex items-baseline mt-2 sm:mt-3">
              <span className="swash text-[1.12em] leading-none inline-block mr-2 sm:mr-3">
                T
              </span>
              <span>OUCH.</span>
            </span>
          </h1>
          <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[380px] font-normal leading-relaxed mt-6 sm:mt-8 drop-shadow-sm">
            Tell us about your interior, custom furniture, or Aluminium, uPVC
            &amp; Fa&ccedil;ade Glazing project. Our Bangalore studio handles every
            step from design to execution.
          </p>
        </div>
      </section>

      {/* START A PROJECT: FORM & STUDIO INFO */}
      <section className="w-full bg-white py-20 sm:py-28 lg:py-32 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-8">
            START A PROJECT
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left Column: Title & Table lines */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-12">
              <div>
                <h2 className="font-bodoni font-normal text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] uppercase text-[#1c1815] mb-6">
                  TELL US ABOUT
                  <br />
                  YOUR SPACE
                </h2>
                <p className="text-xs sm:text-[13px] text-[#5a524a] font-normal leading-relaxed max-w-sm">
                  Share a few details and our team will get back to you to talk
                  through scope, timeline and next steps.
                </p>
              </div>

              {/* Table */}
              <div className="border-t border-[#e8e2d8] divide-y divide-[#e8e2d8] text-xs">
                <div className="py-5 flex justify-between items-baseline gap-6">
                  <span className="text-[#786f66] font-medium uppercase tracking-wider shrink-0">Studio</span>
                  <span className="text-[#1c1815] font-medium uppercase tracking-wider text-right leading-relaxed max-w-[280px] sm:max-w-xs">
                    5th Floor, Affinity Akash, Avalahalli Village, Yelahanka Hobli, Bangalore - 560064.
                  </span>
                </div>
                <div className="py-5 flex justify-between items-baseline gap-6">
                  <span className="text-[#786f66] font-medium uppercase tracking-wider shrink-0">Email</span>
                  <a
                    href="mailto:business@voometdesign.com"
                    className="text-[#1c1815] font-medium uppercase tracking-wider hover:underline text-right break-all sm:break-normal"
                  >
                    BUSINESS@VOOMETDESIGN.COM
                  </a>
                </div>
                <div className="py-5 flex justify-between items-baseline gap-6">
                  <span className="text-[#786f66] font-medium uppercase tracking-wider shrink-0">Phone</span>
                  <a
                    href="https://wa.me/919845014279"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1c1815] font-medium uppercase tracking-wider hover:underline text-right"
                  >
                    +91 98450 14279
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              {formSubmitted ? (
                <div className="p-10 bg-[#f5f2eb] border border-[#e8e2d8] text-center">
                  <h3 className="font-bodoni font-normal text-3xl uppercase mb-3">
                    INQUIRY RECEIVED
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal max-w-md mx-auto">
                    Thank you for reaching out to Voomet Design. We will be in
                    touch shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-8 sm:space-y-10"
                >
                  <div className="border-b border-[#1c1815]/40 pb-2">
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                    <div className="border-b border-[#1c1815]/40 pb-2">
                      <input
                        type="tel"
                        placeholder="Phone"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                    <div className="border-b border-[#1c1815]/40 pb-2">
                      <input
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Project type pills */}
                  <div>
                    <label className="text-xs text-[#786f66] font-medium block mb-3 uppercase tracking-wider">
                      Project type
                    </label>
                    <div className="flex flex-wrap gap-2.5 sm:gap-3">
                      {projectTypes.map((type) => (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setSelectedType(type)}
                          className={`text-xs px-5 py-2 rounded-full border transition-all font-medium ${selectedType === type
                              ? "bg-[#1c1815] text-white border-[#1c1815]"
                              : "bg-transparent text-[#4a423b] border-[#cfc4b6] hover:border-[#1c1815]"
                            }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message box */}
                  <div className="border border-[#1c1815]/30 p-4">
                    <textarea
                      rows={5}
                      required
                      placeholder="Message"
                      className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Submit Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] pb-2 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
                    >
                      <span>SEND REQUEST</span>
                      <span className="ml-8">&rarr;</span>
                    </button>

                    <span className="text-[11px] text-[#786f66] font-normal italic">
                      We'll get back to you soon.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* REACH US (Dark Section) */}
      <section className="relative w-full bg-[#1c1714] text-white py-24 sm:py-32 lg:py-36 px-6 sm:px-10 lg:px-12 xl:px-16 overflow-hidden border-b border-white/10">
        {/* Background architectural overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Work/projects/rosetta-hotel/05.jpg"
            alt="Architectural Backdrop"
            fill
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-[#140f0c]/85" />
        </div>

        <div className="w-full max-w-[1720px] mx-auto relative z-10">
          <div className="mb-12 sm:mb-16">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-4">
              REACH US
            </span>
            <h2 className="font-bodoni font-normal text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white">
              PREFER TO TALK?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: Email */}
            <div className="bg-white text-[#1c1815] p-8 sm:p-10 flex flex-col justify-between min-h-[260px] shadow-sm group">
              <div>
                <span className="text-xs text-[#786f66] font-medium block mb-6">Email</span>
                <h3 className="font-bodoni font-medium text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-2 break-all sm:break-normal">
                  BUSINESS@VOOMETDESIGN.COM
                </h3>
                <p className="text-xs text-[#5a524a] font-normal">
                  Write to us about your project.
                </p>
              </div>
              <a
                href="mailto:business@voometdesign.com"
                className="text-lg text-[#1c1815] group-hover:text-black group-hover:translate-x-1 transition-all inline-block mt-6"
              >
                &rarr;
              </a>
            </div>

            {/* Card 2: Call */}
            <div className="bg-white text-[#1c1815] p-8 sm:p-10 flex flex-col justify-between min-h-[260px] shadow-sm group">
              <div>
                <span className="text-xs text-[#786f66] font-medium block mb-6">Call / WhatsApp</span>
                <h3 className="font-bodoni font-medium text-lg sm:text-xl uppercase tracking-wider mb-2">
                  +91 98450 14279
                </h3>
                <p className="text-xs text-[#5a524a] font-normal">
                  Speak with our team directly.
                </p>
              </div>
              <a
                href="https://wa.me/919845014279"
                target="_blank"
                rel="noreferrer"
                className="text-lg text-[#1c1815] group-hover:text-black group-hover:translate-x-1 transition-all inline-block mt-6"
              >
                &rarr;
              </a>
            </div>

            {/* Card 3: Visit */}
            <div className="bg-white text-[#1c1815] p-8 sm:p-10 flex flex-col justify-between min-h-[260px] shadow-sm group">
              <div>
                <span className="text-xs text-[#786f66] font-medium block mb-6">Visit</span>
                <h3 className="font-bodoni font-medium text-base sm:text-lg lg:text-xl uppercase tracking-wider mb-2 leading-snug">
                  5TH FLOOR, AFFINITY AKASH
                </h3>
                <p className="text-xs text-[#5a524a] font-normal leading-relaxed">
                  Avalahalli Village, Yelahanka Hobli, Bangalore - 560064.
                </p>
              </div>
              <span className="text-lg text-[#1c1815] group-hover:text-black group-hover:translate-x-1 transition-all inline-block mt-6">
                &rarr;
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="w-full bg-white py-20 sm:py-28 lg:py-32 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-4">
              FAQ
            </span>
            <h2 className="font-bodoni font-normal text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] uppercase text-[#1c1815] mb-6">
              <span className="inline-flex items-baseline">
                <span className="swash text-[1.12em] leading-none inline-block mr-2 sm:mr-3">
                  G
                </span>
                <span>OOD TO</span>
              </span>
              <br />
              <span className="block mt-2 sm:mt-3">KNOW</span>
            </h2>
            <Link
              href="/faq"
              className="editorial-link text-xs tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors inline-flex items-center"
            >
              <span>VIEW ALL FAQS</span>
              <span className="ml-4">&rarr;</span>
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#e8e2d8] border-t border-b border-[#e8e2d8]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="py-7 sm:py-8">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex justify-between items-center text-left group"
                  >
                    <span className="font-bodoni font-normal text-xl sm:text-2xl uppercase tracking-wider text-[#1c1815] group-hover:text-[#5c5248] transition-colors pr-6">
                      {faq.q}
                    </span>
                    <span
                      className={`text-xl transition-transform duration-300 ${isOpen ? "rotate-90 text-[#1c1815]" : "text-[#786f66]"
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
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pt-4"
                      >
                        <p className="text-xs sm:text-[13px] text-[#5a524a] font-normal leading-relaxed max-w-2xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
