"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  HelpCircle,
  LayoutGrid,
  Package,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnimatedGrowthChart } from "@/components/book-demo/AnimatedGrowthChart";
import { DashboardPlaybackControls } from "@/components/book-demo/DashboardPlaybackControls";
import { DemoFullscreenDialog } from "@/components/book-demo/DemoFullscreenDialog";
import { defaultPresetKey, demoPresets } from "@/data/demoPresets";
import { cn } from "@/lib/cn";

type AnimatedDemoDashboardProps = {
  activePresetKey?: string;
  className?: string;
};

export function AnimatedDemoDashboard({
  activePresetKey = defaultPresetKey,
  className,
}: AnimatedDemoDashboardProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState(0);

  // Active preset config
  const preset = useMemo(() => {
    return demoPresets[activePresetKey] ?? demoPresets[defaultPresetKey];
  }, [activePresetKey]);

  // Current timeline state or initial state
  const currentTimelineState = useMemo(() => {
    if (preset.timelineStates && preset.timelineStates[selectedTimelineIndex]) {
      return preset.timelineStates[selectedTimelineIndex];
    }
    return {
      time: "01:23",
      label: "Live Demonstration Flow",
      chartData: preset.initialChartData,
      metrics: preset.metrics,
    };
  }, [preset, selectedTimelineIndex]);

  const [currentChartData, setCurrentChartData] = useState(currentTimelineState.chartData);

  // Progress slider percentage calculation
  const totalTimelineStates = preset.timelineStates.length;
  const progressPercent = Math.round(
    ((selectedTimelineIndex + 1) / totalTimelineStates) * 100
  );

  const handleSeek = (percent: number) => {
    const nextIdx = Math.min(
      totalTimelineStates - 1,
      Math.floor((percent / 100) * totalTimelineStates)
    );
    setSelectedTimelineIndex(nextIdx);
    if (preset.timelineStates[nextIdx]) {
      setCurrentChartData(preset.timelineStates[nextIdx].chartData);
    }
  };

  const dashboardContent = (
    <div
      className={cn(
        "relative overflow-hidden rounded-[24px] border dark:border-cyan-500/30 dark:bg-slate-900/90 p-4 sm:p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl transition-all duration-300 dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 dark:bg-slate-900",
        className
      )}
    >
      {/* Top Cyan Accent Light Line */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
        aria-hidden="true"
      />

      {/* 1. Header Bar: Title, Live Preview Dot & Illustrative Tooltip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b dark:border-slate-800/80 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <h3 className="font-display text-base sm:text-lg font-bold dark:text-white">
            Navjyoti Demo Walkthrough
          </h3>

          {/* Live Preview Pulsing Status Dot */}
          <div
            className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400"
            title="Live interactive demonstration preview"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Live Preview</span>
          </div>
        </div>

        {/* Illustrative Demo Data Tooltip */}
        <div className="group relative flex items-center gap-1 text-xs dark:text-slate-400 cursor-help">
          <HelpCircle className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          <span className="hidden sm:inline font-semibold">Illustrative demo data</span>
          <div className="absolute right-0 top-full mt-2 hidden group-hover:block z-30 w-64 rounded-xl border dark:border-cyan-500/30 dark:bg-slate-950 p-3 text-[11px] dark:text-slate-300 shadow-2xl backdrop-blur-md">
            This dashboard uses simulated demonstration metrics to showcase software functionality.
          </div>
        </div>
      </div>

      {/* 2. Main Dashboard Layout (Sidebar + Metrics + Chart) */}
      <div className="flex gap-4">
        {/* Left Icon Sidebar */}
        <div className="hidden sm:flex flex-col items-center justify-between border-r dark:border-slate-800/80 pr-4 py-1 dark:text-slate-400">
          <div className="space-y-4">
            <button type="button" aria-label="Overview" className="p-1.5 rounded-lg dark:bg-cyan-500/20 text-cyan-400">
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Analytics" className="p-1.5 rounded-lg hover:text-cyan-400 transition-colors">
              <TrendingUp className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Products" className="p-1.5 rounded-lg hover:text-cyan-400 transition-colors">
              <Package className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Customers" className="p-1.5 rounded-lg hover:text-cyan-400 transition-colors">
              <Users className="h-4 w-4" />
            </button>
          </div>
          <button type="button" aria-label="Settings" className="p-1.5 rounded-lg hover:text-cyan-400 transition-colors">
            <Settings className="h-4 w-4" />
          </button>
        </div>

        {/* Right Dashboard Workspace */}
        <div className="flex-1 min-w-0">
          {/* Top 4 Metric Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {currentTimelineState.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border dark:border-slate-800/80 dark:bg-slate-950/60 p-3 backdrop-blur-md transition-all hover:dark:border-cyan-500/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider dark:text-slate-400 truncate">
                    {metric.label}
                  </span>
                  <span className="sr-only">Illustrative demo metric</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="font-display text-base sm:text-lg font-black dark:text-white">
                    {metric.value}
                  </span>
                  <span className="inline-flex items-center text-[10px] font-bold text-emerald-400">
                    <ArrowUpRight className="h-3 w-3" />
                    {metric.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Header Label */}
          <div className="mb-2 flex items-center justify-between text-xs font-bold dark:text-slate-300">
            <span>{preset.chartLabel}</span>
            <span className="text-[11px] font-semibold text-cyan-400">
              {currentTimelineState.label}
            </span>
          </div>

          {/* SVG Real-Time Animated Growth Chart */}
          <AnimatedGrowthChart
            data={currentChartData}
            isPlaying={isPlaying}
            performanceLabel={preset.performanceLabel}
            onDataUpdate={setCurrentChartData}
          />

          {/* Bottom Playback Controls */}
          <DashboardPlaybackControls
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((prev) => !prev)}
            currentTime={currentTimelineState.time}
            totalTime="03:45"
            progressPercent={progressPercent}
            onSeek={handleSeek}
            onToggleFullscreen={() => setIsFullscreen(true)}
            className="mt-4"
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {dashboardContent}

      {/* Fullscreen Dialog Modal */}
      <DemoFullscreenDialog isOpen={isFullscreen} onClose={() => setIsFullscreen(false)}>
        {dashboardContent}
      </DemoFullscreenDialog>
    </>
  );
}
