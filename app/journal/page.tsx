"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ArticleItem {
  id: string;
  category: "DESIGN" | "MATERIALS" | "FENESTRATION" | "STUDIO";
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
}

const articles: ArticleItem[] = [
  {
    id: "01",
    category: "DESIGN",
    title: "SPACES THAT BREATHE",
    excerpt:
      "Designing interiors that invite slow living, gentle movement and mindful rituals.",
    image: "/images/port-item-4.jpg",
    readTime: "4 min read",
  },
  {
    id: "02",
    category: "MATERIALS",
    title: "TEXTURES OF STILLNESS",
    excerpt:
      "Linen, stone and raw timber: how a restrained palette gives a room depth.",
    image: "/images/port-item-5.jpg",
    readTime: "6 min read",
  },
  {
    id: "03",
    category: "FENESTRATION",
    title: "LIGHT AS A MATERIAL",
    excerpt:
      "Treating daylight as something to design with, not just something to let in.",
    image: "/images/port-item-6.jpg",
    readTime: "5 min read",
  },
  {
    id: "04",
    category: "DESIGN",
    title: "THE BEAUTY OF RESTRAINT",
    excerpt:
      "Why leaving things out is often the most deliberate design decision.",
    image: "/images/port-item-3.jpg",
    readTime: "3 min read",
  },
  {
    id: "05",
    category: "FENESTRATION",
    title: "WINDOWS THAT FRAME THE DAY",
    excerpt:
      "Choosing window proportions, frames and glazing for the room they serve.",
    image: "/images/port-item-7.jpg",
    readTime: "7 min read",
  },
  {
    id: "06",
    category: "STUDIO",
    title: "FROM SKETCH TO HANDOVER",
    excerpt:
      "A look at how our team keeps a project on track from first idea to final snag list.",
    image: "/images/port-item-8.jpg",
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
    <main className="min-h-screen bg-white text-[#1a1614] overflow-x-hidden selection:bg-[#1a1614] selection:text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen min-h-[600px] max-h-[960px] bg-[#1a1410] text-white flex flex-col justify-end pb-14 sm:pb-16 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-clean.jpg"
            alt="Journal Voomet Design"
            fill
            priority
            className="object-cover object-center brightness-[0.70] contrast-[1.02]"
          />
          <div className="absolute inset-0 bg-[#140f0c]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140f0c]/80 via-transparent to-[#140f0c]/40" />
        </div>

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
          <p className="text-xs sm:text-[13px] text-[#f4efe8] max-w-[360px] font-normal leading-relaxed mt-6 sm:mt-8 drop-shadow-sm">
            Thoughts on materials, light and the quiet details that make a
            space feel considered, from the Voomet Design studio.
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
                  src="/images/sector-residential.jpg"
                  alt="How Light Shapes a Room"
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
                  Design
                </span>
                <h2 className="font-bodoni font-normal text-3xl sm:text-4xl lg:text-[2.75rem] uppercase tracking-tight leading-[1.12] mb-6 text-[#1c1815]">
                  HOW LIGHT
                  <br />
                  SHAPES A ROOM
                </h2>
                <p className="text-xs sm:text-[13px] text-[#4a423b] font-normal leading-relaxed mb-8 sm:mb-10 max-w-md">
                  Daylight changes every surface it touches. We look at how
                  windows, finishes and colour work together across the day, so a
                  room feels calm at noon and warm in the evening.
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
                  src="/images/about-fireplace-clean.jpg"
                  alt="Light & shadow detail"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <p className="text-xs text-[#786f66] font-normal leading-relaxed">
                Light, glass and the way a room is read through the day.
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
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center group cursor-pointer hover:bg-[#faf8f5] transition-colors px-2 sm:px-4"
              >
                <div className="sm:col-span-2 text-xs font-mono font-medium text-[#786f66] space-y-1">
                  <span>{article.id}</span>
                  <span className="block text-[11px] capitalize tracking-wider font-sans">
                    {article.category.toLowerCase()}
                  </span>
                </div>

                <div className="sm:col-span-7">
                  <h3 className="font-bodoni font-normal text-xl sm:text-2xl lg:text-3xl uppercase tracking-wider mb-2 text-[#1c1815] group-hover:text-[#5c5248] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5a524a] font-normal leading-relaxed max-w-xl">
                    {article.excerpt}
                  </p>
                </div>

                <div className="hidden sm:block sm:col-span-1 text-right text-lg text-[#38302a] group-hover:translate-x-2 transition-transform">
                  &rarr;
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
            New notes from the studio, sent occasionally. No spam, just good
            design thinking.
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
