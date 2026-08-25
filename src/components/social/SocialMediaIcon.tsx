import type { CSSProperties } from "react";
import type { SocialPlatform } from "@/components/social/socialPlatforms";

type SocialMediaIconProps = {
  platform: SocialPlatform;
  onComingSoon: (message: string) => void;
};

/**
 * Renders a single circular social button.
 *
 * Available platforms (LinkedIn, YouTube) are real external anchors that open
 * in a new tab with `rel="noopener noreferrer"`. Unavailable platforms
 * (Facebook, X / Twitter) are accessible buttons that never redirect — they
 * announce the "coming soon" state via aria-describedby and surface a toast
 * through {@link onComingSoon}.
 */
export function SocialMediaIcon({ platform, onComingSoon }: SocialMediaIconProps) {
  const Icon = platform.icon;
  const brandStyle = { "--social-brand-color": platform.brandColor } as CSSProperties;

  if (platform.available && platform.href) {
    return (
      <a
        href={platform.href}
        target="_blank"
        rel="noopener noreferrer"
        className="social-icon"
        style={brandStyle}
        data-platform={platform.id}
        aria-label={`Open Navjyoti on ${platform.label} in a new tab`}
      >
        <Icon className="social-icon__glyph" aria-hidden="true" />
        <span className="sr-only">{platform.label}</span>
      </a>
    );
  }

  return (
    <span className="social-icon-wrap">
      <button
        type="button"
        className="social-icon social-icon--coming-soon"
        style={brandStyle}
        data-platform={platform.id}
        aria-label={`${platform.label} profile coming soon`}
        aria-describedby={`${platform.id}-social-status`}
        onClick={() => onComingSoon(platform.comingSoonMessage ?? `${platform.label} is coming soon`)}
      >
        <Icon className="social-icon__glyph" aria-hidden="true" />
        <span className="sr-only">{platform.label} profile coming soon</span>
      </button>
      <span className="social-icon__tooltip" aria-hidden="true">
        {platform.comingSoonMessage}
      </span>
      <span id={`${platform.id}-social-status`} className="sr-only">
        {platform.label} is not yet available.
      </span>
    </span>
  );
}
