"use client";

import dynamic from "next/dynamic";

const HeroTechnologyVisual = dynamic(
  () => import("@/components/hero-technology/HeroTechnologyVisual").then((module) => module.HeroTechnologyVisual),
  {
    ssr: false,
    loading: () => <div className="hero-tech-shell animate-pulse bg-slate-950/20" />,
  },
);

export function HeroTechnologyVisualLoader() {
  return <HeroTechnologyVisual />;
}
