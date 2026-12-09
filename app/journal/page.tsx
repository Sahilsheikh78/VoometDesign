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

const JOURNAL_HERO_IMAGES: HeroSlideImage[] = [
  {
    src: "/Work/projects/sapphire-hotel-suite/01.jpg",
    alt: "Journal Voomet Design",
  },
  {
    src: "/Work/projects/rosetta-option/07.jpg",
    alt: "Turnkey Studio Architecture",
  },
  {
    src: "/Work/projects/golden-orchid-suite/04.jpg",
    alt: "Daylight & Fenestration Details",
  },
  {
    src: "/Work/hospitality/35.png",
    alt: "Material & Texture Library",
  },
];

interface ArticleItem {
  id: string;
  category: "DESIGN" | "MATERIALS" | "FENESTRATION" | "STUDIO";
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  externalUrl?: string;
  externalLabel?: string;
}

const articles: ArticleItem[] = [
  {
    id: "01",
    category: "DESIGN",
    title: "HOSPITALITY SUITES BUILT TO ENDURE",
    excerpt:
      "Crafting boutique hotels and suites in Bangalore that balance warm spatial character, acoustic comfort, and heavy-duty custom millwork.",
    image: "/Work/projects/golden-orchid/01.jpg",
    readTime: "4 min read",
  },
  {
    id: "02",
    category: "MATERIALS",
    title: "60-MINUTE MATERIAL SOURCING WITH INTRIHUB",
    excerpt:
      "For any surface, hardware, or finish requirement, we rely on IntriHub to source unique, modern, and original building materials delivered to site in under 60 minutes.",
    image: "/Work/hospitality/35.png",
    readTime: "Partner Spotlight",
    externalUrl: "https://www.intrihub.com",
    externalLabel: "EXPLORE INTRIHUB.COM",
  },
  {
    id: "03",
    category: "MATERIALS",
    title: "CUSTOM FURNITURE & MILLWORK",
    excerpt:
      "How factory-finished wardrobes, fluted timber panelling, and bespoke seating deliver tighter tolerances and longer life.",
    image: "/Work/projects/oak-cane-suites/04.jpg",
    readTime: "6 min read",
  },
  {
    id: "04",
    category: "FENESTRATION",
    title: "ALUMINIUM VS. UPVC SYSTEMS",
    excerpt:
      "Selecting slim-profile Aluminium and thermal-acoustic uPVC systems engineered for Indian climate performance.",
    image: "/Work/projects/golden-orchid-suite/04.jpg",
    readTime: "5 min read",
  },
  {
    id: "05",
    category: "FENESTRATION",
    title: "FAÇADE GLAZING & DAYLIGHT",
    excerpt:
      "Planning façade glazing alongside interiors with Altech Enterprises to control glare, solar heat gain, and structural clarity.",
    image: "/Work/projects/rosetta-option/04.jpg",
    readTime: "4 min read",
  },
  {
    id: "06",
    category: "DESIGN",
    title: "WORKPLACES & LEARNING CAMPUSES",
    excerpt:
      "Designing commercial headquarters and educational spaces around daily ergonomics, acoustic zoning, and clear brand identity.",
    image: "/Work/commercial/7.webp",
    readTime: "5 min read",
  },
  {
    id: "07",
    category: "STUDIO",
    title: "ONE TEAM, SKETCH TO HANDOVER",
    excerpt:
      "Since 2010, how eliminating multi-vendor handoffs lets our Bangalore team deliver turnkey homes in around 45 days.",
    image: "/Work/resedential/r1.webp",
    readTime: "5 min read",
  },
];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles =
    activeCategory === "ALL"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-clip selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen min-h-[600px] max-h-[960px] bg-[#1a1410] text-white flex flex-col justify-end pb-14 sm:pb-16 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <HeroSlideshow
            images={JOURNAL_HERO_IMAGES}
            imageClassName="brightness-[0.52] contrast-[1.04]"
          />
          <div className="absolute inset-0 z-10 pointer-events-none bg-[#140f0c]/45" />
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#140f0c]/85 via-transparent to-[#140f0c]/45" />
        </div>

        <HeroGlow />

        <div className="relative z-10 w-full max-w-[1720px] mx-auto flex flex-col justify-end">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#ded7ce] font-medium block mb-4 sm:mb-6 drop-shadow-sm">
            JOURNAL
          </span>
          <h1 className="font-bodoni font-normal text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.4rem] tracking-tight leading-[0.95] text-white uppercase drop-shadow-sm">
            <span className="block">NOTES FROM</span>
            <span className="inline-flex items-baseline mt-2 sm:mt-3">
              <span>THE</span>
              <span className="swash text-[1.12em] leading-none inline-block mx-2 sm:mx-3">
                S
              </span>
              <span>TUDIO</span>
            </span>
          </h1>
          <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[380px] font-normal leading-relaxed mt-6 sm:mt-8 drop-shadow-sm">
            Perspectives on turnkey interior execution, custom furniture, and
            Aluminium &amp; uPVC fenestration from Voomet Design, Bangalore.
          </p>
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="w-full bg-white py-20 sm:py-28 lg:py-32 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="mb-8 lg:mb-12 border-b border-[#e8e2d8] pb-4">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#38302a] font-semibold block">
              FEATURED
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Main Image - Height controlled and reduced */}
            <div className="lg:col-span-4 flex justify-start">
              <div className="relative w-full max-w-[380px] h-[340px] sm:h-[400px] lg:h-[420px] overflow-hidden bg-[#f5f2eb] shadow-sm">
                <Image
                  src="/Work/projects/rosetta-option/07.jpg"
                  alt="Turnkey Delivery in 45 Days"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>

            {/* Middle Content */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2 sm:py-4">
              <div>
                <span className="text-xs font-mono font-medium text-[#786f66] uppercase block mb-3">
                  Studio · Turnkey Process
                </span>
                <h2 className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-tight leading-[1.12] mb-6 text-[#1c1815]">
                  TURNKEY DELIVERY
                  <br />
                  IN 45 DAYS
                </h2>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal leading-relaxed mb-8 sm:mb-10 max-w-md">
                  How our single Bangalore studio team synchronizes interior
                  drawings, custom furniture fabrication, Aluminium or uPVC
                  fenestration, and rapid original material sourcing in under
                  60 minutes via{" "}
                  <a
                    href="https://www.intrihub.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-[#1c1815] hover:text-[#5c5248] transition-colors"
                  >
                    IntriHub
                  </a>{" "}
                  so residential spaces finish without multi-vendor delays.
                </p>
              </div>

              <div>
                <Link
                  href="#latest-notes"
                  className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] pb-2 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
                >
                  <span>READ ARTICLE</span>
                  <span className="ml-8">&rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Sub-image */}
            <div className="lg:col-span-3 flex flex-col space-y-3">
              <div className="relative w-full max-w-[280px] aspect-[1.1] overflow-hidden bg-[#f5f2eb] shadow-sm">
                <Image
                  src="/Work/projects/raghu-hospitality/06.jpg"
                  alt="Precision millwork and turnkey joinery"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <p className="text-xs text-[#786f66] font-normal leading-relaxed">
                Precision joinery, daylight glazing, and coordinated site execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST NOTES */}
      <section id="latest-notes" className="w-full bg-white py-20 sm:py-28 lg:py-32 border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12 border-b border-[#e8e2d8] pb-6">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#38302a] font-semibold block">
              LATEST NOTES
            </span>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-medium tracking-[0.2em] uppercase">
              {["ALL", "DESIGN", "MATERIALS", "FENESTRATION", "STUDIO"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`pb-1 transition-colors ${activeCategory === cat
                      ? "text-[#1c1815] border-b border-[#1c1815] font-semibold"
                      : "text-[#786f66] hover:text-[#1c1815]"
                      }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Full-width Rows */}
          <div className="divide-y divide-[#e8e2d8]">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center group hover:bg-[#faf8f5] transition-colors px-2 sm:px-4"
              >
                <div className="sm:col-span-2 text-xs font-mono font-medium text-[#786f66] space-y-1">
                  <span>{article.id}</span>
                  <span className="block text-[11px] capitalize tracking-wider font-sans">
                    {article.category.toLowerCase()}
                  </span>
                  <span className="block text-[10px] tracking-wider font-sans text-[#9a8e82]">
                    {article.readTime}
                  </span>
                </div>

                <div className="sm:col-span-7">
                  <h3 className="font-bodoni font-normal text-xl sm:text-2xl lg:text-3xl uppercase tracking-wider mb-2 text-[#1c1815] group-hover:text-[#5c5248] transition-colors">
                    {article.externalUrl ? (
                      <a
                        href={article.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {article.title}
                      </a>
                    ) : (
                      article.title
                    )}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5a524a] font-normal leading-relaxed max-w-xl">
                    {article.excerpt}
                  </p>
                  {article.externalUrl && (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 mt-4 text-[11px] tracking-[0.2em] uppercase font-semibold text-[#1c1815] pb-1 border-b border-[#1c1815] hover:text-[#5c5248] transition-colors"
                    >
                      <span>{article.externalLabel || "VISIT WEBSITE"}</span>
                      <span>&rarr;</span>
                    </a>
                  )}
                </div>

                <div className="hidden sm:block sm:col-span-1 text-right text-lg text-[#38302a] group-hover:translate-x-2 transition-transform">
                  {article.externalUrl ? (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={article.title}
                    >
                      &rarr;
                    </a>
                  ) : (
                    <>&rarr;</>
                  )}
                </div>

                <div className="sm:col-span-2 relative aspect-[1.3] overflow-hidden bg-[#f5f2eb] shadow-sm">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER: STAY IN THE LOOP */}
      <section className="relative w-full min-h-[580px] lg:h-screen lg:max-h-[850px] bg-white flex flex-col justify-center items-center py-24 sm:py-32 px-6 sm:px-10 lg:px-12 text-center border-b border-[#e8e2d8]">
        <div className="w-full max-w-[1720px] mx-auto flex flex-col items-center">
          <span className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#786f66] font-semibold block mb-4 sm:mb-6">
            NEWSLETTER
          </span>

          <h2 className="font-bodoni font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] tracking-tight leading-[1.28] uppercase text-[#1c1815] mb-6 sm:mb-8 max-w-[90vw]">
            <span className="block">STAY IN</span>
            <span className="inline-flex items-baseline mt-2.5 sm:mt-3.5">
              <span>THE</span>
              <span className="swash text-[1.12em] leading-none inline-block mx-2 sm:mx-3">
                L
              </span>
              <span>OOP</span>
            </span>
          </h2>

          <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal max-w-md mx-auto mb-10 sm:mb-12 leading-relaxed">
            Turnkey insights, new Bangalore projects, and fenestration notes
            from Voomet Design &mdash; sent occasionally.
          </p>

          {subscribed ? (
            <div className="p-6 bg-[#f5f2eb] border border-[#e8e2d8] max-w-md mx-auto">
              <p className="font-bodoni font-medium text-xl uppercase mb-1">
                YOU'RE ON THE LIST
              </p>
              <p className="text-xs text-[#2e2621] font-normal">
                We look forward to sharing our latest studio reflections with you.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="w-full max-w-md mx-auto flex items-center border-b border-[#1c1815] pb-2 gap-4"
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full bg-transparent text-xs font-medium text-[#1c1815] placeholder-[#786f66] focus:outline-none"
              />
              <button
                type="submit"
                className="editorial-link font-medium text-xs tracking-[0.2em] uppercase text-[#1c1815] border-none whitespace-nowrap"
              >
                <span>SUBSCRIBE</span>
                <span className="ml-3">&rarr;</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
