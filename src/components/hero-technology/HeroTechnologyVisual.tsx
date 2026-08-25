"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatedLaptop } from "@/components/hero-technology/AnimatedLaptop";
import { AnalyticsPlatform } from "@/components/hero-technology/AnalyticsPlatform";
import { CloudPlatform } from "@/components/hero-technology/CloudPlatform";
import { ConnectionNetwork } from "@/components/hero-technology/ConnectionNetwork";
import { FloatingServiceCard } from "@/components/hero-technology/FloatingServiceCard";
import { HeroStats } from "@/components/hero-technology/HeroStats";
import { TechnologyParticles } from "@/components/hero-technology/TechnologyParticles";
import { heroDashboardStates, heroServiceCards } from "@/components/hero-technology/heroTechnologyData";
import type { DashboardStateId } from "@/components/hero-technology/heroTechnologyData";
import { cn } from "@/lib/cn";
import { gsap } from "@/lib/gsap";

const STATE_DELAY = 4600;
const MANUAL_PAUSE = 6000;

export function HeroTechnologyVisual() {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const manualTimerRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const [activeState, setActiveState] = useState<DashboardStateId>("development");
  const [activeCardId, setActiveCardId] = useState(heroServiceCards[0].id);
  const [visible, setVisible] = useState(true);
  const [manualPause, setManualPause] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useLayoutEffect(() => {
    const shell = shellRef.current;
    if (!shell || reducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .from(".hero-laptop-animation-wrapper", { autoAlpha: 0, y: 26, scale: 0.94, duration: 0.58 })
        .from(".hero-technology-floor", { autoAlpha: 0, scale: 0.74, duration: 0.46 }, "-=0.32")
        .from(".hero-tech-card", { autoAlpha: 0, y: 18, scale: 0.9, stagger: 0.055, duration: 0.38 }, "-=0.28")
        .from(".hero-path-base, .hero-path-flow, .hero-path-node", { autoAlpha: 0, duration: 0.34 }, "-=0.22")
        .from(".hero-analytics-platform, .hero-cloud-platform", { autoAlpha: 0, y: 18, scale: 0.9, duration: 0.38, stagger: 0.08 }, "-=0.2")
        .from(".hero-tech-stats", { autoAlpha: 0, y: 18, duration: 0.38 }, "-=0.16");
    }, shell);

    return () => context.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.22 },
    );

    observer.observe(shell);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const svg = shell.querySelector(".hero-connection-network") as SVGSVGElement | null;
    if (!svg) return;
    try {
      if (visible && !reducedMotion) {
        svg.unpauseAnimations();
      } else {
        svg.pauseAnimations();
      }
    } catch {
      // Safe fallback
    }
  }, [visible, reducedMotion]);

  useEffect(() => {
    if (!visible || manualPause || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveState((current) => {
        const currentIndex = heroDashboardStates.findIndex((state) => state.id === current);
        const next = heroDashboardStates[(currentIndex + 1) % heroDashboardStates.length];
        const relatedCard = heroServiceCards.find((card) => card.dashboard === next.id);
        if (relatedCard) setActiveCardId(relatedCard.id);
        return next.id;
      });
    }, STATE_DELAY);

    return () => window.clearInterval(timer);
  }, [manualPause, reducedMotion, visible]);

  useEffect(() => {
    return () => {
      if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const selectCard = (cardId: string, state: DashboardStateId) => {
    setManualPause(true);
    setActiveCardId(cardId);
    setActiveState(state);
    if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
    manualTimerRef.current = window.setTimeout(() => setManualPause(false), MANUAL_PAUSE);
  };

  const startParallaxLoop = () => {
    if (frameRef.current) return;

    const tick = () => {
      const shell = shellRef.current;
      if (!shell || !visible) {
        frameRef.current = null;
        return;
      }

      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.12;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.12;

      shell.style.setProperty("--hero-parallax-x", currentRef.current.x.toFixed(4));
      shell.style.setProperty("--hero-parallax-y", currentRef.current.y.toFixed(4));
      shell.style.setProperty("--hero-glow-x", `${50 + currentRef.current.x * 36}%`);
      shell.style.setProperty("--hero-glow-y", `${50 + currentRef.current.y * 36}%`);

      const closeEnough =
        Math.abs(targetRef.current.x - currentRef.current.x) < 0.002 &&
        Math.abs(targetRef.current.y - currentRef.current.y) < 0.002;

      frameRef.current = closeEnough ? null : window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !visible || window.matchMedia("(pointer: coarse)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };

    startParallaxLoop();
  };

  const resetParallax = () => {
    targetRef.current = { x: 0, y: 0 };
    startParallaxLoop();
  };

  return (
    <div
      ref={shellRef}
      className={cn("hero-tech-shell", !visible && "hero-tech-shell-paused")}
      aria-label="Interactive technology showcase for software development, cloud, analytics, security, and support"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetParallax}
    >
      <div className="hero-tech-grid" aria-hidden="true" />
      <TechnologyParticles />
      <ConnectionNetwork activeCardId={activeCardId} />
      <div className="hero-technology-floor" aria-hidden="true">
        <span className="hero-floor-ring hero-floor-ring-1" />
        <span className="hero-floor-ring hero-floor-ring-2" />
        <span className="hero-floor-circuit hero-floor-circuit-1" />
        <span className="hero-floor-circuit hero-floor-circuit-2" />
        <span className="hero-floor-circuit hero-floor-circuit-3" />
      </div>
      <AnimatedLaptop activeState={activeState} />
      <AnalyticsPlatform />
      <CloudPlatform />
      <div className="hero-tech-cards">
        {heroServiceCards.map((card) => (
          <FloatingServiceCard
            key={card.id}
            card={card}
            active={activeCardId === card.id}
            onSelect={() => selectCard(card.id, card.dashboard)}
          />
        ))}
      </div>
      <HeroStats />
    </div>
  );
}
