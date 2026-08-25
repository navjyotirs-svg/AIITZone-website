import { LaptopDashboard } from "@/components/hero-technology/LaptopDashboard";
import type { DashboardStateId } from "@/components/hero-technology/heroTechnologyData";

type AnimatedLaptopProps = {
  activeState: DashboardStateId;
};

export function AnimatedLaptop({ activeState }: AnimatedLaptopProps) {
  const keys = Array.from({ length: 70 }, (_, index) => index);

  return (
    <div className="hero-laptop-stage">
      <div className="hero-laptop-animation-wrapper">
        <div className="hero-laptop-glow" aria-hidden="true" />
        <div className="hero-laptop">
          <div className="hero-laptop-lid">
            <span className="hero-laptop-metal-rim" aria-hidden="true" />
            <span className="hero-laptop-camera" aria-hidden="true" />
            <div className="hero-laptop-screen">
              <LaptopDashboard activeState={activeState} />
              <span className="hero-screen-sweep" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-laptop-base">
            <span className="hero-laptop-hinge hero-laptop-hinge-left" aria-hidden="true" />
            <span className="hero-laptop-hinge hero-laptop-hinge-right" aria-hidden="true" />
            <span className="hero-laptop-palm-glow hero-laptop-palm-glow-left" aria-hidden="true" />
            <span className="hero-laptop-palm-glow hero-laptop-palm-glow-right" aria-hidden="true" />
            <span className="hero-laptop-base-edge" aria-hidden="true" />
            <span className="hero-laptop-trackpad" aria-hidden="true" />
            <span className="hero-laptop-keyboard" aria-hidden="true">
              {keys.map((key) => (
                <i key={key} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
