"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

type DemoFullscreenDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function DemoFullscreenDialog({ isOpen, onClose, children }: DemoFullscreenDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen Dashboard Preview Modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 sm:p-8 backdrop-blur-2xl overflow-y-auto"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close fullscreen preview"
        className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400 hover:text-white"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="w-full max-w-6xl">{children}</div>
    </div>
  );
}
