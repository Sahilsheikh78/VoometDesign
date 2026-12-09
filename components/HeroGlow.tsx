"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useEffect, useState, useRef } from "react";

export default function HeroGlow() {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let currentX = window.innerWidth * 0.78;
    let currentY = window.innerHeight * 0.58;
    let targetX = currentX;
    let targetY = currentY;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 250);
    };

    const animate = () => {
      // Ultra-smooth lerp interpolation
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setMousePos({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  // Multi-stop Gaussian light diffusion: no visible circular boundary or box edge
  const glowRadius = isScrolling ? 420 : 340;
  const glowOpacity = isScrolling ? 0.38 : 0.28;

  return (
    <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden mix-blend-screen">
      {/* Seamless ambient warm light with 6-stage exponential falloff */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(${glowRadius}px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 225, 175, ${glowOpacity}) 0%, rgba(255, 215, 160, ${glowOpacity * 0.72}) 18%, rgba(245, 195, 140, ${glowOpacity * 0.42}) 38%, rgba(230, 175, 120, ${glowOpacity * 0.18}) 60%, rgba(215, 160, 105, ${glowOpacity * 0.05}) 82%, transparent 100%)`,
        }}
      />
    </div>
  );
}
