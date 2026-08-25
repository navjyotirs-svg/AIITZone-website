"use client";

import { useEffect, useState } from "react";
import { particleIndexes } from "@/components/hero-technology/heroTechnologyData";

export function TechnologyParticles() {
  const [count, setCount] = useState(18);

  useEffect(() => {
    const isMobile = window.matchMedia("(pointer: coarse), (max-width: 768px)").matches;
    if (isMobile) {
      setCount(8);
    }
  }, []);

  const visibleIndexes = particleIndexes.slice(0, count);

  return (
    <div className="hero-tech-particles" aria-hidden="true">
      {visibleIndexes.map((index) => (
        <span key={index} className={`hero-tech-particle hero-tech-particle-${index + 1}`} />
      ))}
    </div>
  );
}
