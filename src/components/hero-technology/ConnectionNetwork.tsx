type ConnectionNetworkProps = {
  activeCardId: string;
};

const paths = [
  { id: "development", d: "M108 108 C178 126 218 150 292 188" },
  { id: "mobile", d: "M82 225 C166 226 219 214 292 214" },
  { id: "cloud", d: "M96 340 C174 300 220 264 306 236" },
  { id: "performance", d: "M708 126 C642 130 590 158 512 190" },
  { id: "security", d: "M732 282 C638 262 594 236 512 224" },
  { id: "experience", d: "M704 390 C626 324 592 270 512 242" },
];

export function ConnectionNetwork({ activeCardId }: ConnectionNetworkProps) {
  return (
    <svg className="hero-connection-network" viewBox="0 0 820 500" aria-hidden="true" role="presentation">
      <defs>
        <linearGradient id="heroPathGradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#0d83dd" />
          <stop offset="52%" stopColor="#19b89f" />
          <stop offset="100%" stopColor="#9dff00" />
        </linearGradient>
        <filter id="heroPathGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.map((path) => (
        <g key={path.id} className={path.id === activeCardId ? "hero-path-active" : undefined}>
          <path className="hero-path-base" d={path.d} />
          <path className="hero-path-flow" d={path.d} filter="url(#heroPathGlow)" />
          <circle className="hero-path-node" r="4">
            <animateMotion dur={path.id === activeCardId ? "2.1s" : "3.4s"} repeatCount="indefinite" path={path.d} />
          </circle>
        </g>
      ))}
    </svg>
  );
}
