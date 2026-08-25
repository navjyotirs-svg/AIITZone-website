"use client";

import { useEffect, useRef, useState } from "react";
import { heroStats } from "@/components/hero-technology/heroTechnologyData";

export function HeroStats() {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const startedAt = performance.now();

        const tick = (now: number) => {
          const next = Math.min(1, (now - startedAt) / 1100);
          setProgress(1 - Math.pow(1 - next, 3));
          if (next < 1) frameRef.current = window.requestAnimationFrame(tick);
        };

        frameRef.current = window.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div ref={statsRef} className="hero-tech-stats" aria-label="Technology delivery capabilities">
      {heroStats.map((stat) => {
        const Icon = stat.icon;
        const value = typeof stat.countTo === "number" ? `${Math.round(stat.countTo * progress)}${stat.suffix ?? ""}` : stat.value;
        return (
          <div key={stat.label} className="hero-tech-stat">
            <Icon aria-hidden="true" />
            <div>
              <strong>{value}</strong>
              <span>{stat.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
