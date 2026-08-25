import {
  BookOpen,
  BrainCircuit,
  Briefcase,
  Cloud,
  Layers,
  LifeBuoy,
  Plug,
  Rocket,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  rocket: Rocket,
  layers: Layers,
  briefcase: Briefcase,
  brain: BrainCircuit,
  cloud: Cloud,
  wrench: Wrench,
  "book-open": BookOpen,
  lifebuoy: LifeBuoy,
  plug: Plug,
};

export function DocsIcon({ name }: { name: string }) {
  const Icon = iconMap[name] ?? BookOpen;
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}
