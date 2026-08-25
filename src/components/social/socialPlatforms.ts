import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SocialPlatform = {
  id: "linkedin" | "youtube" | "facebook" | "twitter";
  label: string;
  href?: string;
  external: boolean;
  available: boolean;
  comingSoonMessage?: string;
  icon: LucideIcon;
  brandColor: string;
};

export const socialPlatforms: SocialPlatform[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gurusharan-khurana-20225730/",
    external: true,
    available: true,
    icon: Linkedin,
    brandColor: "#0A66C2",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@navjyotiglobalsolutionspri5023",
    external: true,
    available: true,
    icon: Youtube,
    brandColor: "#FF0000",
  },
  {
    id: "facebook",
    label: "Facebook",
    external: false,
    available: false,
    comingSoonMessage: "Facebook page coming soon",
    icon: Facebook,
    brandColor: "#1877F2",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    external: false,
    available: false,
    comingSoonMessage: "X profile coming soon",
    icon: Twitter,
    brandColor: "#000000",
  },
];
