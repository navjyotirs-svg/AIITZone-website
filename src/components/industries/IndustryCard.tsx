import { ArrowRight, CheckCircle2 } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import type { IndustryNavigationItem } from "@/data/industries/industryTypes";

export function IndustryCard({ item }: { item: IndustryNavigationItem }) {
  const Icon = item.icon;

  return (
    <article className="industry-card">
      <div className="industry-card__media">
        <PremiumCardImage src={item.heroImage} alt={item.heroImageAlt} />
      </div>

      <div className="industry-card__panel">
        <div className="industry-card__heading">
          <div className="industry-card__icon" aria-hidden="true">
            <Icon className="industry-card__icon-svg" />
          </div>
          <h3 className="industry-card__title">{item.title}</h3>
        </div>

        <p className="industry-card__description">{item.description}</p>

        <ul className="industry-card__solutions" aria-label={`Key solutions for ${item.title}`}>
          {item.keySolutions.map((solution) => (
            <li key={solution} className="industry-card__solution">
              <CheckCircle2 className="industry-card__solution-icon" aria-hidden="true" />
              {solution}
            </li>
          ))}
        </ul>

        <OptimizedLink href={item.href} className="industry-card__cta">
          Explore Industry
          <ArrowRight className="industry-card__cta-icon" aria-hidden="true" />
        </OptimizedLink>
      </div>
    </article>
  );
}
