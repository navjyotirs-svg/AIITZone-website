import { dashboardCodeLines, heroDashboardStates } from "@/components/hero-technology/heroTechnologyData";
import type { DashboardStateId } from "@/components/hero-technology/heroTechnologyData";

type LaptopDashboardProps = {
  activeState: DashboardStateId;
};

export function LaptopDashboard({ activeState }: LaptopDashboardProps) {
  const state = heroDashboardStates.find((item) => item.id === activeState) ?? heroDashboardStates[0];

  return (
    <div className={`hero-laptop-dashboard hero-dashboard-${state.id}`}>
      <div className="hero-dashboard-topbar">
        <span />
        <span />
        <span />
        <p>{state.label}</p>
      </div>
      <div className="hero-dashboard-grid">
        <div className="hero-code-panel">
          <div className="hero-code-heading">
            <span>app/workflow.ts</span>
            <span>{state.status}</span>
          </div>
          <div className="hero-code-lines" aria-hidden="true">
            {dashboardCodeLines.map((line, lineIndex) => (
              <p key={`${line.join("-")}-${lineIndex}`}>
                {line.map((token, tokenIndex) => (
                  <span key={`${token}-${tokenIndex}`} className={`hero-code-token-${(tokenIndex % 4) + 1}`}>
                    {token}
                  </span>
                ))}
                {lineIndex === 1 ? <span className="hero-code-cursor" /> : null}
              </p>
            ))}
          </div>
        </div>
        <div className="hero-dashboard-side">
          <div className="hero-mini-card">
            <span>{state.panelTitle}</span>
            <strong>{state.panelValue}</strong>
            <div className="hero-status-dots">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="hero-mini-chart" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="hero-line-chart" aria-hidden="true">
            <svg viewBox="0 0 150 52" role="presentation">
              <path d="M4 42 C28 12 42 24 58 30 S86 52 104 19 S128 8 146 16" />
            </svg>
          </div>
        </div>
      </div>
      <div className="hero-dashboard-indicators" aria-hidden="true">
        {heroDashboardStates.map((item) => (
          <span key={item.id} className={item.id === activeState ? "hero-dashboard-indicator-active" : undefined} />
        ))}
      </div>
    </div>
  );
}
