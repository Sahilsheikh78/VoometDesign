"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useEffect, useState } from "react";

export interface HeroSlideImage {
  src: string;
  alt: string;
}

interface HeroSlideshowProps {
  images: HeroSlideImage[];
  imageClassName?: string;
  intervalMs?: number;
}

/**
 * Seamless hero background crossfader that keeps the previous slide at full
 * opacity underneath while gently crossfading the next slide in on top, avoiding
 * brightness dips or visible cuts.
 */
export default function HeroSlideshow({
  images,
  imageClassName = "brightness-[0.58] contrast-[1.04]",
  intervalMs = 5500,
}: HeroSlideshowProps) {
  const [indices, setIndices] = useState<{ active: number; prev: number }>({
    active: 0,
    prev: 0,
  });

  useEffect(() => {
    if (images.length <= 1) return;

    // Preload all slides so transitions never wait on network decoding
    images.forEach((img) => {
      const preloader = new window.Image();
      preloader.src = img.src;
    });

    const timer = window.setInterval(() => {
      setIndices((curr) => ({
        prev: curr.active,
        active: (curr.active + 1) % images.length,
      }));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images, intervalMs]);

  if (images.length === 0) return null;

  const baseSlide = images[indices.prev] ?? images[0];
  const activeSlide = images[indices.active] ?? images[0];
  const hasTransitioned = indices.active !== indices.prev;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#14110f]">
      {/* Solid base layer prevents any transparency dip during crossfade */}
      <img
        src={baseSlide.src}
        alt={baseSlide.alt}
        className={`absolute inset-0 w-full h-full object-cover object-center ${imageClassName}`}
        decoding="async"
      />

      {/* Incoming layer softly fades from 0 -> 1 over the base layer */}
      {hasTransitioned && (
        <img
          key={`${activeSlide.src}-${indices.active}`}
          src={activeSlide.src}
          alt={activeSlide.alt}
          className={`absolute inset-0 w-full h-full object-cover object-center hero-slide-fade ${imageClassName}`}
          decoding="async"
        />
      )}
    </div>
  );
}
