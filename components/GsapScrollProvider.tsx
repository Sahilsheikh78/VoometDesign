"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GsapScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Parallax effect on elements with [data-speed] or .gsap-parallax
    const parallaxElements = document.querySelectorAll(".gsap-parallax");
    parallaxElements.forEach((el) => {
      const speed = el.getAttribute("data-speed") || "0.2";
      gsap.to(el, {
        y: (i, target) => -ScrollTrigger.maxScroll(window) * parseFloat(speed) * 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Reveal animations on .gsap-reveal
    const revealElements = document.querySelectorAll(".gsap-reveal");
    revealElements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <>{children}</>;
}
