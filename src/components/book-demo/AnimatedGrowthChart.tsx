"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/cn";

type AnimatedGrowthChartProps = {
  data: number[];
  isPlaying: boolean;
  performanceLabel?: string;
  className?: string;
  onDataUpdate?: (latestData: number[]) => void;
};

// Generate Catmull-Rom smooth cubic Bézier SVG path from array of numbers
function generateSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  return path;
}

export function AnimatedGrowthChart({
  data,
  isPlaying,
  performanceLabel = "Trending Up",
  className,
  onDataUpdate,
}: AnimatedGrowthChartProps) {
  const chartId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentValues, setCurrentValues] = useState<number[]>(data);
  const [targetValues, setTargetValues] = useState<number[]>(data);
  const [isIntersecting, setIsIntersecting] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const animFrameRef = useRef<number | null>(null);
  const latestTargetRef = useRef<number[]>(data);

  // Sync state if external dataset changes (e.g. preset switch or seek slider)
  useEffect(() => {
    setCurrentValues(data);
    setTargetValues(data);
  }, [data]);

  // Keep a ref of the latest target dataset so the interval can compute the
  // next sample without calling setState inside a state updater.
  useEffect(() => {
    latestTargetRef.current = targetValues;
  }, [targetValues]);

  // Viewport IntersectionObserver pause check
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Document Visibility API pause check
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Periodic Bounded Real-Time Data Update (every 3 seconds when playing & visible)
  useEffect(() => {
    if (!isPlaying || !isIntersecting || !isDocumentVisible) return;

    const interval = setInterval(() => {
      const prev = latestTargetRef.current;
      const lastVal = prev[prev.length - 1] ?? 50;
      // Bounded random walk (+- 3 to 7) kept between 18 and 98
      const delta = Math.floor(Math.random() * 11) - 4; // -4 to +6
      const nextVal = Math.min(98, Math.max(18, lastVal + delta));

      // Shift oldest value and append new bounded value
      const updated = [...prev.slice(1), nextVal];
      latestTargetRef.current = updated;
      setTargetValues(updated);
      onDataUpdate?.(updated);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, isIntersecting, isDocumentVisible, onDataUpdate]);

  // Smooth Path Morphing Animation Loop
  useEffect(() => {
    let animationStart: number | null = null;
    const duration = 800; // 800ms path morphing

    const startValues = [...currentValues];
    const endValues = [...targetValues];

    const step = (timestamp: number) => {
      if (!animationStart) animationStart = timestamp;
      const progress = Math.min((timestamp - animationStart) / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      const interpolated = startValues.map((startVal, idx) => {
        const endVal = endValues[idx] ?? startVal;
        return startVal + (endVal - startVal) * easeProgress;
      });

      setCurrentValues(interpolated);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetValues]);

  // Map values (0 - 100) to SVG coordinates (width 600, height 220, padding 20)
  const svgPoints = useMemo(() => {
    const width = 600;
    const height = 220;
    const paddingY = 30;
    const availableHeight = height - paddingY * 2;

    const stepX = width / (currentValues.length - 1);

    return currentValues.map((val, idx) => {
      const x = idx * stepX;
      // Invert Y axis for SVG (100 = top, 0 = bottom)
      const normalizedVal = Math.min(100, Math.max(0, val));
      const y = height - paddingY - (normalizedVal / 100) * availableHeight;
      return { x, y };
    });
  }, [currentValues]);

  const linePath = useMemo(() => generateSmoothPath(svgPoints), [svgPoints]);

  const areaPath = useMemo(() => {
    if (svgPoints.length === 0) return "";
    const firstX = svgPoints[0].x;
    const lastX = svgPoints[svgPoints.length - 1].x;
    return `${linePath} L ${lastX} 220 L ${firstX} 220 Z`;
  }, [linePath, svgPoints]);

  const lastPoint = svgPoints[svgPoints.length - 1] ?? { x: 600, y: 100 };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[16/8] w-full overflow-hidden rounded-xl border dark:border-cyan-500/20 dark:bg-slate-950/90 p-4 shadow-inner backdrop-blur-md dark:border-cyan-500/20 dark:bg-slate-950/90 border-slate-200 dark:bg-slate-900",
        className
      )}
    >
      {/* Background Technical Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:1.25rem_1.25rem]"
        aria-hidden="true"
      />

      {/* SVG Chart Engine */}
      <svg
        viewBox="0 0 600 220"
        className="relative z-10 h-full w-full overflow-visible"
        aria-label="Illustrative real-time growth trend chart"
        role="img"
      >
        <title>Illustrative Demo Growth Graph</title>
        <desc>Real-time SVG graph animating trend line for software demonstration</desc>

        <defs>
          {/* Cyan to Green Line Stroke Gradient */}
          <linearGradient id={`lineGradient-${chartId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>

          {/* Area Fill Gradient */}
          <linearGradient id={`areaGradient-${chartId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#10b981" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>

          {/* Soft Glow Filter */}
          <filter id={`glow-${chartId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal Technical Grid Lines */}
        <g stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="4 4" strokeWidth="1">
          <line x1="0" y1="40" x2="600" y2="40" />
          <line x1="0" y1="95" x2="600" y2="95" />
          <line x1="0" y1="150" x2="600" y2="150" />
        </g>

        {/* Area Fill Path */}
        <path d={areaPath} fill={`url(#areaGradient-${chartId})`} />

        {/* Line Curve Stroke */}
        <path
          d={linePath}
          fill="none"
          stroke={`url(#lineGradient-${chartId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#glow-${chartId})`}
        />

        {/* Intermediate Data Points (Small Dots) */}
        {svgPoints.slice(0, -1).map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="3"
            className="fill-cyan-400 opacity-60 transition-all duration-300"
          />
        ))}

        {/* Final Pulsing End Data Point Circle */}
        <g transform={`translate(${lastPoint.x}, ${lastPoint.y})`}>
          <circle r="8" className="animate-ping fill-emerald-400 opacity-75" />
          <circle r="5" className="fill-emerald-300 stroke-slate-950 stroke-2" />
        </g>
      </svg>

      {/* Floating Performance Status Badge */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2 rounded-xl border border-emerald-500/30 dark:bg-slate-950/90 px-3 py-1.5 shadow-lg backdrop-blur-md dark:border-emerald-500/30 dark:bg-slate-950/90 border-emerald-300 dark:bg-slate-900">
        <div className="text-left">
          <span className="block text-[9px] font-extrabold uppercase tracking-wider dark:text-slate-400">
            Performance
          </span>
          <span className="block text-xs font-bold text-emerald-400">
            {performanceLabel}
          </span>
        </div>
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
