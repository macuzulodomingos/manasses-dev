"use client";

import { useState, useEffect, useRef } from "react";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const useCountOnView = (target: number, duration = 1600) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // dispara apenas uma vez
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 0 : duration;

    let frame: number;
    const start = performance.now();
    const update = (now: number) => {
      const progress = total <= 0 ? 1 : Math.min((now - start) / total, 1);
      setCount(Math.round(easeOutCubic(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [isVisible, target, duration]);

  return { count, ref };
};
