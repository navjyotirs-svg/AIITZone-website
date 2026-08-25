"use client";

import { useEffect, useRef, useState } from "react";
import { SocialMediaIcon } from "@/components/social/SocialMediaIcon";
import { socialPlatforms } from "@/components/social/socialPlatforms";
import "@/components/social/social-media.css";

const TOAST_DURATION_MS = 2600;

/**
 * Footer social block: "FOLLOW NAVJYOTI" label + circular social buttons.
 *
 * Unavailable platforms trigger a small, non-blocking toast (role="status")
 * instead of navigating. The toast auto-dismisses after ~2.6s and never
 * blocks the page.
 */
export function SocialMediaLinks() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const id = Date.now();
    setToast({ id, message });
    timerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, TOAST_DURATION_MS);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="social-media-block">
      <p className="social-media-block__label">Follow Navjyoti</p>
      <ul className="social-media-list" aria-label="Social media links">
        {socialPlatforms.map((platform) => (
          <li key={platform.id}>
            <SocialMediaIcon platform={platform} onComingSoon={showToast} />
          </li>
        ))}
      </ul>
      {toast ? (
        <div className="social-toast" role="status" key={toast.id}>
          <span className="social-toast__dot" aria-hidden="true" />
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}
