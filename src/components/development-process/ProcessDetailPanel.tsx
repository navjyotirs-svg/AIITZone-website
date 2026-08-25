import type { ProcessStepData } from "@/components/development-process/developmentProcessData";

type ProcessDetailPanelProps = {
  step: ProcessStepData;
};

export function ProcessDetailPanel({ step }: ProcessDetailPanelProps) {
  return (
    <div className="process-detail-panel" aria-live="polite">
      <div>
        <p className="process-detail-kicker">Step {String(step.step).padStart(2, "0")}</p>
        <h3>{step.title}</h3>
        <p>{step.fullDescription}</p>
      </div>
      <div>
        <p className="process-detail-kicker">Typical output</p>
        <ul>
          {step.deliverables.map((deliverable) => (
            <li key={deliverable}>{deliverable}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
