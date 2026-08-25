"use client";

import { useEffect, useRef, useState } from "react";

export function LiveHeroGradient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoAllowed, setVideoAllowed] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const updateVideoMode = () => setVideoAllowed(desktopQuery.matches && !reducedMotionQuery.matches);

    updateVideoMode();
    reducedMotionQuery.addEventListener("change", updateVideoMode);
    desktopQuery.addEventListener("change", updateVideoMode);

    return () => {
      reducedMotionQuery.removeEventListener("change", updateVideoMode);
      desktopQuery.removeEventListener("change", updateVideoMode);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!videoAllowed || !root) return;

    let inView = true;
    const syncPlayback = () => {
      const video = videoRef.current;
      if (!video) return;

      if (!inView || document.hidden) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // The poster remains visible if a browser blocks autoplay.
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.08 },
    );

    observer.observe(root);
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [videoAllowed]);

  return (
    <div ref={rootRef} className="live-hero-gradient" aria-hidden="true">
      {videoAllowed ? (
        <video
          ref={videoRef}
          className="live-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero/hero-cyan-network-poster.webp"
          tabIndex={-1}
        >
          <source src="/media/hero-cyan-network.webm" type="video/webm" />
          <source src="/media/hero-cyan-network.mp4" type="video/mp4" />
        </video>
      ) : null}
      <div className="live-hero-video-scrim" />
      <div className="live-hero-video-vignette" />
    </div>
  );
}
