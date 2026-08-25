import { Check, Cloud, Upload } from "lucide-react";

export function CloudPlatform() {
  return (
    <div className="hero-cloud-platform" aria-hidden="true">
      <div className="hero-platform-rings">
        <span />
        <span />
      </div>
      <Cloud className="hero-cloud-icon" />
      <Upload className="hero-cloud-upload" />
      <Check className="hero-cloud-check" />
      <span className="hero-cloud-dot hero-cloud-dot-1" />
      <span className="hero-cloud-dot hero-cloud-dot-2" />
      <span className="hero-cloud-dot hero-cloud-dot-3" />
      <p>Cloud Sync</p>
    </div>
  );
}
