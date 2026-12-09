"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGlow from "@/components/HeroGlow";
import HeroSlideshow, { HeroSlideImage } from "@/components/HeroSlideshow";

const SERVICES_HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/Work/projects/oak-cane-suites/04.jpg",
    alt: "Services at Voomet Design",
  },
  {
    src: "/Work/projects/rosetta-option/04.jpg",
    alt: "Aluminium & Façade Glazing Systems",
  },
  {
    src: "/Work/projects/golden-orchid/02.jpg",
    alt: "Custom Furniture & Hospitality Joinery",
  },
  {
    src: "/Work/projects/rosetta-option/06.jpg",
    alt: "Custom Wardrobes & Wooden Doors",
  },
];

interface ServiceItem {
  num: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  alt: string;
  leadTag: string;
}

const SERVICES_LIST: ServiceItem[] = [
  {
    num: "01",
    title: "RESIDENTIAL INTERIORS",
    description:
      "Turnkey apartment and villa interiors crafted for daily living — designed and delivered end-to-end by one Bangalore team in around 45 days.",
    deliverables: [
      "45-Day Turnkey Delivery",
      "Modular Kitchens & Wardrobes",
      "Living, Dining & Master Suites",
      "3D Visuals & Site Execution",
    ],
    image: "/Work/resedential/r14.webp",
    alt: "Turnkey Residential Interiors",
    leadTag: "Residential Interiors",
  },
  {
    num: "02",
    title: "HOSPITALITY INTERIORS",
    description:
      "Distinctive hotel rooms, suites, lobbies, and dining lounges balancing tactile material palettes, layered lighting, and high-traffic durability.",
    deliverables: [
      "Boutique Hotels & Suites",
      "Lobbies, Lounges & Dining",
      "Acoustic & Layered Lighting",
      "Turnkey Hospitality Fit-Outs",
    ],
    image: "/Work/projects/golden-orchid/01.jpg",
    alt: "Hospitality Suites & Interiors",
    leadTag: "Hospitality Interiors",
  },
  {
    num: "03",
    title: "COMMERCIAL & EDUCATION",
    description:
      "High-performance workplaces and inspiring learning campuses planned for acoustic comfort, spatial flow, and lasting brand presence.",
    deliverables: [
      "Corporate Offices & Workspaces",
      "Educational Campuses & Studios",
      "Space Planning & MEP Drawings",
      "Vendor & Site Coordination",
    ],
    image: "/Work/commercial/7.webp",
    alt: "Commercial & Educational Interiors",
    leadTag: "Commercial & Education",
  },
  {
    num: "04",
    title: "ALUMINIUM & UPVC SYSTEMS",
    description:
      "Precision window and door engineering with Altech Enterprises — combining slim structural sightlines with thermal and acoustic insulation.",
    deliverables: [
      "Aluminium System",
      "uPVC System",
      "Thermal & Acoustic Windows",
      "Sliding & Casement Doors",
    ],
    image: "/Work/projects/golden-orchid-suite/04.jpg",
    alt: "Aluminium & uPVC Window Systems",
    leadTag: "Aluminium System",
  },
  {
    num: "05",
    title: "FAÇADE GLAZING & ENVELOPE",
    description:
      "Architectural façade glazing, curtain walls, and expansive glass openings designed together with interior daylighting from day one.",
    deliverables: [
      "Façade Glazing",
      "Curtain Walls & Structural Glass",
      "Skylights & Terrace Enclosures",
      "Planned with Altech Enterprises",
    ],
    image: "/Work/projects/rosetta-option/04.jpg",
    alt: "Façade Glazing and Panoramic Glass Systems",
    leadTag: "Façade Glazing",
  },
  {
    num: "06",
    title: "CUSTOM FURNITURE & TURNKEY CARE",
    description:
      "Bespoke factory-crafted furniture, architectural wooden & flush doors, fluted panelling, soft styling, and single-team site supervision through a snag-free handover.",
    deliverables: [
      "Custom Furniture & Millwork",
      "Main, Veneer & Flush Doors",
      "Wall Panelling & Wardrobe Consoles",
      "Single-Team Styling & Supervision",
    ],
    image: "/Work/projects/rosetta-option/06.jpg",
    alt: "Custom Furniture, Wooden Doors and Turnkey Supervision",
    leadTag: "Custom Furniture & Doors",
  },
];

const LEAD_SERVICE_OPTIONS = [
  "Residential Interiors",
  "Hospitality Interiors",
  "Commercial & Education",
  "Aluminium System",
  "uPVC System",
  "Façade Glazing",
  "Custom Furniture & Doors",
];

const LEAD_SECTOR_OPTIONS = [
  "Hospitality",
  "Residential",
  "Education",
  "Commercial",
];

export default function ServicesPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Aluminium System",
  ]);
  const [selectedSector, setSelectedSector] = useState<string>("Residential");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((item) => item !== service)
          : prev
        : [...prev, service]
    );
  };

  const scrollToEnquiry = (presetService?: string) => {
    if (presetService) {
      setSelectedServices((prev) =>
        prev.includes(presetService) ? prev : [...prev, presetService]
      );
      setFormSubmitted(false);
    }
    const target = document.getElementById("service-inquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Voomet Design, I would like to enquire about ${selectedServices.join(", ")} (${selectedSector}). Name: ${name || "—"}, City: ${location || "—"}. ${message}`
  );

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen h-[100dvh] min-h-[580px] max-h-[960px] bg-[#1a1410] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-8 sm:pb-12 lg:justify-end lg:pt-0 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <HeroSlideshow
            images={SERVICES_HERO_IMAGES}
            imageClassName="brightness-[0.52] contrast-[1.04]"
          />
          <div className="absolute inset-0 z-10 pointer-events-none bg-[#140f0c]/45" />
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#140f0c]/85 via-transparent to-[#140f0c]/45" />
        </div>

        <HeroGlow />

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
            <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[380px] font-normal leading-relaxed drop-shadow-sm">
              End-to-end residential, hospitality, education &amp; commercial
              interiors, bespoke furniture, and Aluminium, uPVC &amp; Façade
              Glazing — by one Bangalore team.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="w-full bg-white py-24 md:py-32 px-6 md:px-16 border-b border-[#e8e2d8] space-y-24 md:space-y-32 max-w-[1400px] mx-auto">
        <div className="border-b border-[#e8e2d8] pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#38302a] font-semibold block mb-2">
              WHAT WE OFFER
            </span>
            <p className="text-xs sm:text-[13px] text-[#4a423b] max-w-xl leading-relaxed">
              Complete turnkey interior solutions, custom furniture, and
              precision Aluminium, uPVC &amp; Façade Glazing systems under one roof.
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToEnquiry()}
            className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] pb-1.5 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors self-start sm:self-auto"
          >
            <span>REQUEST A QUOTE</span>
            <span className="ml-4">&rarr;</span>
          </button>
        </div>

        {SERVICES_LIST.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <div
              key={service.num}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Text Block */}
              <div
                className={`lg:col-span-4 ${
                  isEven ? "order-1 lg:order-2" : "order-1"
                }`}
              >
                <span className="text-xs font-mono font-semibold text-[#38302a] block mb-4">
                  {service.num}
                </span>
                <h2 className="font-bodoni font-semibold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-wider mb-4">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-[13px] text-[#2e2621] font-normal leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div
                className={`lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e8e2d8] lg:pl-12 space-y-4 ${
                  isEven ? "order-2 lg:order-3" : "order-2"
                }`}
              >
                {service.deliverables.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() =>
                      scrollToEnquiry(
                        item === "Aluminium System" ||
                          item === "uPVC System" ||
                          item === "Façade Glazing"
                          ? item
                          : service.leadTag
                      )
                    }
                    className="editorial-link font-medium text-xs text-[#1a1614] w-full py-2 border-b border-[#ece6dc] cursor-pointer text-left hover:text-[#6b5d50] transition-colors"
                  >
                    <span>{item}</span>
                    <span>&rarr;</span>
                  </button>
                ))}
              </div>

              {/* Image */}
              <div
                className={`lg:col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden group bg-[#f5f2eb] ${
                  isEven ? "order-3 lg:order-1" : "order-3"
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* FENESTRATION */}
      <section className="relative w-full min-h-screen lg:h-screen lg:max-h-[960px] flex items-center overflow-hidden border-b border-[#e8e2d8]">
        {/* Background Image with warm architectural espresso overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Work/projects/sapphire-hotel-suite/04.jpg"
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
                FENESTRATION &amp; GLAZING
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
              <p className="text-xs sm:text-[13px] text-[#ded7ce] font-normal leading-relaxed mb-6 max-w-lg">
                Working alongside associate company Altech Enterprises, we
                engineer Aluminium Systems, uPVC Systems, and structural Façade
                Glazing seamlessly with your interior architecture.
              </p>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {["Aluminium System", "uPVC System", "Façade Glazing"].map(
                  (sys) => (
                    <button
                      type="button"
                      key={sys}
                      onClick={() => scrollToEnquiry(sys)}
                      className="text-[11px] tracking-[0.14em] uppercase px-4 py-2 border border-white/30 text-white/90 hover:bg-white hover:text-[#1a1614] transition-colors"
                    >
                      {sys}
                    </button>
                  )
                )}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => scrollToEnquiry("Façade Glazing")}
                  className="editorial-link font-semibold text-white pb-1.5 border-b border-white hover:text-amber-100"
                >
                  <span>ENQUIRE FOR FENESTRATION</span>
                  <span className="ml-8">&rarr;</span>
                </button>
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
                    src="/Work/projects/rosetta-option/02.jpg"
                    alt="Altech Enterprises Architectural Fenestration"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal mb-6 leading-relaxed">
                  Aluminium Systems, uPVC Systems &amp; Façade Glazing, engineered
                  alongside our interiors team.
                </p>
                <h4 className="font-bodoni text-lg sm:text-xl tracking-wider uppercase font-semibold text-[#1a1614]">
                  ALTECH ENTERPRISES
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE LEAD / CONSULTATION FORM */}
      <section
        id="service-inquiry"
        className="w-full bg-white py-20 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-12 xl:px-16 border-b border-[#e8e2d8]"
      >
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-5">
              <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-4">
                START A PROJECT
              </span>
              <h2 className="font-bodoni font-normal text-4xl sm:text-5xl lg:text-[3.4rem] tracking-tight leading-[1.08] uppercase text-[#1c1815] mb-6">
                <span className="block">REQUEST A</span>
                <span className="inline-flex items-baseline mt-1.5">
                  <span className="swash text-[1.12em] leading-none inline-block -mr-1">
                    C
                  </span>
                  <span>ONSULTATION</span>
                </span>
              </h2>
              <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal leading-relaxed mb-8 max-w-md">
                Whether you need turnkey interiors, bespoke furniture, or
                precision Aluminium, uPVC &amp; Façade Glazing systems, share
                your requirement below and our Bengaluru team will reach out.
              </p>

              <div className="border-t border-[#e2dcd4] pt-6 space-y-3 text-xs text-[#2a2521]">
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#786f66] block mb-0.5">
                    DIRECT PHONE / WHATSAPP
                  </span>
                  <a
                    href="https://wa.me/919845014279"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1c1815] hover:underline"
                  >
                    +91 98450 14279
                  </a>
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#786f66] block mb-0.5">
                    EMAIL
                  </span>
                  <a
                    href="mailto:business@voometdesign.com"
                    className="font-medium text-[#1c1815] hover:underline"
                  >
                    business@voometdesign.com
                  </a>
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#786f66] block mb-0.5">
                    STUDIO
                  </span>
                  <p className="text-[#4a423b] leading-relaxed">
                    5th Floor, Affinity Akash, Avalahalli Village, Yelahanka
                    Hobli, Bangalore &ndash; 560064.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Lead Form */}
            <div className="lg:col-span-7 bg-[#faf8f5] border border-[#e8e2d8] p-6 sm:p-10 lg:p-12">
              {formSubmitted ? (
                <div className="py-10 text-left space-y-5">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#786f66] font-semibold block">
                    ENQUIRY RECEIVED
                  </span>
                  <h3 className="font-bodoni text-3xl sm:text-4xl uppercase text-[#1c1815]">
                    THANK YOU, {name.toUpperCase() || "GUEST"}.
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4a423b] leading-relaxed max-w-lg">
                    We&apos;ve recorded your consultation request for{" "}
                    <strong className="font-medium text-[#1c1815]">
                      {selectedServices.join(", ")}
                    </strong>{" "}
                    ({selectedSector}). Our Bengaluru team will contact you
                    shortly.
                  </p>
                  <div className="flex flex-wrap items-center gap-6 pt-3">
                    <a
                      href={`https://wa.me/919845014279?text=${whatsappSummary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-medium text-xs tracking-[0.18em] uppercase text-[#1c1815] pb-1.5 border-b border-[#1c1815]"
                    >
                      <span>SEND ON WHATSAPP TOO</span>
                      <span className="ml-4">&rarr;</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs tracking-[0.15em] uppercase text-[#786f66] hover:text-[#1c1815]"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className="border-b border-[#1c1815]/35 pb-2">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                    <div className="border-b border-[#1c1815]/35 pb-2">
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone / WhatsApp Number *"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div className="border-b border-[#1c1815]/35 pb-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                    <div className="border-b border-[#1c1815]/35 pb-2">
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="City / Project Location"
                        className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Services Multi-Select Pills */}
                  <div>
                    <label className="text-[11px] text-[#786f66] font-medium block mb-3 uppercase tracking-wider">
                      Services Interested In (Select one or more)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {LEAD_SERVICE_OPTIONS.map((srv) => {
                        const active = selectedServices.includes(srv);
                        return (
                          <button
                            type="button"
                            key={srv}
                            onClick={() => toggleService(srv)}
                            className={`text-xs px-4 py-2 rounded-full border transition-all font-medium ${
                              active
                                ? "bg-[#1c1815] text-white border-[#1c1815]"
                                : "bg-white text-[#4a423b] border-[#d6ccbe] hover:border-[#1c1815]"
                            }`}
                          >
                            {srv}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sector Pills */}
                  <div>
                    <label className="text-[11px] text-[#786f66] font-medium block mb-3 uppercase tracking-wider">
                      Project Sector
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {LEAD_SECTOR_OPTIONS.map((sec) => (
                        <button
                          type="button"
                          key={sec}
                          onClick={() => setSelectedSector(sec)}
                          className={`text-xs px-4 py-2 rounded-full border transition-all font-medium ${
                            selectedSector === sec
                              ? "bg-[#1c1815] text-white border-[#1c1815]"
                              : "bg-white text-[#4a423b] border-[#d6ccbe] hover:border-[#1c1815]"
                          }`}
                        >
                          {sec}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div className="border border-[#1c1815]/25 bg-white p-4">
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your project, scope (interiors, Aluminium, uPVC, façade glazing), approximate area, and timeline..."
                      className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Submit Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] pb-2 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors self-start"
                    >
                      <span>REQUEST CONSULTATION</span>
                      <span className="ml-6">&rarr;</span>
                    </button>

                    <span className="text-[11px] text-[#786f66] font-normal italic">
                      Direct callback from our design &amp; fenestration team.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
