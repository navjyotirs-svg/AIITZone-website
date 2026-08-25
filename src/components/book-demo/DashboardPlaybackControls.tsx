"use client";

import React from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/cn";

type DashboardPlaybackControlsProps = {
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTime: string;
  totalTime?: string;
  progressPercent: number; // 0 - 100
  onSeek: (percent: number) => void;
  onToggleFullscreen: () => void;
  isMuted?: boolean;
  className?: string;
};

export function DashboardPlaybackControls({
  isPlaying,
  onTogglePlay,
  currentTime,
  totalTime = "03:45",
  progressPercent,
  onSeek,
  onToggleFullscreen,
  isMuted = true,
  className,
}: DashboardPlaybackControlsProps) {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSeek(Number(e.target.value));
  };

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 rounded-xl border dark:border-cyan-500/20 dark:bg-slate-950/80 px-4 py-2.5 backdrop-blur-md dark:border-cyan-500/20 dark:bg-slate-950/80 border-slate-200 dark:bg-slate-900",
        className
      )}
    >
      {/* Left Play/Pause Button & Time Display */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause dashboard animation" : "Play dashboard animation"}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 dark:bg-cyan-500/20 text-cyan-400 transition-all hover:border-cyan-400 hover:dark:bg-cyan-500/30 hover:scale-105"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        <span className="font-mono text-xs font-semibold dark:text-slate-300">
          {currentTime} <span className="text-slate-600">/</span> {totalTime}
        </span>
      </div>

      {/* Center Interactive Timeline Seek Slider */}
      <div className="flex flex-1 items-center px-2 min-w-[120px]">
        <label htmlFor="dashboard-timeline-seek" className="sr-only">
          Dashboard Animation Timeline Seek Slider
        </label>
        <input
          id="dashboard-timeline-seek"
          type="range"
          min="0"
          max="100"
          value={progressPercent}
          onChange={handleSliderChange}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label="Seek animation state"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg dark:bg-slate-800 accent-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
        />
      </div>

      {/* Right Muted Volume & Fullscreen Toggle Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled
          title="UI Audio muted by default"
          aria-label="Volume muted"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 opacity-60 cursor-not-allowed"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label="Expand dashboard preview to fullscreen"
          className="flex h-8 w-8 items-center justify-center rounded-lg border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 transition-colors hover:border-cyan-400 hover:text-cyan-400"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
