import { cn } from "@/lib/cn";
import type { HeroServiceCard } from "@/components/hero-technology/heroTechnologyData";

type FloatingServiceCardProps = {
  card: HeroServiceCard;
  active: boolean;
  onSelect: () => void;
};

export function FloatingServiceCard({ card, active, onSelect }: FloatingServiceCardProps) {
  const Icon = card.icon;

  return (
    <button
      type="button"
      className={cn("hero-tech-card", card.className, active && "hero-tech-card-active")}
      aria-pressed={active}
      aria-label={`${card.title}: ${card.status}`}
      onClick={onSelect}
      onFocus={onSelect}
      onMouseEnter={onSelect}
    >
      <Icon className="hero-tech-card-icon" aria-hidden="true" />
      {card.id === "performance" ? <span className="hero-performance-ring" aria-hidden="true">98%</span> : null}
      <span className="hero-tech-card-title">
        <span className="hero-tech-card-title-full">{card.title}</span>
        <span className="hero-tech-card-title-compact">{card.compactTitle}</span>
      </span>
      <span className="hero-tech-card-status">{card.status}</span>
    </button>
  );
}
