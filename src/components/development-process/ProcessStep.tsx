import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProcessStepData } from "@/components/development-process/developmentProcessData";

type ProcessStepProps = {
  step: ProcessStepData;
  active: boolean;
  complete: boolean;
  onSelect: () => void;
};

export function ProcessStep({ step, active, complete, onSelect }: ProcessStepProps) {
  const Icon = step.icon;

  return (
    <button
      type="button"
      className={cn(
        "process-step-card",
        active && "process-step-card-active",
        complete && "process-step-card-complete",
      )}
      aria-current={active ? "step" : undefined}
      aria-label={`Development process, step ${step.step} of 7: ${step.title}. ${step.fullDescription}`}
      onClick={onSelect}
    >
      <span className="process-step-icon-shell" aria-hidden="true">
        <Icon className="process-step-icon" />
      </span>
      <span className="process-step-number">{String(step.step).padStart(2, "0")}</span>
      <span className="process-step-title">{step.title}</span>
      <span className="process-step-description">{step.shortDescription}</span>
      <span className="process-step-link">
        Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
