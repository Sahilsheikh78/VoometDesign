"use client";

/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

import React, { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  start?: number;
  durationMs?: number;
  padLength?: number;
  className?: string;
}

/**
 * Scroll-triggered ascending count-up display with leading-zero padding and
 * tabular numerals for smooth architectural metric counters.
 */
export default function AnimatedCounter({
  target,
  start = 0,
  durationMs = 1600,
  padLength = 0,
  className = "",
}: AnimatedCounterProps) {
  const [value, setValue] = useState<number>(start);
  const [started, setStarted] = useState<boolean>(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let rafId = 0;
    const startTime = performance.now();
    const delta = target - start;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out cubic for natural deceleration toward the final value
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + delta * eased);
      setValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, start, durationMs]);

  const formatted =
    padLength > 0 ? String(value).padStart(padLength, "0") : String(value);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {formatted}
    </span>
  );
}
